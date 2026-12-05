import { useState } from "react";

/* ------------------------------------------------------------------
   DATOS REALES — Eurostat, Encuesta de Condiciones de Vida de la UE
   (EU-SILC), conjuntos ilc_peps05n (por ciudadanía) e ilc_peps06n
   (por país de nacimiento). Llegan como prop desde
   pobreza-migrantes-ue.astro, que lee data/pobreza-migrantes-ue/limpio.json.

   Ninguna cifra está escrita a mano en este componente: porcentajes,
   volúmenes en miles/millones, brechas, banderas de fiabilidad y
   contraste por criterio salen del archivo generado por
   pipeline/pobreza_ue.py en cada compilación.
------------------------------------------------------------------ */

const coma = (v, decimales = 1) =>
  Number(v).toLocaleString("es", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });

const personas = (milesVal) => {
  if (milesVal === null || milesVal === undefined) return null;
  if (milesVal >= 1000) {
    return `${coma(milesVal / 1000, 1)} millones`;
  }
  return `${Math.round(milesVal).toLocaleString("es")} mil`;
};

const ESCALA_SERIE = 60;
const ESCALA_PAIS = 60;
const pctAncho = (v, escala) => `${Math.min(Math.max((v / escala) * 100, 0), 100)}%`;

export default function PobrezaMigrantesUe({ datos }) {
  const GRUPOS = datos.grupos;
  const SERIE = datos.serie;
  const PAISES = datos.paises;
  const SIN_DATO = datos.sin_dato ?? [];
  const CONTRASTE = datos.contraste_nacimiento ?? [];
  const EDADES = datos.por_edad ?? [];
  const LEYENDA_BANDERAS = datos.banderas_leyenda ?? {};

  const anioInicial = datos.anios[0];
  const anioFinal = datos.anio;

  // Arranca en el hallazgo central (ciudadanos de fuera de la UE) y el último año.
  const [grupoId, setGrupoId] = useState("NEU27_2020_FOR");
  const [indiceAnio, setIndiceAnio] = useState(SERIE.length - 1);
  const [orden, setOrden] = useState("tasa");
  const [verTodos, setVerTodos] = useState(false);

  const punto = SERIE[indiceAnio] ?? SERIE[SERIE.length - 1];
  const puntoInicio = SERIE[0];
  const grupo = GRUPOS.find((g) => g.id === grupoId) ?? GRUPOS[0];

  const tasa = punto.por_grupo[grupo.id];
  const tasaInicio = puntoInicio?.por_grupo?.[grupo.id] ?? null;
  const tasaNat = punto.por_grupo.NAT;
  const milesGrupo = punto.miles?.[grupo.id] ?? null;
  const hayTasa = tasa !== null && tasa !== undefined;
  const cambioDesdeInicio =
    hayTasa && tasaInicio !== null && tasaInicio !== undefined
      ? tasa - tasaInicio
      : null;
  const brechaVsNat =
    hayTasa && grupo.id !== "NAT" && tasaNat !== null && tasaNat !== undefined
      ? tasa - tasaNat
      : null;
  const vecesNat =
    hayTasa && grupo.id !== "NAT" && tasaNat > 0 ? tasa / tasaNat : null;

  const paisesOrdenados = [...PAISES].sort((a, b) =>
    orden === "brecha"
      ? (b.brecha ?? -Infinity) - (a.brecha ?? -Infinity)
      : b.extra_ue - a.extra_ue
  );

  const visibles = verTodos ? paisesOrdenados : paisesOrdenados.slice(0, 10);
  const conBandera = PAISES.filter((p) => p.banderas?.extra_ue);

  const mayorTasa = [...PAISES].sort((a, b) => b.extra_ue - a.extra_ue)[0];
  const conBrecha = PAISES.filter((p) => p.brecha !== null);
  const mayorBrecha = [...conBrecha].sort((a, b) => b.brecha - a.brecha)[0];

  const contrasteExtra = CONTRASTE.find((c) => c.id === "NEU27_2020_FOR");
  const clavesBandera = Object.keys(LEYENDA_BANDERAS);

  return (
    <div className="pieza" data-fondo="oscuro" style={{ "--acento": "var(--ambar)" }}>
      <div className="marco">
        <p className="cejilla">
          Eurostat · Encuesta de Condiciones de Vida (EU-SILC) · {anioFinal}
        </p>

        <h1 className="titular">
          Vivir<br />
          <em>al borde</em>
        </h1>

        <p className="bajada">
          La tasa de riesgo de pobreza o exclusión social mide a quienes tienen
          ingresos bajos, privación material severa o muy poco empleo en casa.
          En la Unión Europea, el punto de partida cambia por completo según el
          pasaporte.
        </p>

        {/* ---------------- BLOQUE 1: EVOLUCIÓN INTERACTIVA ---------------- */}
        <div className="campo">
          <span className="etiqueta" id="lbl-grupo">Grupo de ciudadanía</span>
          <div className="fichas" role="group" aria-labelledby="lbl-grupo">
            {GRUPOS.map((g) => (
              <button
                key={g.id}
                className="ficha"
                aria-pressed={g.id === grupoId}
                onClick={() => setGrupoId(g.id)}
              >
                {g.corto}
              </button>
            ))}
          </div>
        </div>

        <div className="campo">
          <div className="deslizador-cab">
            <label className="etiqueta" htmlFor="rango-anio">
              Año de la serie ({anioInicial}–{anioFinal})
            </label>
            <span className="anio-activo">{punto.anio}</span>
          </div>
          <input
            id="rango-anio"
            type="range"
            className="deslizador"
            min={0}
            max={SERIE.length - 1}
            step={1}
            value={indiceAnio}
            aria-valuetext={punto.anio}
            onChange={(e) => setIndiceAnio(Number(e.target.value))}
          />
          <div className="deslizador-extremos">
            <span>{anioInicial}</span>
            <span>{anioFinal}</span>
          </div>
        </div>

        <div className="tarjeta-oscura">
          {hayTasa ? (
            <>
              <p className="lectura-pob">
                <b className="dato-central">{coma(tasa)} %</b>
                {grupo.largo} en riesgo de pobreza o exclusión social en la UE
                en {punto.anio}
                {milesGrupo !== null ? `, cerca de ${personas(milesGrupo)} de personas adultas.` : "."}
              </p>

              <div className="comparativa-anio">
                {GRUPOS.map((g) => {
                  const val = punto.por_grupo[g.id];
                  const activo = g.id === grupo.id;
                  return (
                    <div className={"barra-fila" + (activo ? " fila-activa" : "")} key={g.id}>
                      <div className="barra-cab">
                        <span>{g.corto}</span>
                        <span className="n">
                          {val !== null && val !== undefined ? `${coma(val)} %` : "Sin dato"}
                        </span>
                      </div>
                      <div className="pista">
                        {val !== null && val !== undefined && (
                          <div
                            className={"relleno" + (activo ? " central" : g.id === "NAT" ? "" : " acento")}
                            style={{ width: pctAncho(val, ESCALA_SERIE) }}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cifras resumen-cifras">
                <div className="caja">
                  <b>
                    {brechaVsNat === null
                      ? `${coma(punto.brecha_extra_nat)} pts`
                      : `${brechaVsNat > 0 ? "+" : ""}${coma(brechaVsNat)} pts`}
                  </b>
                  <span>
                    {brechaVsNat === null
                      ? `Brecha entre personas de fuera de la UE y nacionales en ${punto.anio}`
                      : `Frente a los nacionales (${coma(tasaNat)} %)${vecesNat ? ` · ${coma(vecesNat)} veces su tasa` : ""}`}
                  </span>
                </div>

                <div className="caja">
                  <b>
                    {cambioDesdeInicio === null
                      ? "Base"
                      : Math.abs(cambioDesdeInicio) < 0.05
                        ? "0,0 pts"
                        : `${cambioDesdeInicio > 0 ? "+" : "−"}${coma(Math.abs(cambioDesdeInicio))} pts`}
                  </b>
                  <span>
                    {punto.anio === anioInicial
                      ? `Año inicial de la serie (${anioInicial})`
                      : `Cambio desde ${anioInicial} (${coma(tasaInicio)} %)`}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="detalle">
              Eurostat no publica valor para {grupo.largo.toLowerCase()} en{" "}
              {punto.anio}. El hueco se declara en lugar de dibujarse como cero.
            </p>
          )}
        </div>

        {/* ---------------- BLOQUE 2: EJES DE BRECHA POR PAÍS ---------------- */}
        <div className="bloque">
          <h2>Dónde pesa más, país por país</h2>
          <p className="intro">
            Cada línea conecta la tasa de los nacionales (punto hueco) con la de
            ciudadanos de fuera de la UE (punto sólido) en {anioFinal}. Cambia el
            orden para ver dónde la tasa es más alta y dónde la distancia con los
            locales es mayor.
          </p>

          <div className="campo">
            <span className="etiqueta" id="lbl-orden">Ordenar los {PAISES.length} países por</span>
            <div className="fichas" role="group" aria-labelledby="lbl-orden">
              <button
                className="ficha"
                aria-pressed={orden === "tasa"}
                onClick={() => setOrden("tasa")}
              >
                Tasa más alta
              </button>
              <button
                className="ficha"
                aria-pressed={orden === "brecha"}
                onClick={() => setOrden("brecha")}
              >
                Brecha con nacionales
              </button>
            </div>
          </div>

          <div className="leyenda-ejes">
            <span><i className="muestra-punto ref" /> Nacionales</span>
            <span><i className="muestra-punto pri" /> Fuera de la UE</span>
          </div>

          {visibles.map((p) => {
            const tieneNat = p.nacionales !== null && p.nacionales !== undefined;
            const izq = tieneNat ? Math.min(p.nacionales, p.extra_ue) : p.extra_ue;
            const der = tieneNat ? Math.max(p.nacionales, p.extra_ue) : p.extra_ue;
            const bandera = p.banderas?.extra_ue;
            const invertido = tieneNat && p.extra_ue < p.nacionales;
            const cerca = tieneNat && Math.abs(p.extra_ue - p.nacionales) < 6;
            const claseValNat = cerca ? (invertido ? " valor-der" : " valor-izq") : "";
            const claseValExt = cerca ? (invertido ? " valor-izq" : " valor-der") : "";

            return (
              <div className="eje-pais" key={p.geo}>
                <div className="eje-cab">
                  <span className="eje-nombre">
                    {p.pais}
                    {bandera && (
                      <span
                        className="bandera"
                        title={bandera
                          .split("")
                          .map((k) => LEYENDA_BANDERAS[k] ?? k)
                          .join(" ")}
                      >
                        [{bandera}]
                      </span>
                    )}
                  </span>
                  <span className="eje-resumen">
                    {tieneNat
                      ? `${coma(p.extra_ue)} % · ${p.brecha > 0 ? "+" : "−"}${coma(Math.abs(p.brecha))} pts`
                      : `${coma(p.extra_ue)} %`}
                  </span>
                </div>

                <div className="eje" aria-hidden="true">
                  {tieneNat && (
                    <div
                      className={"puente" + (invertido ? " puente-inverso" : "")}
                      style={{
                        left: pctAncho(izq, ESCALA_PAIS),
                        width: pctAncho(der - izq, ESCALA_PAIS),
                      }}
                    />
                  )}
                  {tieneNat && (
                    <>
                      <div
                        className="punto referencia"
                        style={{ left: pctAncho(p.nacionales, ESCALA_PAIS) }}
                      />
                      <span
                        className={"valor referencia" + claseValNat}
                        style={{ left: pctAncho(p.nacionales, ESCALA_PAIS) }}
                      >
                        {coma(p.nacionales)}
                      </span>
                    </>
                  )}
                  <div
                    className="punto primario"
                    style={{ left: pctAncho(p.extra_ue, ESCALA_PAIS) }}
                  />
                  <span
                    className={"valor primario" + claseValExt}
                    style={{ left: pctAncho(p.extra_ue, ESCALA_PAIS) }}
                  >
                    {coma(p.extra_ue)}
                  </span>
                </div>
              </div>
            );
          })}

          {PAISES.length > visibles.length && (
            <button className="ficha btn-expandir" onClick={() => setVerTodos(true)}>
              Ver los {PAISES.length} países de la UE
            </button>
          )}
          {verTodos && (
            <button className="ficha btn-expandir" onClick={() => setVerTodos(false)}>
              Ver solo los principales
            </button>
          )}

          {mayorTasa && mayorBrecha && (
            <p className="detalle">
              {mayorTasa.pais} registra la tasa más alta para ciudadanos de fuera
              de la UE ({coma(mayorTasa.extra_ue)} %, frente a{" "}
              {coma(mayorTasa.nacionales)} % en nacionales), mientras que{" "}
              {mayorBrecha.pais} muestra la mayor distancia frente a sus propios
              nacionales ({coma(mayorBrecha.extra_ue)} % frente a{" "}
              {coma(mayorBrecha.nacionales)} %: +{coma(mayorBrecha.brecha)} puntos).
            </p>
          )}

          {conBandera.length > 0 && (
            <div className="detalle detalle-banderas">
              <strong>Banderas de advertencia de Eurostat ({conBandera.length} países):</strong>{" "}
              {conBandera.map((p) => `${p.pais} [${p.banderas.extra_ue}]`).join(", ")}.
              <ul className="lista-banderas">
                {clavesBandera.map((k) => (
                  <li key={k}>
                    <code>[{k}]</code> {LEYENDA_BANDERAS[k]}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {SIN_DATO.length > 0 && (
            <p className="detalle">
              {SIN_DATO.map((p) => p.pais).join(", ")} no publican valor para{" "}
              {anioFinal} en esta serie. La ausencia se declara aquí en lugar de
              rellenarse.
            </p>
          )}
        </div>

        {/* ---------------- BLOQUE 3: CIUDADANÍA VS NACIMIENTO ---------------- */}
        {CONTRASTE.length > 0 && (
          <div className="bloque">
            <h2>Cambiar el criterio mueve la cifra</h2>
            <p className="intro">
              Eurostat publica esta misma encuesta de {anioFinal} bajo dos
              criterios: por ciudadanía ({datos.conjunto}) y por país de
              nacimiento ({datos.conjunto_nacimiento}). No cuentan a las mismas
              personas.
            </p>

            {CONTRASTE.map((c) => (
              <div className="contraste-fila" key={c.id}>
                <div className="barra-cab">
                  <span>{c.etiqueta_ciudadania}</span>
                  <span className="n">
                    {coma(c.por_ciudadania)} % ciudadanía · {coma(c.por_nacimiento)} % nacimiento
                  </span>
                </div>
                <div className="pista pista-doble">
                  <div
                    className="relleno tenue"
                    style={{ width: pctAncho(c.por_ciudadania, ESCALA_SERIE) }}
                  />
                  <div
                    className="relleno acento encima"
                    style={{ width: pctAncho(c.por_nacimiento, ESCALA_SERIE) }}
                  />
                </div>
                <p className="barra-pie">
                  {c.diferencia !== null
                    ? `${Math.abs(c.diferencia) < 0.05 ? "Sin diferencia" : `${coma(Math.abs(c.diferencia))} puntos ${c.diferencia > 0 ? "menos" : "más"} al medir por país de nacimiento`}`
                    : "Sin contraste disponible"}
                </p>
              </div>
            ))}

            {contrasteExtra && contrasteExtra.diferencia !== null && (
              <p className="detalle">
                Entre personas de fuera de la UE, la tasa cae{" "}
                {coma(Math.abs(contrasteExtra.diferencia))} puntos al pasar de
                ciudadanía ({coma(contrasteExtra.por_ciudadania)} %) a país de
                nacimiento ({coma(contrasteExtra.por_nacimiento)} %). Quienes
                llevan más años en Europa y alcanzan ingresos más estables suelen
                nacionalizarse y pasan a contar como nacionales en la serie por
                ciudadanía.
              </p>
            )}
          </div>
        )}

        {/* ---------------- BLOQUE 4: BRECHA POR EDAD ---------------- */}
        {EDADES.length > 0 && (
          <div className="bloque">
            <h2>La edad cambia el riesgo</h2>
            <p className="intro">
              En la UE-27 ({anioFinal}), el riesgo de pobreza para ciudadanos de
              fuera de la UE frente a los nacionales según la franja de edad.
            </p>

            {EDADES.map((e) => (
              <div className="barra-fila edad-fila" key={e.codigo}>
                <div className="barra-cab">
                  <span>
                    {e.etiqueta}
                    {e.bandera_extra_ue && (
                      <span
                        className="bandera"
                        title={LEYENDA_BANDERAS[e.bandera_extra_ue] ?? e.bandera_extra_ue}
                      >
                        [{e.bandera_extra_ue}]
                      </span>
                    )}
                  </span>
                  <span className="n">
                    {coma(e.extra_ue)} % frente a {coma(e.nacionales)} %
                  </span>
                </div>
                <div className="pista pista-doble">
                  <div
                    className="relleno tenue"
                    style={{ width: pctAncho(e.nacionales, ESCALA_SERIE) }}
                  />
                  <div
                    className="relleno acento encima"
                    style={{ width: pctAncho(e.extra_ue, ESCALA_SERIE) }}
                  />
                </div>
                <p className="barra-pie">
                  Brecha: +{coma(e.brecha)} puntos
                  {e.bandera_extra_ue ? ` · aviso [${e.bandera_extra_ue}]: ${LEYENDA_BANDERAS[e.bandera_extra_ue] ?? e.bandera_extra_ue}` : ""}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="pie">
          <b>Fuente:</b> Eurostat, Encuesta de Condiciones de Vida de la UE
          (EU-SILC), conjuntos {datos.conjunto} (por ciudadanía) y{" "}
          {datos.conjunto_nacimiento} (por país de nacimiento), corte de edad{" "}
          {datos.edad}.
          {/* auditoria-ok: el umbral del 60 % de la mediana nacional, los tres criterios de AROPE y el corte de 18 años son la definición oficial fija de Eurostat, no datos calculados */}
          <span> El indicador AROPE (definición Europa 2030) agrupa a personas de 18 años o más que cumplen al menos una de tres condiciones: renta equivalente inferior al 60 % de la mediana nacional tras transferencias, privación material y social severa, o vivir en un hogar con muy baja intensidad laboral.</span>{" "}
          Como el umbral monetario es relativo a cada país, las tasas miden
          distancia respecto a la renta local, no un ingreso fijo en euros. La
          consulta exacta, el contraste completo y los límites declarados quedan
          en el <a href="/metodo/">método</a>; si encuentras un error, las{" "}
          <a href="/correcciones/">correcciones</a> explican cómo avisar.
        </div>
      </div>
    </div>
  );
}
