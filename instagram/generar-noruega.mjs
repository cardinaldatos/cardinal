// Genera el paquete de Instagram para la Pieza #5:
// «Diez años después, el título sigue sin cruzar» (SSB Noruega, tablas 13652 y 13651).
//
// Produce 12 imágenes (2 semanas de difusión en @cardinaldatos):
//   - Post 1 (lanzamiento, 6 láminas 1080×1350): noruega-p1-{1..6}.png
//   - Post 2 (seguimiento salario/década, 4 láminas 1080×1350): noruega-p2-{1..4}.png
//   - Historias de lanzamiento (2 láminas 1080×1920): noruega-historia-{1,2}.png
//
// Escala Manual de marca v2: fondo oscuro #14181C, titular unificado 128 px
// en Archivo 700, bajada 35–40 px en IBM Plex Sans, isotipo 62 px, fuentes
// .woff2 autoalojadas, cero cifras a mano y cero guiones largos.

import { chromium } from "playwright";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { coma } from "./comun.mjs";

const RAIZ = path.resolve(import.meta.dirname, "..");
const SALIDA = path.join(import.meta.dirname, "salida");
const PUBLICO = path.join(RAIZ, "sitio", "public");

const ISOTIPO_PIE = `
<svg viewBox="0 0 100 100" width="62" height="62" role="img" aria-label="Cardinal">
  <g transform="translate(0, 2)">
    <path d="M50 12 L56 46 L50 51 L44 46 Z" fill="#C0392F"/>
    <path d="M88 51 L56 57 L50 51 L56 45 Z" fill="#F1F2EF"/>
    <path d="M50 79 L44 57 L50 51 L56 57 Z" fill="#F1F2EF"/>
    <path d="M12 51 L44 45 L50 51 L44 57 Z" fill="#F1F2EF"/>
    <circle cx="50" cy="51" r="2.4" fill="#14181C"/>
  </g>
</svg>`;

const FUENTES_LOCALES = [
  ["Archivo", 400, "archivo-v25-latin-regular.woff2"],
  ["Archivo", 600, "archivo-v25-latin-600.woff2"],
  ["Archivo", 700, "archivo-v25-latin-700.woff2"],
  ["IBM Plex Sans", 400, "ibm-plex-sans-v23-latin-regular.woff2"],
  ["IBM Plex Sans", 500, "ibm-plex-sans-v23-latin-500.woff2"],
  ["IBM Plex Sans", 600, "ibm-plex-sans-v23-latin-600.woff2"],
  ["IBM Plex Mono", 400, "ibm-plex-mono-v20-latin-regular.woff2"],
  ["IBM Plex Mono", 500, "ibm-plex-mono-v20-latin-500.woff2"],
];

// Categorías oficiales de la dimensión Botid de SSB (tabla 13652).
const TRAMO_REC = "2 a 9 años";
const TRAMO_LARGO = "10 años o más";
const TRAMO_LARGO_CORTO = "10+ años";
const URL_PIEZA = "cardinaldatos.org/diez-anos-despues-noruega/";

async function cargarCssFuentes() {
  const reglas = [];
  for (const [familia, peso, archivo] of FUENTES_LOCALES) {
    const buf = await readFile(path.join(PUBLICO, archivo));
    const b64 = buf.toString("base64");
    reglas.push(
      `@font-face{font-family:'${familia}';font-style:normal;font-weight:${peso};src:url(data:font/woff2;base64,${b64}) format('woff2');}`
    );
  }
  return reglas.join("\n");
}

const entero = (v) => Math.round(Number(v)).toLocaleString("es");
const pctAncho = (v, escala) => `${Math.min(Math.max((v / escala) * 100, 0), 100)}%`;

function marco({
  ancho = 1080,
  alto = 1350,
  padding = "68px 72px 60px",
  cssFuentes,
  cejilla,
  paso = null,
  total = null,
  cuerpo,
  fuentePie,
  anclarAbajo = false,
  cssExtra = "",
}) {
  const contador = paso && total ? `${paso} · ${total}` : "";
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<style>
  ${cssFuentes}

  :root {
    --tinta: #14181C;
    --rojo: #C0392F;
    --papel: #F1F2EF;
    --verde: #0E5A57;
    --ambar: #E0A02E;
    --pizarra: #5C6B72;
    --texto-2: #B9BEC1;
    --superficie: #1E242A;
    --linea: #2E363D;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    width: ${ancho}px;
    height: ${alto}px;
    background: var(--tinta);
    color: var(--papel);
    font-family: 'IBM Plex Sans', system-ui, sans-serif;
    display: flex;
    flex-direction: column;
    padding: ${padding};
    overflow: hidden;
  }

  .encabezado {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }

  .cejilla {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 27px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--pizarra);
  }

  .contador {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 26px;
    letter-spacing: 0.12em;
    color: var(--pizarra);
  }

  .contenido {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: ${anclarAbajo ? "flex-end" : "center"};
    padding-bottom: ${anclarAbajo ? "54px" : "20px"};
  }

  .titular {
    font-family: 'Archivo', sans-serif;
    font-weight: 700;
    font-size: 128px;
    line-height: 1.02;
    letter-spacing: -0.028em;
    margin-bottom: 30px;
  }

  .titular em { font-style: normal; color: var(--rojo); }
  .titular .punto { color: var(--papel); }

  .dato-hero {
    font-family: 'Archivo', sans-serif;
    font-weight: 700;
    font-size: 184px;
    line-height: 0.96;
    letter-spacing: -0.03em;
    color: var(--rojo);
    margin-bottom: 22px;
  }

  .bajada {
    font-size: 40px;
    line-height: 1.42;
    color: var(--texto-2);
    max-width: 34ch;
  }

  .bajada strong { color: var(--papel); font-weight: 600; }

  .url-inline {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 29px;
    color: var(--papel);
  }

  .pie-firma {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
  }

  .pie-marca { display: flex; align-items: center; gap: 18px; }

  .pie-dominio {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 28px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--pizarra);
  }

  .pie-fuente {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 25px;
    line-height: 1.35;
    color: var(--pizarra);
    text-align: right;
  }

  ${cssExtra}
</style>
</head>
<body>
  <header class="encabezado">
    <p class="cejilla">${cejilla}</p>
    ${contador ? `<p class="contador">${contador}</p>` : ""}
  </header>

  <main class="contenido">${cuerpo}</main>

  <footer class="pie-firma">
    <div class="pie-marca">
      ${ISOTIPO_PIE}
      <p class="pie-dominio">CARDINALDATOS.ORG</p>
    </div>
    <p class="pie-fuente">${fuentePie}</p>
  </footer>
</body>
</html>`;
}

function graficoDecadaSvg(serie) {
  const W = 936;
  const H = 370;
  const padL = 78;
  const padR = 114;
  const padT = 34;
  const padB = 56;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxY = 50;

  const x = (i) => padL + (i / (serie.length - 1)) * innerW;
  const y = (v) => padT + innerH - (v / maxY) * innerH;

  const ptsEee = serie.map((s, i) => `${x(i).toFixed(1)},${y(s.por_sexo["0"].eee["10+"].tasa_sobrecual).toFixed(1)}`).join(" ");
  const ptsDdd = serie.map((s, i) => `${x(i).toFixed(1)},${y(s.por_sexo["0"].ddd["10+"].tasa_sobrecual).toFixed(1)}`).join(" ");
  const ptsNor = serie.map((s, i) => `${x(i).toFixed(1)},${y(s.por_sexo["0"].abc.tasa_sobrecual).toFixed(1)}`).join(" ");

  const primero = serie[0];
  const ultimo = serie[serie.length - 1];
  const medioIdx = Math.floor(serie.length / 2);
  const medio = serie[medioIdx];

  const vEeeFin = ultimo.por_sexo["0"].eee["10+"].tasa_sobrecual;
  const vDddFin = ultimo.por_sexo["0"].ddd["10+"].tasa_sobrecual;
  const vNorFin = ultimo.por_sexo["0"].abc.tasa_sobrecual;

  const rejilla = [10, 20, 30, 40]
    .map(
      (g) => `
      <line x1="${padL}" y1="${y(g).toFixed(1)}" x2="${W - padR}" y2="${y(g).toFixed(1)}" stroke="#2E363D" stroke-width="1.5" />
      <text x="${padL - 16}" y="${(y(g) + 8).toFixed(1)}" text-anchor="end" fill="#5C6B72" font-family="IBM Plex Mono, monospace" font-size="23">${g}%</text>`
    )
    .join("");

  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Evolución de sobrecualificación tras diez años">
    ${rejilla}
    <polyline fill="none" stroke="#5C6B72" stroke-width="5" stroke-linejoin="round" points="${ptsNor}" />
    <polyline fill="none" stroke="#0E5A57" stroke-width="6" stroke-linejoin="round" points="${ptsDdd}" />
    <polyline fill="none" stroke="#C0392F" stroke-width="7" stroke-linejoin="round" points="${ptsEee}" />

    <circle cx="${x(serie.length - 1).toFixed(1)}" cy="${y(vEeeFin).toFixed(1)}" r="9" fill="#C0392F" />
    <circle cx="${x(serie.length - 1).toFixed(1)}" cy="${y(vDddFin).toFixed(1)}" r="9" fill="#0E5A57" stroke="#F1F2EF" stroke-width="2.5" />
    <circle cx="${x(serie.length - 1).toFixed(1)}" cy="${y(vNorFin).toFixed(1)}" r="8" fill="#14181C" stroke="#F1F2EF" stroke-width="3" />

    <text x="${(x(serie.length - 1) + 16).toFixed(1)}" y="${(y(vEeeFin) - 2).toFixed(1)}" fill="#C0392F" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="26">${coma(vEeeFin, 1)}%</text>
    <text x="${(x(serie.length - 1) + 16).toFixed(1)}" y="${(y(vDddFin) + 20).toFixed(1)}" fill="#B9BEC1" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="26">${coma(vDddFin, 1)}%</text>
    <text x="${(x(serie.length - 1) + 16).toFixed(1)}" y="${(y(vNorFin) + 8).toFixed(1)}" fill="#F1F2EF" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="26">${coma(vNorFin, 1)}%</text>

    <text x="${x(0).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#B9BEC1" font-family="IBM Plex Mono, monospace" font-size="25">${primero.anio}</text>
    <text x="${x(medioIdx).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#5C6B72" font-family="IBM Plex Mono, monospace" font-size="25">${medio.anio}</text>
    <text x="${x(serie.length - 1).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#F1F2EF" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="25">${ultimo.anio}</text>
  </svg>`;
}

function construirLaminas(datos, cssFuentes) {
  const primero = datos.serie[0];
  const ultimo = datos.serie[datos.serie.length - 1];

  const tot0 = ultimo.por_sexo["0"];
  const muj = ultimo.por_sexo["2"];
  const hom = ultimo.por_sexo["1"];

  const nor = tot0.abc;
  const eeeRec = tot0.eee["02-09"];
  const eee10 = tot0.eee["10+"];

  const mujRec = muj.eee["02-09"];
  const muj10 = muj.eee["10+"];
  const mujNor = muj.abc;
  const homRec = hom.eee["02-09"];

  const vecesLocal = eee10.tasa_sobrecual / nor.tasa_sobrecual;
  const saltoSal = eee10.mediana_prof - eee10.mediana_otros;
  const difProfLocal = eee10.mediana_prof - nor.mediana_prof;

  const top4Sectores = [...datos.sectores_ultimo]
    .sort((a, b) => b.por_origen.eee.tasa_sobrecual - a.por_origen.eee.tasa_sobrecual)
    .slice(0, 4);

  const topPersonas = [...datos.sectores_ultimo].sort(
    (a, b) => b.por_origen.eee.otros - a.por_origen.eee.otros
  );
  const sumaTop2 = topPersonas[0].por_origen.eee.otros + topPersonas[1].por_origen.eee.otros;
  const pctTop2 = (sumaTop2 / tot0.eee.total.otros) * 100;

  const FUENTE = `Fuente: SSB Noruega,<br />${datos.anio}`;
  const FUENTE_SERIE = `Fuente: SSB Noruega,<br />${primero.anio} a ${ultimo.anio}`;

  // =========================================================================
  // POST 1 (LANZAMIENTO — 6 láminas 1080×1350)
  // =========================================================================
  const T1 = 6;

  const p1_1 = marco({
    cssFuentes,
    cejilla: "NORUEGA · SSB",
    paso: 1,
    total: T1,
    anclarAbajo: true,
    fuentePie: FUENTE,
    cuerpo: `
      <h1 class="titular">Una década<br /><em>sin cruzar</em><span class="punto">.</span></h1>
      <p class="bajada">
        En Noruega, el <strong>${coma(eeeRec.tasa_sobrecual, 1)}&nbsp;%</strong> de los universitarios
        de América Latina, África, Asia y Europa no UE (${TRAMO_REC}) trabaja fuera de su profesión.
        Tras ${TRAMO_LARGO}, todavía sigue ahí el <strong>${coma(eee10.tasa_sobrecual, 1)}&nbsp;%</strong>.
      </p>
    `,
  });

  const p1_2 = marco({
    cssFuentes,
    cejilla: "CON EL TIEMPO",
    paso: 2,
    total: T1,
    fuentePie: FUENTE,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 22px;">Baja, pero<br /><em>no se cierra</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 35px; margin-bottom: 42px;">
        Incluso con ${TRAMO_LARGO} en el país, la tasa multiplica por
        <strong>${coma(vecesLocal, 1)}</strong> la de la población no inmigrante.
      </p>
      <div class="bars">
        <div class="bar-row">
          <div class="bar-top">
            <span class="bar-name activo">Con ${TRAMO_REC} en Noruega</span>
            <span class="bar-val activo">${coma(eeeRec.tasa_sobrecual, 1)}&nbsp;%</span>
          </div>
          <div class="bar-track"><div class="bar-fill rojo" style="width:${pctAncho(eeeRec.tasa_sobrecual, 70)}"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-top">
            <span class="bar-name activo">Con ${TRAMO_LARGO}</span>
            <span class="bar-val activo">${coma(eee10.tasa_sobrecual, 1)}&nbsp;%</span>
          </div>
          <div class="bar-track"><div class="bar-fill verde" style="width:${pctAncho(eee10.tasa_sobrecual, 70)}"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-top">
            <span class="bar-name">Población no inmigrante</span>
            <span class="bar-val">${coma(nor.tasa_sobrecual, 1)}&nbsp;%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pctAncho(nor.tasa_sobrecual, 70)}"></div></div>
        </div>
      </div>
    `,
    cssExtra: `
      .bars { display: flex; flex-direction: column; gap: 32px; }
      .bar-top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; }
      .bar-name { font-size: 31px; color: var(--texto-2); }
      .bar-name.activo { color: var(--papel); font-weight: 600; }
      .bar-val { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 31px; color: var(--texto-2); }
      .bar-val.activo { color: var(--papel); font-weight: 500; }
      .bar-track { width: 100%; height: 22px; background: var(--superficie); }
      .bar-fill { height: 100%; background: var(--pizarra); }
      .bar-fill.rojo { background: var(--rojo); }
      .bar-fill.verde { background: var(--verde); }
    `,
  });

  const p1_3 = marco({
    cssFuentes,
    cejilla: "LA SORPRESA",
    paso: 3,
    total: T1,
    fuentePie: `SSB: tabla ${datos.tablas.residencia},<br />${datos.anio} (${datos.moneda}/mes)`,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 24px;">Igual puesto,<br /><em>mismo sueldo</em><span class="punto">.</span></h1>
      <div class="cards">
        <div class="card verde">
          <p class="card-eti">En puestos profesionales (${TRAMO_LARGO_CORTO})</p>
          <p class="card-num">${entero(eee10.mediana_prof)} ${datos.moneda}</p>
          <p class="card-sub">Frente a <strong>${entero(nor.mediana_prof)} ${datos.moneda}</strong> en noruegos (${difProfLocal > 0 ? "+" : "−"}${entero(Math.abs(difProfLocal))} ${datos.moneda}).</p>
        </div>
        <div class="card rojo">
          <p class="card-eti">En otras ocupaciones (${TRAMO_LARGO_CORTO})</p>
          <p class="card-num rojo">${entero(eee10.mediana_otros)} ${datos.moneda}</p>
          <p class="card-sub"><strong>−${entero(saltoSal)} ${datos.moneda}</strong> al mes por quedar fuera de la profesión.</p>
        </div>
      </div>
    `,
    cssExtra: `
      .cards { display: flex; flex-direction: column; gap: 24px; margin-top: 8px; }
      .card {
        background: var(--superficie);
        border-left: 6px solid var(--pizarra);
        padding: 28px 32px;
      }
      .card.verde { border-left-color: var(--verde); }
      .card.rojo { border-left-color: var(--rojo); }
      .card-eti {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 24px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--texto-2);
        margin-bottom: 12px;
      }
      .card-num {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 68px;
        font-weight: 500;
        line-height: 1.05;
        color: var(--papel);
        margin-bottom: 12px;
      }
      .card-num.rojo { color: var(--rojo); }
      .card-sub { font-size: 31px; line-height: 1.4; color: var(--texto-2); }
      .card-sub strong { color: var(--papel); font-weight: 600; }
    `,
  });

  const p1_4 = marco({
    cssFuentes,
    cejilla: "MUJERES",
    paso: 4,
    total: T1,
    fuentePie: FUENTE,
    cuerpo: `
      <p class="dato-hero">${coma(mujRec.tasa_sobrecual, 1)}&nbsp;%</p>
      <p class="sub-hero">de las universitarias con ${TRAMO_REC} trabaja fuera de su profesión.</p>
      <p class="bajada" style="font-size: 36px; margin-bottom: 36px;">
        Frente a <strong>${coma(homRec.tasa_sobrecual, 1)}&nbsp;%</strong> en hombres del mismo grupo.
        Con ${TRAMO_LARGO} baja a <strong>${coma(muj10.tasa_sobrecual, 1)}&nbsp;%</strong>.
      </p>
      <div class="dato-box">
        <p class="dato-box-txt">
          <strong>Y cuando entran a su profesión (${TRAMO_LARGO_CORTO}):</strong> ganan
          <strong>${entero(muj10.mediana_prof)} ${datos.moneda}/mes</strong>, exactamente la misma
          mediana que las mujeres noruegas (${entero(mujNor.mediana_prof)} ${datos.moneda}).
        </p>
      </div>
    `,
    cssExtra: `
      .sub-hero {
        font-family: 'Archivo', sans-serif;
        font-weight: 700;
        font-size: 56px;
        line-height: 1.1;
        letter-spacing: -0.02em;
        color: var(--papel);
        margin-bottom: 26px;
        max-width: 19ch;
      }
      .dato-box {
        background: var(--superficie);
        border-left: 6px solid var(--verde);
        padding: 24px 28px;
      }
      .dato-box-txt { font-size: 29px; line-height: 1.44; color: var(--texto-2); }
      .dato-box-txt strong { color: var(--papel); font-weight: 600; }
    `,
  });

  const filasSec = top4Sectores
    .map((s, idx) => {
      const bInm = s.por_origen.eee;
      const bNor = s.por_origen.abc;
      const activo = idx === 0;
      return `
        <div class="bar-row">
          <div class="bar-top">
            <span class="bar-name${activo ? " activo" : ""}">${s.etiqueta}</span>
            <span class="bar-val${activo ? " activo" : ""}">${coma(bInm.tasa_sobrecual, 1)}&nbsp;%</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill${activo ? " rojo" : " verde"}" style="width:${pctAncho(bInm.tasa_sobrecual, 85)}"></div>
            <div class="marca" style="left:${pctAncho(bNor.tasa_sobrecual, 85)}"></div>
          </div>
        </div>`;
    })
    .join("");

  const p1_5 = marco({
    cssFuentes,
    cejilla: "SECTORES",
    paso: 5,
    total: T1,
    fuentePie: `SSB: tabla ${datos.tablas.sectores},<br />${datos.anio}`,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 20px;">Dónde acaban<br /><em>trabajando</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 34px; margin-bottom: 30px;">
        <strong>${topPersonas[0].etiqueta}</strong> y <strong>${topPersonas[1].etiqueta.toLowerCase()}</strong>
        concentran el <strong>${coma(pctTop2, 1)}&nbsp;%</strong> de los universitarios sobrecualificados.
      </p>
      <div class="leyenda">
        <span><i class="sw rojo"></i> Inmigrantes</span>
        <span><i class="sw marca-sw"></i> Tasa en noruegos</span>
      </div>
      <div class="bars">${filasSec}</div>
    `,
    cssExtra: `
      .leyenda { display: flex; gap: 32px; font-size: 25px; color: var(--texto-2); margin-bottom: 24px; }
      .sw { display: inline-block; margin-right: 10px; vertical-align: middle; }
      .sw.rojo { width: 22px; height: 10px; background: var(--rojo); }
      .sw.marca-sw { width: 4px; height: 22px; background: var(--papel); }
      .bars { display: flex; flex-direction: column; gap: 24px; }
      .bar-top { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-bottom: 10px; }
      .bar-name { font-size: 29px; color: var(--texto-2); }
      .bar-name.activo { color: var(--papel); font-weight: 600; }
      .bar-val { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 29px; color: var(--texto-2); white-space: nowrap; }
      .bar-val.activo { color: var(--papel); font-weight: 500; }
      .bar-track { position: relative; width: 100%; height: 20px; background: var(--superficie); }
      .bar-fill { height: 100%; }
      .bar-fill.rojo { background: var(--rojo); }
      .bar-fill.verde { background: var(--verde); }
      .marca { position: absolute; top: -5px; bottom: -5px; width: 4px; background: var(--papel); transform: translateX(-50%); }
    `,
  });

  const p1_6 = marco({
    cssFuentes,
    cejilla: "CARDINAL DATOS",
    paso: 6,
    total: T1,
    anclarAbajo: true,
    fuentePie: `Construido con IA<br />cardinaldatos.org/ia/`,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 30px;">Nóminas reales,<br /><em>no encuestas</em><span class="punto">.</span></h1>
      <p class="bajada" style="margin-bottom: 34px;">
        Explora la serie de ${primero.anio} a ${ultimo.anio} por origen, sexo y sector,
        con el código y los archivos abiertos en el enlace de la bio.
      </p>
      <p class="url-inline">${URL_PIEZA}</p>
    `,
  });

  // =========================================================================
  // POST 2 (SEMANA 2 — 4 láminas 1080×1350: el mito del sueldo y la década)
  // =========================================================================
  const T2 = 4;
  const eee10Ini = primero.por_sexo["0"].eee["10+"].tasa_sobrecual;
  const ddd10Ini = primero.por_sexo["0"].ddd["10+"].tasa_sobrecual;
  const ddd10Fin = tot0.ddd["10+"].tasa_sobrecual;

  const p2_1 = marco({
    cssFuentes,
    cejilla: "SALARIOS · NORUEGA",
    paso: 1,
    total: T2,
    anclarAbajo: true,
    fuentePie: FUENTE,
    cuerpo: `
      <h1 class="titular">Mismo cargo,<br /><em>mismo sueldo</em><span class="punto">.</span></h1>
      <p class="bajada">
        En Noruega, una mujer migrante universitaria que entra a su profesión tras ${TRAMO_LARGO}
        gana <strong>${entero(muj10.mediana_prof)} ${datos.moneda}</strong> al mes: la misma mediana
        exacta que una mujer noruega.
      </p>
    `,
  });

  const p2_2 = marco({
    cssFuentes,
    cejilla: "EL CUELLO DE BOTELLA",
    paso: 2,
    total: T2,
    fuentePie: `SSB: tabla ${datos.tablas.residencia},<br />${datos.anio}`,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 24px;">Lo que cuesta<br /><em>esa puerta</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 36px; margin-bottom: 36px;">
        La brecha salarial no viene de pagar menos por el mismo cargo profesional, sino de
        quedar fuera de la profesión.
      </p>
      <div class="salto-box">
        <p class="salto-eti">Brecha mensual al cruzar a un puesto profesional (${TRAMO_LARGO_CORTO})</p>
        <p class="salto-num">+${entero(saltoSal)} ${datos.moneda}</p>
        <p class="salto-det">De ${entero(eee10.mediana_otros)} ${datos.moneda} (otras ocupaciones) a ${entero(eee10.mediana_prof)} ${datos.moneda} (profesionales).</p>
      </div>
    `,
    cssExtra: `
      .salto-box {
        background: var(--superficie);
        border-left: 6px solid var(--rojo);
        padding: 32px 34px;
      }
      .salto-eti {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 24px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--texto-2);
        margin-bottom: 14px;
      }
      .salto-num {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 86px;
        font-weight: 500;
        color: var(--rojo);
        line-height: 1;
        margin-bottom: 18px;
      }
      .salto-det { font-size: 31px; line-height: 1.42; color: var(--texto-2); }
    `,
  });

  const p2_3 = marco({
    cssFuentes,
    cejilla: `${primero.anio} A ${ultimo.anio}`,
    paso: 3,
    total: T2,
    fuentePie: FUENTE_SERIE,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 20px;">Una década<br /><em>sin ceder</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 34px; margin-bottom: 24px;">
        En ${TRAMO_LARGO_CORTO}, la tasa de América Latina, África y Asia pasó de
        <strong>${coma(eee10Ini, 1)}&nbsp;%</strong> a <strong>${coma(eee10.tasa_sobrecual, 1)}&nbsp;%</strong>;
        en UE, nórdicos y EE. UU. subió de <strong>${coma(ddd10Ini, 1)}&nbsp;%</strong> a
        <strong>${coma(ddd10Fin, 1)}&nbsp;%</strong>.
      </p>
      <div class="leyenda">
        <span><i class="sw rojo"></i> AmLat, África y Asia (${TRAMO_LARGO_CORTO})</span>
        <span><i class="sw verde"></i> UE, nórdicos y EE. UU. (${TRAMO_LARGO_CORTO})</span>
        <span><i class="sw ref"></i> Noruegos</span>
      </div>
      <div>${graficoDecadaSvg(datos.serie)}</div>
    `,
    cssExtra: `
      .leyenda { display: flex; flex-wrap: wrap; gap: 10px 26px; font-size: 24px; color: var(--texto-2); margin-bottom: 14px; }
      .sw { display: inline-block; width: 22px; height: 6px; margin-right: 8px; vertical-align: 4px; }
      .sw.rojo { background: var(--rojo); }
      .sw.verde { background: var(--verde); }
      .sw.ref { background: var(--pizarra); }
    `,
  });

  const p2_4 = marco({
    cssFuentes,
    cejilla: "CARDINAL DATOS",
    paso: 4,
    total: T2,
    anclarAbajo: true,
    fuentePie: `Construido con IA<br />cardinaldatos.org/ia/`,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 30px;">El dato real<br /><em>de Noruega</em><span class="punto">.</span></h1>
      <p class="bajada" style="margin-bottom: 34px;">
        Registros administrativos de ${entero(tot0.zzz.total.total)} universitarios inmigrantes
        y ${entero(nor.total)} no inmigrantes. Explora la pieza interactiva en la bio.
      </p>
      <p class="url-inline">${URL_PIEZA}</p>
    `,
  });

  // =========================================================================
  // HISTORIAS (2 láminas 1080×1920)
  // =========================================================================
  const h1 = marco({
    ancho: 1080,
    alto: 1920,
    padding: "220px 72px 210px",
    cssFuentes,
    cejilla: "NORUEGA · SSB",
    fuentePie: "Vota arriba",
    cuerpo: `
      <h1 class="titular" style="font-size: 98px; line-height: 1.06; margin-bottom: 36px;">
        En Noruega, ¿el tiempo arregla la <em>sobrecualificación</em> migrante?
      </h1>
      <p class="bajada" style="font-size: 38px; margin-bottom: 60px;">
        Nóminas y registros oficiales de SSB tras ${TRAMO_LARGO} viviendo en el país.
      </p>
      <div style="height: 440px;"></div>
    `,
  });

  const h2 = marco({
    ancho: 1080,
    alto: 1920,
    padding: "220px 72px 220px",
    cssFuentes,
    cejilla: "NORUEGA · SSB",
    fuentePie: FUENTE,
    cuerpo: `
      <p class="dato-hero" style="font-size: 196px; margin-bottom: 20px;">${coma(eee10.tasa_sobrecual, 1)}&nbsp;%</p>
      <p class="sub-h2">sigue fuera de su profesión incluso tras ${TRAMO_LARGO} en Noruega.</p>
      <p class="bajada" style="font-size: 36px; margin-bottom: 48px;">
        Entre ${TRAMO_REC} es <strong>${coma(eeeRec.tasa_sobrecual, 1)}&nbsp;%</strong>
        (<strong>${coma(mujRec.tasa_sobrecual, 1)}&nbsp;%</strong> en mujeres).
        Pero quienes sí logran entrar a puestos profesionales cobran casi igual que los noruegos.
      </p>
      <div class="zona-link">
        <p class="link-cta">Abre la pieza interactiva ↓</p>
      </div>
    `,
    cssExtra: `
      .sub-h2 {
        font-family: 'Archivo', sans-serif;
        font-weight: 700;
        font-size: 58px;
        line-height: 1.12;
        letter-spacing: -0.02em;
        color: var(--papel);
        margin-bottom: 30px;
      }
      .zona-link { height: 260px; display: flex; align-items: flex-start; padding-top: 24px; }
      .link-cta { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 28px; color: var(--papel); }
    `,
  });

  return [
    { archivo: "noruega-p1-1-portada.png", html: p1_1, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p1-2-tiempo.png", html: p1_2, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p1-3-salario.png", html: p1_3, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p1-4-mujeres.png", html: p1_4, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p1-5-sectores.png", html: p1_5, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p1-6-cierre.png", html: p1_6, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p2-1-portada.png", html: p2_1, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p2-2-puerta.png", html: p2_2, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p2-3-decada.png", html: p2_3, ancho: 1080, alto: 1350 },
    { archivo: "noruega-p2-4-cierre.png", html: p2_4, ancho: 1080, alto: 1350 },
    { archivo: "noruega-historia-1-encuesta.png", html: h1, ancho: 1080, alto: 1920 },
    { archivo: "noruega-historia-2-dato.png", html: h2, ancho: 1080, alto: 1920 },
  ];
}

async function abrirNavegador() {
  try {
    return await chromium.launch();
  } catch (err) {
    for (const channel of ["msedge", "chrome"]) {
      try {
        return await chromium.launch({ channel });
      } catch {}
    }
    throw err;
  }
}

async function main() {
  await mkdir(SALIDA, { recursive: true });
  const idxDatos = process.argv.indexOf("--datos");
  const rutaDatos =
    idxDatos !== -1 && process.argv[idxDatos + 1]
      ? process.argv[idxDatos + 1]
      : path.join(RAIZ, "data", "sobrecualificacion-noruega", "limpio.json");

  const datos = JSON.parse((await readFile(rutaDatos, "utf-8")).replace(/^\uFEFF/, ""));
  const cssFuentes = await cargarCssFuentes();
  const laminas = construirLaminas(datos, cssFuentes);

  const navegador = await abrirNavegador();
  for (const l of laminas) {
    const pagina = await navegador.newPage({
      viewport: { width: l.ancho, height: l.alto },
      deviceScaleFactor: 1,
    });
    await pagina.setContent(l.html, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: path.join(SALIDA, l.archivo) });
    await pagina.close();
    console.log(`  generado: ${l.archivo} (${l.ancho}×${l.alto})`);
  }
  await navegador.close();
  console.log(`\nListo. ${laminas.length} imagen(es) en ${SALIDA}`);
}

main().catch((e) => {
  console.error("FALLO:", e);
  process.exit(1);
});
