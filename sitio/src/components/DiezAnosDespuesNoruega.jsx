/* ==========================================================================
   Cardinal Datos: Diez años después, el título sigue sin cruzar (SSB Noruega)

   DATOS REALES: Statistisk sentralbyrå (SSB, oficina estadística de Noruega),
   tablas 13652 (años de residencia y sexo entre asalariados con educación
   superior, 2015 a 2025) y 13651 (sectores económicos NACE 2007).
   Recibe `datos` desde src/pages/diez-anos-despues-noruega.astro, leídos de
   data/sobrecualificacion-noruega/limpio.json. Ninguna cifra escrita a mano.

   Fondo claro con acento verde profundo (alterna con «Vivir al borde», en
   fondo oscuro y ámbar). Cero guiones largos en todo texto visible.
   ========================================================================== */

import { useState } from "react";

const coma = (v, d = 1) =>
  Number(v).toLocaleString("es", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

const entero = (v) => Math.round(Number(v)).toLocaleString("es");

const pctAncho = (v, escala) => `${Math.min(Math.max((v / escala) * 100, 0), 100)}%`;

// Nombres de las categorías oficiales de la dimensión Botid de SSB (tabla 13652).
const TRAMO_RECIENTE = "2 a 9 años";
const TRAMO_LARGO = "10 años o más";
const TRAMO_LARGO_CORTO = "10+ años";

export default function DiezAnosDespuesNoruega({ datos }) {
  const [origenId, setOrigenId] = useState("eee");
  const [sexoId, setSexoId] = useState("0");
  const [anioIdx, setAnioIdx] = useState(datos.serie.length - 1);
  const [vistaSector, setVistaSector] = useState("tasa");

  const origen = datos.origenes.find((o) => o.id === origenId) ?? datos.origenes[0];
  const sexo = datos.sexos.find((s) => s.id === sexoId) ?? datos.sexos[0];
  const punto = datos.serie[anioIdx] ?? datos.serie[datos.serie.length - 1];
  const ultimo = datos.serie[datos.serie.length - 1];

  const bloqueSexo = punto.por_sexo[sexo.id];
  const nor = bloqueSexo.abc;
  const rec = bloqueSexo[origen.id]["02-09"];
  const largo = bloqueSexo[origen.id]["10+"];

  const caidaTiempo =
    rec.tasa_sobrecual !== null && largo.tasa_sobrecual !== null
      ? rec.tasa_sobrecual - largo.tasa_sobrecual
      : null;

  const brechaLargo =
    largo.tasa_sobrecual !== null && nor.tasa_sobrecual !== null
      ? largo.tasa_sobrecual - nor.tasa_sobrecual
      : null;

  const vecesLocal =
    largo.tasa_sobrecual && nor.tasa_sobrecual
      ? largo.tasa_sobrecual / nor.tasa_sobrecual
      : null;

  // Bloque salarial: usa el año seleccionado (con aviso explícito si es 2015).
  const escalaSalario = Math.max(
    nor.mediana_prof ?? 0,
    largo.mediana_prof ?? 0,
    rec.mediana_prof ?? 0,
    80000
  );

  const difOcupLargo =
    largo.mediana_prof !== null && largo.mediana_otros !== null
      ? largo.mediana_prof - largo.mediana_otros
      : null;

  const difProfVsLocal =
    largo.mediana_prof !== null && nor.mediana_prof !== null
      ? largo.mediana_prof - nor.mediana_prof
      : null;

  const pctDifProfVsLocal =
    difProfVsLocal !== null && nor.mediana_prof
      ? (difProfVsLocal / nor.mediana_prof) * 100
      : null;

  // Bloque de sectores (tabla 13651, último año, total ambos sexos).
  const sectoresOrdenados = [...datos.sectores_ultimo].sort((a, b) => {
    const ba = a.por_origen[origen.id];
    const bb = b.por_origen[origen.id];
    if (vistaSector === "personas") {
      return (bb.otros ?? 0) - (ba.otros ?? 0);
    }
    return (bb.tasa_sobrecual ?? 0) - (ba.tasa_sobrecual ?? 0);
  });

  const maxPersonasSector = Math.max(
    ...sectoresOrdenados.map((s) => s.por_origen[origen.id].otros ?? 0),
    1
  );

  const totalOtrosUltimo = ultimo.por_sexo["0"][origen.id].total.otros ?? 0;
  const topPorPersonas = [...datos.sectores_ultimo].sort(
    (a, b) => (b.por_origen[origen.id].otros ?? 0) - (a.por_origen[origen.id].otros ?? 0)
  );
  const topUno = topPorPersonas[0];
  const topDos = topPorPersonas[1];
  const sumaTop =
    (topUno?.por_origen[origen.id].otros ?? 0) + (topDos?.por_origen[origen.id].otros ?? 0);
  const pctSumaTop = totalOtrosUltimo ? (sumaTop / totalOtrosUltimo) * 100 : null;

  const totalUnivInmigUltimo = ultimo.por_sexo["0"].zzz.total.total;
  const totalUnivLocalUltimo = ultimo.por_sexo["0"].abc.total;

  return (
    <div className="pieza" data-fondo="claro" style={{ "--acento": "var(--verde)" }}>
      <div className="marco">
        <p className="cejilla">SSB Noruega · {datos.anio}</p>

        {/* auditoria-ok: «Diez» nombra la categoría oficial de residencia 10+ de SSB, no un dato calculado */}
        <h1 className="titular">
          Diez años después,<br />
          <em>el título sigue sin cruzar</em>
        </h1>

        <p className="bajada">
          La pieza europea de Eurostat dejaba abierta una pregunta central: si el
          paso del tiempo corrige la sobrecualificación. Los registros
          administrativos de Noruega permiten medir qué ocurre tras una década en
          el país y cuánto pesa realmente en el salario mensual.
        </p>

        {/* ---- BLOQUE 1: TIEMPO DE RESIDENCIA Y EVOLUCIÓN ---- */}
        <div className="bloque">
          <h2>El tiempo reduce la brecha, pero no la cierra</h2>
          <p className="intro">
            Elige el bloque de origen, el sexo y el año para comparar a los
            asalariados universitarios según cuánto tiempo llevan viviendo en
            Noruega frente a la población no inmigrante.
          </p>

          <p className="etiqueta">Origen</p>
          <div className="fichas" role="tablist" aria-label="Bloque de origen">
            {datos.origenes.map((o) => (
              <button
                key={o.id}
                type="button"
                role="tab"
                aria-selected={o.id === origen.id}
                className={"ficha" + (o.id === origen.id ? " activa" : "")}
                onClick={() => setOrigenId(o.id)}
              >
                {o.breve}
              </button>
            ))}
          </div>

          <div className="fila-controles">
            <div>
              <p className="etiqueta">Sexo</p>
              <div className="fichas" role="tablist" aria-label="Sexo">
                {datos.sexos.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={s.id === sexo.id}
                    className={"ficha" + (s.id === sexo.id ? " activa" : "")}
                    onClick={() => setSexoId(s.id)}
                  >
                    {s.etiqueta}
                  </button>
                ))}
              </div>
            </div>

            <div className="deslizador deslizador-anio">
              <div className="deslizador-cab">
                <span className="etiqueta">Año del registro</span>
                <span className="anio-activo">{punto.anio}</span>
              </div>
              <input
                type="range"
                min={0}
                max={datos.serie.length - 1}
                step={1}
                value={anioIdx}
                aria-label="Año del registro de SSB"
                onChange={(e) => setAnioIdx(Number(e.target.value))}
              />
              <div className="deslizador-extremos">
                <span>{datos.anios[0]}</span>
                <span>{datos.anio}</span>
              </div>
            </div>
          </div>

          <div className="tarjeta">
            <p className="lectura-nor">
              <b className="dato-central">{coma(rec.tasa_sobrecual)} %</b>
              {/* auditoria-ok: «2 a 9 años» y «10 años o más» nombran las categorías fijas Botid de la tabla 13652 */}
              de los asalariados universitarios ({origen.corto}, {sexo.etiqueta.toLowerCase()}) con
              entre 2 y 9 años en Noruega trabajaba fuera de ocupaciones
              profesionales en {punto.anio}. Con 10 años o más la tasa baja a{" "}
              <strong>{coma(largo.tasa_sobrecual)} %</strong>, frente a{" "}
              <strong>{coma(nor.tasa_sobrecual)} %</strong> en la población no
              inmigrante.
            </p>

            <div className="comparativa-tiempo">
              <div className="barra-fila fila-activa">
                <div className="barra-cab">
                  <span>Con {TRAMO_RECIENTE} en Noruega</span>
                  <span className="n">
                    {coma(rec.tasa_sobrecual)} %{" "}
                    <small className="conteo">
                      ({entero(rec.otros)} de {entero(rec.total)})
                    </small>
                  </span>
                </div>
                <div className="pista">
                  <div
                    className="relleno central"
                    style={{ width: pctAncho(rec.tasa_sobrecual, 75) }}
                  />
                </div>
              </div>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Con {TRAMO_LARGO}</span>
                  <span className="n">
                    {coma(largo.tasa_sobrecual)} %{" "}
                    <small className="conteo">
                      ({entero(largo.otros)} de {entero(largo.total)})
                    </small>
                  </span>
                </div>
                <div className="pista">
                  <div
                    className="relleno acento"
                    style={{ width: pctAncho(largo.tasa_sobrecual, 75) }}
                  />
                </div>
              </div>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Población no inmigrante</span>
                  <span className="n">
                    {coma(nor.tasa_sobrecual)} %{" "}
                    <small className="conteo">
                      ({entero(nor.otros)} de {entero(nor.total)})
                    </small>
                  </span>
                </div>
                <div className="pista">
                  <div
                    className="relleno"
                    style={{ width: pctAncho(nor.tasa_sobrecual, 75) }}
                  />
                </div>
              </div>
            </div>

            <div className="cifras resumen-cifras">
              <div className="caja">
                <b>
                  {caidaTiempo !== null
                    ? `${caidaTiempo >= 0 ? "−" : "+"}${coma(Math.abs(caidaTiempo))} pts`
                    : "Sin dato"}
                </b>
                {/* auditoria-ok: nombres de categorías fijas de residencia de SSB */}
                <span>Caída al pasar de 2 a 9 años a 10+ años en {punto.anio}</span>
              </div>
              <div className="caja">
                <b>{vecesLocal !== null ? `${coma(vecesLocal)}×` : "Sin dato"}</b>
                {/* auditoria-ok: categoría fija 10+ de SSB */}
                <span>
                  Veces la tasa local tras 10+ años (
                  {brechaLargo !== null ? `+${coma(brechaLargo)} pts` : ""})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ---- BLOQUE 2: LA SORPRESA DEL SALARIO MEDIANO ---- */}
        <div className="bloque">
          <h2>La sorpresa está en el salario</h2>
          <p className="intro">
            Al separar el salario mediano mensual (en coronas noruegas, {datos.moneda})
            entre puestos profesionales y otras ocupaciones en {punto.anio},
            aparece qué explica de verdad la brecha de ingresos.
          </p>

          {punto.anio < datos.anio_salario_comparable && (
            <p className="aviso-salario">
              Aviso metodológico de SSB: los salarios de {punto.anio} corresponden
              a septiembre y usaron una metodología distinta a la aplicada desde{" "}
              {datos.anio_salario_comparable} (noviembre).
            </p>
          )}

          <div className="grid-salarios">
            <div className="tarjeta tarjeta-sal">
              {/* auditoria-ok: grupos 1 a 3 es el código estándar ISCO/STYRK de ocupaciones profesionales */}
              <p className="etiqueta">En puestos profesionales (grupos 1 a 3)</p>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Población no inmigrante</span>
                  <span className="n">{entero(nor.mediana_prof)} {datos.moneda}</span>
                </div>
                <div className="pista">
                  <div
                    className="relleno"
                    style={{ width: pctAncho(nor.mediana_prof, escalaSalario) }}
                  />
                </div>
              </div>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Inmigrantes, {TRAMO_LARGO_CORTO}</span>
                  <span className="n">{entero(largo.mediana_prof)} {datos.moneda}</span>
                </div>
                <div className="pista">
                  <div
                    className="relleno acento"
                    style={{ width: pctAncho(largo.mediana_prof, escalaSalario) }}
                  />
                </div>
              </div>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Inmigrantes, {TRAMO_RECIENTE}</span>
                  <span className="n">{entero(rec.mediana_prof)} {datos.moneda}</span>
                </div>
                <div className="pista">
                  <div
                    className="relleno acento-suave"
                    style={{ width: pctAncho(rec.mediana_prof, escalaSalario) }}
                  />
                </div>
              </div>
            </div>

            <div className="tarjeta tarjeta-sal">
              {/* auditoria-ok: grupos 4 a 9 es el código estándar ISCO/STYRK de ocupaciones no profesionales */}
              <p className="etiqueta">En otras ocupaciones (grupos 4 a 9)</p>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Población no inmigrante</span>
                  <span className="n">{entero(nor.mediana_otros)} {datos.moneda}</span>
                </div>
                <div className="pista">
                  <div
                    className="relleno"
                    style={{ width: pctAncho(nor.mediana_otros, escalaSalario) }}
                  />
                </div>
              </div>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Inmigrantes, {TRAMO_LARGO_CORTO}</span>
                  <span className="n">{entero(largo.mediana_otros)} {datos.moneda}</span>
                </div>
                <div className="pista">
                  <div
                    className="relleno central"
                    style={{ width: pctAncho(largo.mediana_otros, escalaSalario) }}
                  />
                </div>
              </div>

              <div className="barra-fila">
                <div className="barra-cab">
                  <span>Inmigrantes, {TRAMO_RECIENTE}</span>
                  <span className="n">{entero(rec.mediana_otros)} {datos.moneda}</span>
                </div>
                <div className="pista">
                  <div
                    className="relleno central"
                    style={{ width: pctAncho(rec.mediana_otros, escalaSalario) }}
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="detalle">
            {/* auditoria-ok: categoría fija 10+ de SSB */}
            Para {origen.corto} ({sexo.etiqueta.toLowerCase()}) en{" "}
            {punto.anio}, cruzar de una ocupación no profesional a un puesto
            profesional tras 10+ años representa{" "}
            <strong>+{entero(difOcupLargo)} {datos.moneda}</strong> al mes en
            salario mediano. En cambio, una vez dentro de un puesto profesional,
            la diferencia frente a la población no inmigrante es de{" "}
            <strong>
              {difProfVsLocal === 0
                ? `0 ${datos.moneda}`
                : `${difProfVsLocal > 0 ? "+" : "−"}${entero(Math.abs(difProfVsLocal))} ${datos.moneda}`}
            </strong>{" "}
            ({difProfVsLocal === 0 ? "0,0 %" : `${difProfVsLocal > 0 ? "+" : "−"}${coma(Math.abs(pctDifProfVsLocal))} %`}).
            El cuello de botella principal no está en pagar menos por el mismo
            cargo profesional, sino en cuántos años cuesta abrir esa puerta.
          </p>
        </div>

        {/* ---- BLOQUE 3: SECTORES ECONÓMICOS (TABLA 13651) ---- */}
        <div className="bloque">
          <h2>Dónde terminan trabajando</h2>
          <p className="intro">
            En {datos.anio} (ambos sexos, tabla {datos.tablas.sectores}), la
            sobrecualificación no se reparte por igual entre ramas de actividad.
            Para {origen.corto}, {topUno.etiqueta} y{" "}
            {topDos.etiqueta.toLowerCase()} concentran por sí solos el{" "}
            <strong>{coma(pctSumaTop)} %</strong> ({entero(sumaTop)} de{" "}
            {entero(totalOtrosUltimo)}) de todos los universitarios fuera de su
            profesión.
          </p>

          <div className="fichas" role="tablist" aria-label="Modo de vista por sector">
            <button
              type="button"
              role="tab"
              aria-selected={vistaSector === "tasa"}
              className={"ficha" + (vistaSector === "tasa" ? " activa" : "")}
              onClick={() => setVistaSector("tasa")}
            >
              Por tasa de sobrecualificación (%)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vistaSector === "personas"}
              className={"ficha" + (vistaSector === "personas" ? " activa" : "")}
              onClick={() => setVistaSector("personas")}
            >
              Por número de personas
            </button>
          </div>

          <div className="tarjeta">
            {vistaSector === "tasa" && (
              <div className="leyenda-sectores">
                <span>
                  <i className="muestra-barra pri" /> {origen.breve}
                </span>
                <span>
                  <i className="muestra-marca" /> Población no inmigrante
                </span>
              </div>
            )}

            {sectoresOrdenados.map((s, idx) => {
              const bInm = s.por_origen[origen.id];
              const bNor = s.por_origen.abc;
              const esTop = idx === 0;

              return (
                <div className="sector-fila" key={s.codigo}>
                  <div className="barra-cab">
                    <span className={esTop ? "sector-destacado" : ""}>
                      {s.etiqueta}
                    </span>
                    <span className="n">
                      {vistaSector === "tasa" ? (
                        <>
                          <strong>{coma(bInm.tasa_sobrecual)}&nbsp;%</strong>
                          <small className="conteo">
                            {" "}
                            (local: {coma(bNor.tasa_sobrecual)}&nbsp;%)
                          </small>
                        </>
                      ) : (
                        <>
                          <strong>{entero(bInm.otros)}</strong>
                          <small className="conteo">
                            {" "}
                            ({coma(bInm.tasa_sobrecual)} %)
                          </small>
                        </>
                      )}
                    </span>
                  </div>
                  <div className="pista pista-sector">
                    <div
                      className={"relleno " + (esTop ? "central" : "acento")}
                      style={{
                        width:
                          vistaSector === "tasa"
                            ? pctAncho(bInm.tasa_sobrecual, 85)
                            : pctAncho(bInm.otros, maxPersonasSector),
                      }}
                    />
                    {vistaSector === "tasa" && bNor.tasa_sobrecual !== null && (
                      <div
                        className="marca-local"
                        style={{ left: pctAncho(bNor.tasa_sobrecual, 85) }}
                        title={`Población no inmigrante: ${coma(bNor.tasa_sobrecual)} %`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---- BLOQUE 4: QUÉ DEJA FUERA ESTE REGISTRO ---- */}
        <div className="bloque">
          <h2>Qué deja fuera este registro</h2>
          <p className="detalle">
            A diferencia de la encuesta europea (<a href="/titulo-no-cruza/">El título no cruza</a>),
            estas tablas salen de los registros administrativos de empleo y
            nómina de Noruega ({entero(totalUnivInmigUltimo)} asalariados
            universitarios inmigrantes y {entero(totalUnivLocalUltimo)} no
            inmigrantes en {datos.anio}). Aun así tienen límites que conviene
            leer junto a las cifras:
          </p>
          <ul className="lista-limites">
            <li>
              {/* auditoria-ok: «dos años» es el criterio fijo de exclusión de SSB en la tabla 13652 */}
              <strong>Quedan fuera los recién llegados y los autónomos.</strong>{" "}
              SSB excluye de estas tablas a quienes llevan menos de dos años de
              residencia y a trabajadores por cuenta propia.
            </li>
            <li>
              <strong>Agrupaciones regionales fijas.</strong> El registro junta
              a América Latina, África, Asia y Europa no UE en un solo bloque,
              así que no permite aislar una nacionalidad concreta en estas
              tablas.
            </li>
            <li>
              <strong>Cambio de método salarial en {datos.anio_salario_comparable}.</strong>{" "}
              En {datos.anios[0]} los salarios se midieron en septiembre con una
              fórmula distinta; desde {datos.anio_salario_comparable} se miden
              en noviembre bajo una serie comparable.
            </li>
          </ul>
        </div>

        <div className="pie">
          <b>Fuente:</b> Statistisk sentralbyrå (SSB, oficina estadística de
          Noruega), tablas {datos.tablas.residencia} y {datos.tablas.sectores},
          actualizadas el {datos.actualizado_fuente}. Población asalariada de{" "}
          {datos.edad} años con estudios universitarios completados (empleo
          principal). El código que descarga los datos, los archivos JSON y las
          notas completas están en el <a href="/metodo/">método</a>.
        </div>
      </div>
    </div>
  );
}
