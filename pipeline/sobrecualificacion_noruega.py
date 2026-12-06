"""Sobrecualificación y salario de migrantes universitarios en Noruega — SSB.

Patrón: descargar -> crudo.json -> limpiar -> limpio.json -> metodo.md

Consulta dos tablas oficiales complementarias de Statistisk sentralbyrå (SSB)
a través de PxWebApi v2 (formato JSON-stat 2.0, sin clave de acceso):
  1. Tabla 13652: años de residencia y sexo entre inmigrantes con educación
     superior según ocupación y salario mensual mediano (2015 a 2025).
  2. Tabla 13651: sector económico (NACE 2007) y ocupación entre inmigrantes
     con educación superior (año más reciente).

POR QUÉ ESTAS DOS TABLAS:
Responden la pregunta que deja abierta la pieza europea (Eurostat): si el paso
del tiempo corrige la sobrecualificación y cuánto pesa realmente en el salario.
Los registros administrativos noruegos muestran que, tras diez años o más de
residencia, la sobrecualificación baja pero sigue duplicando con creces la tasa
local, mientras que quienes sí entran a puestos profesionales ganan casi igual
que la población no inmigrante.

Córrelo:  cd pipeline && python sobrecualificacion_noruega.py
"""

from urllib.parse import urlencode
from comun import pedir, guardar, escribir_metodo

SLUG = "sobrecualificacion-noruega"
TABLA_RESIDENCIA = "13652"
TABLA_SECTORES = "13651"
BASE = "https://data.ssb.no/api/pxwebapi/v2/tables"

ORIGENES = [
    ("eee", "América Latina, África, Asia y Europa no UE", "América Latina, África y Asia"),
    ("ddd", "UE/AELC, nórdicos, EE. UU. y otros", "UE, nórdicos y EE. UU."),
    ("zzz", "Todos los inmigrantes", "Todos los inmigrantes"),
]

SEXOS = [
    ("0", "Total"),
    ("2", "Mujeres"),
    ("1", "Hombres"),
]

SECTORES_ES = {
    "GI": "Comercio, transporte y hostelería",
    "QQ": "Salud y trabajo social",
    "BF": "Industria, energía y construcción",
    "ZZ": "Otros sectores",
    "PP": "Educación",
    "OO": "Administración pública",
}


def url_ssb(tabla, params):
    pares = [("lang", "en"), ("outputFormat", "json-stat2")]
    for k, v in params.items():
        pares.append((f"valueCodes[{k}]", v))
    return f"{BASE}/{tabla}/data?{urlencode(pares)}"


def leer_jsonstat(crudo):
    """Devuelve lista de diccionarios (dimensiones + valor) desde JSON-stat 2.0."""
    dims = crudo["id"]
    sizes = crudo["size"]
    claves = [list(crudo["dimension"][d]["category"]["label"].keys()) for d in dims]
    valores = crudo["value"]
    filas = []
    for i, val in enumerate(valores):
        rem = i
        fila = {}
        for d in range(len(dims) - 1, -1, -1):
            idx = rem % sizes[d]
            rem //= sizes[d]
            fila[dims[d]] = claves[d][idx]
        fila["valor"] = val
        filas.append(fila)
    return filas


def construir_bloque(mapa, clave_base):
    tot = mapa.get((*clave_base, "0-9", "Lonnstakere"))
    prof = mapa.get((*clave_base, "1-3", "Lonnstakere"))
    otr = mapa.get((*clave_base, "4-9", "Lonnstakere"))
    m_tot = mapa.get((*clave_base, "0-9", "MedianMndLonn"))
    m_prof = mapa.get((*clave_base, "1-3", "MedianMndLonn"))
    m_otr = mapa.get((*clave_base, "4-9", "MedianMndLonn"))
    tasa = round((otr / tot) * 100, 1) if (tot and otr is not None) else None
    return {
        "total": tot,
        "profesionales": prof,
        "otros": otr,
        "tasa_sobrecual": tasa,
        "mediana_total": m_tot,
        "mediana_prof": m_prof,
        "mediana_otros": m_otr,
    }


def descargar():
    u_res = url_ssb(
        TABLA_RESIDENCIA,
        {
            "Kjonn": "0,1,2",
            "Botid": "999,02-09,10+",
            "Landbakgrunn": "abc,ddd,eee,zzz",
            "Yrke": "0-9,1-3,4-9",
            "ContentsCode": "Lonnstakere,MedianMndLonn",
            "Tid": "*",
        },
    )
    res_json = pedir(u_res).json()

    anios = sorted(int(a) for a in res_json["dimension"]["Tid"]["category"]["label"].keys())
    ultimo = str(anios[-1])

    u_sec = url_ssb(
        TABLA_SECTORES,
        {
            "Kjonn": "0",
            "NACE2007": "*",
            "Landbakgrunn": "abc,ddd,eee,zzz",
            "Yrke": "0-9,1-3,4-9",
            "ContentsCode": "Lonnstakere,MedianMndLonn",
            "Tid": ultimo,
        },
    )
    sec_json = pedir(u_sec).json()

    return {
        "consultas": {"residencia": u_res, "sectores": u_sec},
        "residencia": res_json,
        "sectores": sec_json,
    }


def limpiar(crudo):
    r_json = crudo["residencia"]
    s_json = crudo["sectores"]

    anios = sorted(int(a) for a in r_json["dimension"]["Tid"]["category"]["label"].keys())
    ultimo = anios[-1]

    mapa_r = {}
    for f in leer_jsonstat(r_json):
        mapa_r[(f["Tid"], f["Kjonn"], f["Landbakgrunn"], f["Botid"], f["Yrke"], f["ContentsCode"])] = f["valor"]

    serie = []
    for anio in anios:
        t = str(anio)
        por_sexo = {}
        for s_id, _ in SEXOS:
            bloque_sexo = {
                "abc": construir_bloque(mapa_r, (t, s_id, "abc", "999")),
            }
            for o_id, _, _ in ORIGENES:
                bloque_sexo[o_id] = {
                    "total": construir_bloque(mapa_r, (t, s_id, o_id, "999")),
                    "02-09": construir_bloque(mapa_r, (t, s_id, o_id, "02-09")),
                    "10+": construir_bloque(mapa_r, (t, s_id, o_id, "10+")),
                }
            por_sexo[s_id] = bloque_sexo
        serie.append({"anio": anio, "por_sexo": por_sexo})

    mapa_s = {}
    for f in leer_jsonstat(s_json):
        mapa_s[(f["NACE2007"], f["Landbakgrunn"], f["Yrke"], f["ContentsCode"])] = f["valor"]

    etiq_nace = s_json["dimension"]["NACE2007"]["category"]["label"]
    sectores = []
    for cod, orig_label in etiq_nace.items():
        if cod == "Total":
            continue
        por_origen = {}
        for grp in ("abc", "eee", "ddd", "zzz"):
            por_origen[grp] = construir_bloque(mapa_s, (cod, grp))
        sectores.append(
            {
                "codigo": cod,
                "etiqueta": SECTORES_ES.get(cod, orig_label),
                "original": orig_label,
                "por_origen": por_origen,
            }
        )

    sectores.sort(key=lambda x: x["por_origen"]["eee"]["tasa_sobrecual"] or 0, reverse=True)

    return {
        "tablas": {"residencia": TABLA_RESIDENCIA, "sectores": TABLA_SECTORES},
        "actualizado_fuente": (r_json.get("updated") or "")[:10],
        "moneda": "NOK",
        "edad": "20-66",
        "anio": ultimo,
        "anio_salario_comparable": 2016,
        "anios": anios,
        "origenes": [{"id": i, "corto": c, "breve": b} for i, c, b in ORIGENES],
        "sexos": [{"id": i, "etiqueta": e} for i, e in SEXOS],
        "serie": serie,
        "sectores_ultimo": sectores,
    }


def main():
    print(f"Sobrecualificación en Noruega (SSB tablas {TABLA_RESIDENCIA} y {TABLA_SECTORES})")
    crudo = descargar()
    guardar(SLUG, "crudo.json", crudo)

    limpio = limpiar(crudo)
    guardar(SLUG, "limpio.json", limpio)

    ultimo = limpio["serie"][-1]["por_sexo"]["0"]
    eee_rec = ultimo["eee"]["02-09"]
    eee_10 = ultimo["eee"]["10+"]
    nor = ultimo["abc"]

    escribir_metodo(
        SLUG,
        fuente=(
            f"Statistisk sentralbyrå (SSB, oficina estadística de Noruega), "
            f"tablas {TABLA_RESIDENCIA} (años de residencia) y {TABLA_SECTORES} "
            f"(sector económico), PxWebApi v2."
        ),
        url=crudo["consultas"]["residencia"],
        consulta=(
            f"Dos consultas JSON-stat 2.0 sin clave: tabla {TABLA_RESIDENCIA} "
            f"(Kjonn=0,1,2; Botid=999,02-09,10+; Landbakgrunn=abc,ddd,eee,zzz; "
            f"Yrke=0-9,1-3,4-9; ContentsCode=Lonnstakere,MedianMndLonn; Tid=*) y "
            f"tabla {TABLA_SECTORES} para {limpio['anio']} por NACE2007."
        ),
        definicion=(
            "Asalariados residentes en Noruega de 20 a 66 años con educación "
            "universitaria o superior completada (empleo principal). La tasa de "
            "sobrecualificación se calcula como el porcentaje que trabaja en "
            "ocupaciones fuera de puestos directivos y profesionales (grupos "
            "ISCO/STYRK 4 a 9 sobre el total 0 a 9). El salario reportado es la "
            "mediana mensual bruta en coronas noruegas (NOK)."
        ),
        limites=[
            "Excluye a inmigrantes con menos de dos años de residencia en Noruega y a trabajadores por cuenta propia (solo asalariados con empleo principal).",
            "SSB agrupa a las personas inmigrantes en dos grandes bloques de origen: UE/AELC, nórdicos, Reino Unido, EE. UU., Canadá, Australia y Nueva Zelanda por un lado, y resto de Europa, África, Asia y América Latina por el otro. No desglosa nacionalidades individuales en estas tablas.",
            "Para los salarios de 2015, SSB utilizó septiembre como mes de referencia y un método salarial distinto al aplicado desde 2016 (noviembre). Por eso las comparaciones salariales de serie arrancan en 2016, mientras que los conteos de asalariados cubren todo el periodo 2015 a 2025.",
            "Las cifras corresponden a registros administrativos completos de empleo y nómina en Noruega (no a encuestas muestrales), lo que elimina el error muestral pero depende del registro oficial de títulos extranjeros.",
        ],
    )

    print(
        f"Listo ({limpio['anio']}): Noruegos {nor['tasa_sobrecual']} % | "
        f"AmLat/África/Asia 2-9 años: {eee_rec['tasa_sobrecual']} % | "
        f"10+ años: {eee_10['tasa_sobrecual']} %."
    )


if __name__ == "__main__":
    main()
