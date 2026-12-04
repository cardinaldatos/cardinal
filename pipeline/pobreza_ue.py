"""Riesgo de pobreza o exclusión social en la UE por ciudadanía — Eurostat (EU-SILC).

Patrón: descargar → crudo.json → limpiar → limpio.json → metodo.md

Consulta dos conjuntos complementarios de Eurostat (EU-SILC):
  1. ilc_peps05n — Personas en riesgo de pobreza o exclusión social (AROPE)
     por grupo de ciudadanía (NAT, EU27_2020_FOR, NEU27_2020_FOR).
  2. ilc_peps06n — La misma encuesta y el mismo año, clasificando a las
     personas por país de nacimiento en lugar de ciudadanía.

POR QUÉ DOS CONJUNTOS:
En 2025 (adultos de 18 años o más, UE-27), clasificar por ciudadanía da una
tasa varios puntos más alta para personas de fuera de la UE que clasificar
por país de nacimiento. Quienes llevan más años en Europa y tienen ingresos
más estables suelen nacionalizarse y pasan al grupo de «nacionales» en
ilc_peps05n. Publicar ambos juntos impide leer una sola cifra como si fuera
la única definición posible de «migrante».

BANDERAS DE FIABILIDAD:
A diferencia de sobrecualificacion.py, este script recoge el objeto `status`
del JSON-stat de Eurostat (banderas `u` baja fiabilidad, `b` ruptura de
serie, `p` provisional, etc.) y las conserva país por país y franja por
franja en limpio.json para que la web las declare donde aparece cada cifra.

Córrelo:  cd pipeline && python pobreza_ue.py
"""

from comun import pedir, guardar, escribir_metodo

SLUG = "pobreza-migrantes-ue"
CONJUNTO = "ilc_peps05n"
CONJUNTO_NACIMIENTO = "ilc_peps06n"
BASE = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data"

EDAD = "Y_GE18"
AGREGADO = "EU27_2020"

# Franjas de edad que contrasta el bloque metodológico de la pieza.
FRANJAS_CONTRASTE = [
    ("Y16-29", "16 a 29 años"),
    ("Y25-54", "25 a 54 años"),
    ("Y_GE18", "18 años o más (referencia)"),
    ("Y_GE65", "65 años o más"),
]

# Tres grupos de ciudadanía (mismo orden que sobrecualificacion.py).
GRUPOS = [
    ("NAT", "Nacionales", "Ciudadanos del país donde viven"),
    ("EU27_2020_FOR", "De otro país de la UE", "Ciudadanos de otro Estado miembro"),
    ("NEU27_2020_FOR", "De fuera de la UE", "Ciudadanos de un país no comunitario"),
]

# Mismos grupos equivalentes en ilc_peps06n (dimensión c_birth).
GRUPOS_NACIMIENTO = [
    ("NAT", "Nacidos en el país"),
    ("EU27_2020_FOR", "Nacidos en otro país de la UE"),
    ("NEU27_2020_FOR", "Nacidos fuera de la UE"),
]

# Los 27 Estados miembros de la UE en códigos de Eurostat (EL = Grecia).
UE27 = [
    "BE", "BG", "CZ", "DK", "DE", "EE", "IE", "EL", "ES", "FR", "HR",
    "IT", "CY", "LV", "LT", "LU", "HU", "MT", "NL", "AT", "PL", "PT",
    "RO", "SI", "SK", "FI", "SE",
]

NOMBRES_ES = {
    "BE": "Bélgica", "BG": "Bulgaria", "CZ": "Chequia", "DK": "Dinamarca",
    "DE": "Alemania", "EE": "Estonia", "IE": "Irlanda", "EL": "Grecia",
    "ES": "España", "FR": "Francia", "HR": "Croacia", "IT": "Italia",
    "CY": "Chipre", "LV": "Letonia", "LT": "Lituania", "LU": "Luxemburgo",
    "HU": "Hungría", "MT": "Malta", "NL": "Países Bajos", "AT": "Austria",
    "PL": "Polonia", "PT": "Portugal", "RO": "Rumanía", "SI": "Eslovenia",
    "SK": "Eslovaquia", "FI": "Finlandia", "SE": "Suecia",
}

# Significado oficial de las banderas de Eurostat que aparecen en status.
BANDERAS_DESC = {
    "u": "Baja fiabilidad (muestra pequeña en la encuesta).",
    "b": "Ruptura en la serie temporal.",
    "p": "Dato provisional.",
    "e": "Dato estimado por Eurostat.",
    "d": "Definición diferente.",
}


def jsonstat_con_banderas(js):
    """Convierte JSON-stat 2.0 en filas conservando la bandera `status`."""
    from itertools import product

    dims = js["id"]
    tam = js["size"]
    codigos_por_dim = []
    for d in dims:
        indice = js["dimension"][d]["category"]["index"]
        orden = sorted(indice, key=indice.get) if isinstance(indice, dict) else list(indice)
        codigos_por_dim.append(orden)

    valores = js.get("value") or {}
    estados = js.get("status") or {}
    filas = []

    for pos, combo in enumerate(product(*[range(t) for t in tam])):
        v = valores.get(str(pos)) if isinstance(valores, dict) else valores[pos]
        if v is None:
            continue
        fila = {
            "valor": v,
            "bandera": estados.get(str(pos)) or None,
        }
        for i, d in enumerate(dims):
            fila[d] = codigos_por_dim[i][combo[i]]
        filas.append(fila)

    return filas


def descargar():
    """Cuatro consultas al API de Eurostat: serie UE, franjas, países y país de nacimiento."""
    crudo = []

    print("  pidiendo: agregado UE-27, serie completa (porcentaje y miles)")
    params_ue = {
        "format": "JSON", "lang": "EN",
        "geo": AGREGADO, "sex": "T",
    }
    js_ue = pedir(f"{BASE}/{CONJUNTO}", params_ue)
    crudo.append({
        "consulta": "agregado_ue",
        "url": f"{BASE}/{CONJUNTO}",
        "params": params_ue,
        "respuesta": js_ue,
    })

    # Determinar el último año disponible en el agregado UE para pedir los países de ese año.
    filas_ue = jsonstat_con_banderas(js_ue)
    anios_ue = sorted({
        f["time"] for f in filas_ue
        if f.get("age") == EDAD and f.get("unit") == "PC"
        and f.get("citizen") == "NEU27_2020_FOR"
    })
    if not anios_ue:
        raise RuntimeError("No se encontraron años con dato para NEU27_2020_FOR en EU27_2020.")
    ultimo_anio = anios_ue[-1]
    print(f"  último año con dato en UE-27 ({EDAD}): {ultimo_anio}")

    print(f"  pidiendo: todos los países en {ultimo_anio} ({EDAD})")
    params_paises = {
        "format": "JSON", "lang": "EN",
        "age": EDAD, "sex": "T", "unit": "PC", "time": ultimo_anio,
    }
    crudo.append({
        "consulta": "paises_ultimo_anio",
        "url": f"{BASE}/{CONJUNTO}",
        "params": params_paises,
        "respuesta": pedir(f"{BASE}/{CONJUNTO}", params_paises),
    })

    print(f"  pidiendo: contraste por país de nacimiento ({CONJUNTO_NACIMIENTO}, {ultimo_anio})")
    params_nac = {
        "format": "JSON", "lang": "EN",
        "geo": AGREGADO, "age": EDAD, "sex": "T", "unit": "PC", "time": ultimo_anio,
    }
    crudo.append({
        "consulta": "contraste_nacimiento",
        "url": f"{BASE}/{CONJUNTO_NACIMIENTO}",
        "params": params_nac,
        "respuesta": pedir(f"{BASE}/{CONJUNTO_NACIMIENTO}", params_nac),
    })

    return crudo


def limpiar(crudo):
    """Construye la estructura limpia para web, auditoría y otras superficies."""
    filas_ue = jsonstat_con_banderas(crudo[0]["respuesta"])
    filas_paises = jsonstat_con_banderas(crudo[1]["respuesta"])
    filas_nac = jsonstat_con_banderas(crudo[2]["respuesta"])

    idx_ue = {
        (f["citizen"], f["age"], f["unit"], f["time"]): (f["valor"], f["bandera"])
        for f in filas_ue
    }
    idx_paises = {
        (f["citizen"], f["geo"]): (f["valor"], f["bandera"])
        for f in filas_paises
    }
    idx_nac = {
        f["c_birth"]: (f["valor"], f["bandera"])
        for f in filas_nac
    }

    anios = sorted({
        f["time"] for f in filas_ue
        if f.get("age") == EDAD and f.get("unit") == "PC"
        and f.get("citizen") in {"NAT", "EU27_2020_FOR", "NEU27_2020_FOR"}
    })
    ultimo_anio = anios[-1]

    # --- Serie anual UE-27 (porcentaje y miles de personas) -------------
    serie = []
    for anio in anios:
        entrada = {"anio": anio, "por_grupo": {}, "miles": {}, "banderas": {}}
        for codigo, _, _ in GRUPOS:
            pc = idx_ue.get((codigo, EDAD, "PC", anio))
            ths = idx_ue.get((codigo, EDAD, "THS_PER", anio))
            entrada["por_grupo"][codigo] = round(pc[0], 1) if pc else None
            entrada["miles"][codigo] = round(ths[0], 1) if ths else None
            if pc and pc[1]:
                entrada["banderas"][codigo] = pc[1]

        neu = entrada["por_grupo"].get("NEU27_2020_FOR")
        nat = entrada["por_grupo"].get("NAT")
        entrada["brecha_extra_nat"] = (
            round(neu - nat, 1) if (neu is not None and nat is not None) else None
        )
        serie.append(entrada)

    # --- Países de la UE-27 en el último año ----------------------------
    paises, sin_dato = [], []
    for geo in UE27:
        neu = idx_paises.get(("NEU27_2020_FOR", geo))
        nat = idx_paises.get(("NAT", geo))
        eu = idx_paises.get(("EU27_2020_FOR", geo))

        if neu is None:
            sin_dato.append({"geo": geo, "pais": NOMBRES_ES.get(geo, geo)})
            continue

        extra_val, extra_bandera = round(neu[0], 1), neu[1]
        nat_val = round(nat[0], 1) if nat else None
        eu_val = round(eu[0], 1) if eu else None

        banderas = {}
        if extra_bandera:
            banderas["extra_ue"] = extra_bandera
        if nat and nat[1]:
            banderas["nacionales"] = nat[1]
        if eu and eu[1]:
            banderas["otros_ue"] = eu[1]

        paises.append({
            "geo": geo,
            "pais": NOMBRES_ES.get(geo, geo),
            "pais_fuente": geo,
            "extra_ue": extra_val,
            "nacionales": nat_val,
            "otros_ue": eu_val,
            "brecha": round(extra_val - nat_val, 1) if nat_val is not None else None,
            "banderas": banderas,
        })

    paises.sort(key=lambda p: p["extra_ue"], reverse=True)

    # --- Contraste ciudadanía vs. país de nacimiento (último año) -------
    contraste_nacimiento = []
    for codigo, etiqueta_nac in GRUPOS_NACIMIENTO:
        cit = idx_ue.get((codigo, EDAD, "PC", ultimo_anio))
        nac = idx_nac.get(codigo)
        cit_val = round(cit[0], 1) if cit else None
        nac_val = round(nac[0], 1) if nac else None
        contraste_nacimiento.append({
            "id": codigo,
            "etiqueta_ciudadania": dict((c, corto) for c, corto, _ in GRUPOS)[codigo],
            "etiqueta_nacimiento": etiqueta_nac,
            "por_ciudadania": cit_val,
            "por_nacimiento": nac_val,
            "diferencia": (
                round(cit_val - nac_val, 1)
                if (cit_val is not None and nac_val is not None)
                else None
            ),
        })

    # --- Contraste por franja de edad en UE-27 (último año) -------------
    por_edad = []
    for codigo_edad, etiqueta in FRANJAS_CONTRASTE:
        neu = idx_ue.get(("NEU27_2020_FOR", codigo_edad, "PC", ultimo_anio))
        nat = idx_ue.get(("NAT", codigo_edad, "PC", ultimo_anio))
        neu_val = round(neu[0], 1) if neu else None
        nat_val = round(nat[0], 1) if nat else None
        por_edad.append({
            "codigo": codigo_edad,
            "etiqueta": etiqueta,
            "extra_ue": neu_val,
            "nacionales": nat_val,
            "brecha": (
                round(neu_val - nat_val, 1)
                if (neu_val is not None and nat_val is not None)
                else None
            ),
            "bandera_extra_ue": neu[1] if neu else None,
        })

    # Recoger solo las letras de bandera que realmente aparecen en el conjunto.
    letras_usadas = set()
    for p in paises:
        for b in p["banderas"].values():
            letras_usadas.update(b)
    for e in por_edad:
        if e["bandera_extra_ue"]:
            letras_usadas.update(e["bandera_extra_ue"])

    return {
        "conjunto": CONJUNTO,
        "conjunto_nacimiento": CONJUNTO_NACIMIENTO,
        "edad": EDAD,
        "agregado": AGREGADO,
        "anio": ultimo_anio,
        "anios": anios,
        "actualizado_fuente": crudo[0]["respuesta"].get("updated"),
        "grupos": [
            {"id": c, "corto": corto, "largo": largo}
            for c, corto, largo in GRUPOS
        ],
        "serie": serie,
        "paises": paises,
        "sin_dato": sin_dato,
        "contraste_nacimiento": contraste_nacimiento,
        "por_edad": por_edad,
        "banderas_leyenda": {
            k: BANDERAS_DESC[k] for k in sorted(letras_usadas) if k in BANDERAS_DESC
        },
    }


def limite_banderas(limpio):
    """Redacta dinámicamente el listado de países con banderas de Eurostat."""
    marcados = [
        f"{p['pais']} ({p['banderas']['extra_ue']})"
        for p in limpio["paises"]
        if p["banderas"].get("extra_ue")
    ]
    if not marcados:
        return (
            "4. En esta ejecución ningún país de la UE-27 presenta banderas "
            "de advertencia sobre la tasa extracomunitaria."
        )
    return (
        "4. Banderas de fiabilidad y serie. Aunque todos los países con dato "
        "aparecen en el ranking, Eurostat marca varios valores con avisos que "
        "casi nunca se reproducen en prensa. En esta extracción afectan a la "
        f"tasa extracomunitaria de: {', '.join(marcados)} (`u` = baja "
        "fiabilidad por muestra reducida, `b` = ruptura de serie, `p` = dato "
        "provisional). Se muestran junto a cada país en la pieza."
    )


def main():
    print(f"Riesgo de pobreza o exclusión social en la UE — Eurostat ({CONJUNTO}, {EDAD})")
    print("=" * 68)

    crudo = descargar()
    guardar(SLUG, "crudo.json", crudo)

    limpio = limpiar(crudo)
    guardar(SLUG, "limpio.json", limpio)

    ultimo = limpio["serie"][-1]
    print(f"  UE-27 ({limpio['anio']}): NAT={ultimo['por_grupo']['NAT']}% · "
          f"EU={ultimo['por_grupo']['EU27_2020_FOR']}% · "
          f"NEU={ultimo['por_grupo']['NEU27_2020_FOR']}%")
    print(f"  Países UE-27 con dato: {len(limpio['paises'])} de {len(UE27)}")

    escribir_metodo(
        SLUG,
        fuente=(
            "Eurostat, Encuesta de Condiciones de Vida de la UE (EU-SILC), "
            f"conjuntos {CONJUNTO} (por ciudadanía) y {CONJUNTO_NACIMIENTO} "
            "(por país de nacimiento)."
        ),
        url=f"{BASE}/{CONJUNTO}?format=JSON&lang=EN&age={EDAD}&sex=T&unit=PC",
        definicion=(
            "Tasa de riesgo de pobreza o exclusión social (indicador AROPE, "
            "definición Europa 2030): porcentaje de personas que cumplen al "
            "menos una de tres condiciones: (1) riesgo de pobreza monetaria "
            "tras transferencias sociales (renta equivalente inferior al 60 % "
            "de la mediana nacional), (2) privación material y social severa, "
            "o (3) vivir en un hogar con muy baja intensidad laboral.\n\n"
            f"Franja de edad de referencia: {EDAD} (personas de 18 años o más). "
            "Clasificación principal por ciudadanía: nacionales del país de "
            "residencia, ciudadanos de otro Estado miembro de la UE y "
            "ciudadanos de fuera de la UE. Se contrasta en el mismo año con "
            f"la serie paralela por país de nacimiento ({CONJUNTO_NACIMIENTO})."
        ),
        limites=(
            "1. El umbral de pobreza monetaria es relativo a cada país (60 % "
            "de la mediana nacional), no un monto fijo en euros. Una tasa "
            "similar en España y en Países Bajos describe distancias distintas "
            "respecto a la renta mediana local, no el mismo ingreso absoluto.\n\n"
            "2. Ciudadanía y país de nacimiento no miden a las mismas personas. "
            "Quienes llevan más años en Europa y tienen ingresos estables "
            "suelen nacionalizarse y pasan al grupo de nacionales en "
            f"{CONJUNTO}. Por eso la serie por país de nacimiento "
            f"({CONJUNTO_NACIMIENTO}) devuelve una tasa menor para personas "
            "de fuera de la UE el mismo año.\n\n"
            f"3. La franja de edad cambia la cifra. Se toma {EDAD} (adultos "
            "de 18 años o más) por ser el corte estándar de Eurostat en "
            "pobreza por ciudadanía; el bloque de edades de la pieza muestra "
            "cómo cambia el resultado al cortar por jóvenes, edad laboral "
            "central o mayores de 65 años.\n\n"
            f"{limite_banderas(limpio)}\n\n"
            "5. Es una encuesta de hogares privados (EU-SILC): las personas "
            "sin hogar, en centros de acogida colectivos o en situación "
            "administrativa sin registro de hogar suelen quedar subrepresentadas. "
            "La tasa real en los segmentos más vulnerables puede ser mayor.\n\n"
            "6. Los nombres de país están traducidos por nosotros; el código "
            "original de Eurostat queda en el campo `pais_fuente` de "
            "limpio.json y en crudo.json sin tocar."
        ),
    )

    print("\nListo.")


if __name__ == "__main__":
    main()
