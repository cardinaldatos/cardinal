// Segundo post de Instagram para «Vivir al borde» (Eurostat EU-SILC):
// ángulo complementario al carrusel principal sin repetirlo.
//   1. Portada: casi el doble de personas en riesgo en una década
//   2. Serie 2015 a 2025: la brecha congelada (gráfico SVG de líneas)
//   3. Por edad: 16 a 29, 25 a 54 y 65+ frente a nacionales
//   4. El otro extremo del mapa: los 5 países de la UE con tasas más bajas
//   5. Cierre: busca tu país en la pieza interactiva
//
// Escala Manual de marca v2 (1080×1350, fondo #14181C, titular unificado a
// 128 px en Archivo 700, bajada 36–40 px en IBM Plex Sans, isotipo 62 px,
// fuentes .woff2 autoalojadas, cero cifras a mano y cero guiones largos).

import { chromium } from "playwright";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { coma } from "./comun.mjs";

const RAIZ = path.resolve(import.meta.dirname, "..");
const SALIDA = path.join(import.meta.dirname, "salida");
const PUBLICO = path.join(RAIZ, "sitio", "public");

const ANCHO = 1080;
const ALTO = 1350;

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

const millones = (milesVal) => `${coma(milesVal / 1000, 1)} millones`;
const pctAncho = (v, escala) => `${Math.min(Math.max((v / escala) * 100, 0), 100)}%`;

function marco({ cssFuentes, cejilla, paso, total, cuerpo, fuentePie, anclarAbajo = false, cssExtra = "" }) {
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
    width: ${ANCHO}px;
    height: ${ALTO}px;
    background: var(--tinta);
    color: var(--papel);
    font-family: 'IBM Plex Sans', system-ui, sans-serif;
    display: flex;
    flex-direction: column;
    padding: 68px 72px 60px;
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

  .bajada {
    font-size: 40px;
    line-height: 1.42;
    color: var(--texto-2);
    max-width: 34ch;
  }

  .bajada strong { color: var(--papel); font-weight: 600; }

  .bandera-tag {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 24px;
    color: var(--ambar);
    margin-left: 8px;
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
    <p class="contador">${paso} · ${total}</p>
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

function graficoSerieSvg(serie) {
  const W = 936;
  const H = 370;
  const padL = 78;
  const padR = 110;
  const padT = 36;
  const padB = 56;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxY = 60;

  const x = (i) => padL + (i / (serie.length - 1)) * innerW;
  const y = (v) => padT + innerH - (v / maxY) * innerH;

  const ptsExtra = serie.map((s, i) => `${x(i).toFixed(1)},${y(s.por_grupo.NEU27_2020_FOR).toFixed(1)}`).join(" ");
  const ptsNat = serie.map((s, i) => `${x(i).toFixed(1)},${y(s.por_grupo.NAT).toFixed(1)}`).join(" ");

  const primero = serie[0];
  const ultimo = serie[serie.length - 1];
  const medioIdx = Math.floor(serie.length / 2);
  const medio = serie[medioIdx];

  const rejilla = [20, 40, 60]
    .map(
      (g) => `
      <line x1="${padL}" y1="${y(g).toFixed(1)}" x2="${W - padR}" y2="${y(g).toFixed(1)}" stroke="#2E363D" stroke-width="1.5" />
      <text x="${padL - 16}" y="${(y(g) + 8).toFixed(1)}" text-anchor="end" fill="#5C6B72" font-family="IBM Plex Mono, monospace" font-size="24">${g}%</text>`
    )
    .join("");

  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Evolución del riesgo de pobreza en la UE">
    ${rejilla}
    <polyline fill="none" stroke="#5C6B72" stroke-width="6" stroke-linejoin="round" points="${ptsNat}" />
    <polyline fill="none" stroke="#C0392F" stroke-width="7" stroke-linejoin="round" points="${ptsExtra}" />

    <circle cx="${x(0).toFixed(1)}" cy="${y(primero.por_grupo.NEU27_2020_FOR).toFixed(1)}" r="9" fill="#C0392F" />
    <circle cx="${x(serie.length - 1).toFixed(1)}" cy="${y(ultimo.por_grupo.NEU27_2020_FOR).toFixed(1)}" r="10" fill="#C0392F" />
    <circle cx="${x(0).toFixed(1)}" cy="${y(primero.por_grupo.NAT).toFixed(1)}" r="8" fill="#14181C" stroke="#F1F2EF" stroke-width="3.5" />
    <circle cx="${x(serie.length - 1).toFixed(1)}" cy="${y(ultimo.por_grupo.NAT).toFixed(1)}" r="9" fill="#14181C" stroke="#F1F2EF" stroke-width="3.5" />

    <text x="${(x(serie.length - 1) + 16).toFixed(1)}" y="${(y(ultimo.por_grupo.NEU27_2020_FOR) + 9).toFixed(1)}" fill="#C0392F" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="27">${coma(ultimo.por_grupo.NEU27_2020_FOR, 1)}%</text>
    <text x="${(x(serie.length - 1) + 16).toFixed(1)}" y="${(y(ultimo.por_grupo.NAT) + 9).toFixed(1)}" fill="#F1F2EF" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="27">${coma(ultimo.por_grupo.NAT, 1)}%</text>

    <text x="${x(0).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#B9BEC1" font-family="IBM Plex Mono, monospace" font-size="25">${primero.anio}</text>
    <text x="${x(medioIdx).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#5C6B72" font-family="IBM Plex Mono, monospace" font-size="25">${medio.anio}</text>
    <text x="${x(serie.length - 1).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#F1F2EF" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="25">${ultimo.anio}</text>
  </svg>`;
}

function construirLaminas(datos, cssFuentes) {
  const TOTAL = 5;
  const primero = datos.serie[0];
  const ultimo = datos.serie[datos.serie.length - 1];
  const edades = datos.por_edad.filter((e) => e.codigo !== "Y_GE18");
  const bottom5 = [...datos.paises].sort((a, b) => a.extra_ue - b.extra_ue).slice(0, 5);
  const bajoLocal = datos.paises.filter((p) => p.brecha !== null && p.brecha < 0);
  const totalPaises = datos.paises.length + (datos.sin_dato?.length ?? 0);

  const FUENTE = `Fuente: Eurostat,<br />${datos.anio}`;
  const FUENTE_SERIE = `Fuente: Eurostat,<br />${primero.anio} a ${ultimo.anio}`;

  // LÁMINA 1: Portada
  const l1 = marco({
    cssFuentes,
    cejilla: "POBREZA UE",
    paso: 1,
    total: TOTAL,
    anclarAbajo: true,
    fuentePie: FUENTE_SERIE,
    cuerpo: `
      <h1 class="titular">En una década,<br /><em>casi el doble</em><span class="punto">.</span></h1>
      <p class="bajada">
        En ${primero.anio} había <strong>${millones(primero.miles.NEU27_2020_FOR)}</strong> de
        adultos de fuera de la UE en riesgo de pobreza. En ${ultimo.anio} son
        <strong>${millones(ultimo.miles.NEU27_2020_FOR)}</strong>, y la brecha frente a nacionales
        casi no se movió.
      </p>
    `,
  });

  // LÁMINA 2: Serie 2015 a 2025
  const l2 = marco({
    cssFuentes,
    cejilla: `${primero.anio} A ${ultimo.anio}`,
    paso: 2,
    total: TOTAL,
    fuentePie: FUENTE_SERIE,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 20px;">La brecha<br /><em>no se movió</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 36px; margin-bottom: 28px;">
        Pasó de <strong>+${coma(primero.brecha_extra_nat, 1)} puntos</strong> en ${primero.anio}
        a <strong>+${coma(ultimo.brecha_extra_nat, 1)} puntos</strong> en ${ultimo.anio}.
      </p>
      <div class="leyenda">
        <span><i class="swatch rojo"></i> Fuera de la UE (${coma(primero.por_grupo.NEU27_2020_FOR, 1)} % → ${coma(ultimo.por_grupo.NEU27_2020_FOR, 1)} %)</span>
        <span><i class="swatch ref"></i> Nacionales (${coma(primero.por_grupo.NAT, 1)} % → ${coma(ultimo.por_grupo.NAT, 1)} %)</span>
      </div>
      <div class="chart-wrap">${graficoSerieSvg(datos.serie)}</div>
    `,
    cssExtra: `
      .leyenda {
        display: flex;
        flex-wrap: wrap;
        gap: 12px 32px;
        font-size: 26px;
        color: var(--texto-2);
        margin-bottom: 18px;
      }
      .swatch {
        display: inline-block;
        width: 24px;
        height: 6px;
        margin-right: 10px;
        vertical-align: 4px;
      }
      .swatch.rojo { background: var(--rojo); }
      .swatch.ref { background: var(--pizarra); }
      .chart-wrap { margin-top: 4px; }
    `,
  });

  // LÁMINA 3: Todas las edades (16-29, 25-54, 65+)
  const filasEdad = edades
    .map((e) => {
      const esMax = e.codigo === "Y_GE65";
      const flag = e.bandera_extra_ue ? `<span class="bandera-tag">[${e.bandera_extra_ue}]</span>` : "";
      return `
        <div class="age-card${esMax ? " destaca" : ""}">
          <div class="age-top">
            <span class="age-name">${e.etiqueta}${flag}</span>
            <span class="age-vals">
              <strong class="${esMax ? "rojo" : "papel"}">${coma(e.extra_ue, 1)}&nbsp;%</strong>
              <span class="vs">vs. ${coma(e.nacionales, 1)}&nbsp;%</span>
            </span>
          </div>
          <div class="age-bars">
            <div class="track"><div class="fill ${esMax ? "rojo" : "ambar"}" style="width:${pctAncho(e.extra_ue, 65)}"></div></div>
            <div class="track slim"><div class="fill ref" style="width:${pctAncho(e.nacionales, 65)}"></div></div>
          </div>
        </div>`;
    })
    .join("");

  const l3 = marco({
    cssFuentes,
    cejilla: "POR EDAD",
    paso: 3,
    total: TOTAL,
    fuentePie: FUENTE,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 22px;">A cualquier<br /><em>edad, más alto</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 35px; margin-bottom: 30px;">
        Ni en plena edad laboral el riesgo cae cerca de la tasa de nacionales.
      </p>
      <div class="age-list">${filasEdad}</div>
    `,
    cssExtra: `
      .age-list { display: flex; flex-direction: column; gap: 22px; }
      .age-card {
        background: var(--superficie);
        border-left: 6px solid var(--ambar);
        padding: 24px 28px;
      }
      .age-card.destaca { border-left-color: var(--rojo); }
      .age-top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 16px;
        margin-bottom: 16px;
      }
      .age-name { font-size: 31px; font-weight: 600; color: var(--papel); }
      .age-vals {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 30px;
      }
      .age-vals strong { font-weight: 500; }
      .age-vals .rojo { color: var(--rojo); }
      .age-vals .papel { color: var(--papel); }
      .age-vals .vs { font-size: 24px; color: var(--pizarra); margin-left: 10px; }
      .age-bars { display: flex; flex-direction: column; gap: 8px; }
      .track { width: 100%; height: 14px; background: var(--tinta); }
      .track.slim { height: 8px; }
      .fill { height: 100%; }
      .fill.rojo { background: var(--rojo); }
      .fill.ambar { background: var(--ambar); }
      .fill.ref { background: var(--pizarra); }
    `,
  });

  // LÁMINA 4: El otro extremo del mapa (5 tasas más bajas)
  const filasBottom5 = bottom5
    .map((p) => {
      const menorQueLocal = p.brecha < 0;
      const flag = p.banderas?.extra_ue ? `<span class="bandera-tag">[${p.banderas.extra_ue}]</span>` : "";
      return `
        <div class="bar-row">
          <div class="bar-top">
            <span class="bar-name${menorQueLocal ? " activo" : ""}">${p.pais}${flag}</span>
            <span class="bar-val${menorQueLocal ? " activo" : ""}">
              ${coma(p.extra_ue, 1)}&nbsp;%
              <span class="bar-ref">(local: ${coma(p.nacionales, 1)}&nbsp;%)</span>
            </span>
          </div>
          <div class="bar-track">
            <div class="bar-fill${menorQueLocal ? " verde" : ""}" style="width:${pctAncho(p.extra_ue, 60)}"></div>
          </div>
        </div>`;
    })
    .join("");

  const nombresBajoLocal = bajoLocal.map((p) => p.pais).join(" y ");

  const l4 = marco({
    cssFuentes,
    cejilla: "EL OTRO EXTREMO",
    paso: 4,
    total: TOTAL,
    fuentePie: FUENTE,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 22px;">La otra cara<br /><em>del mapa</em><span class="punto">.</span></h1>
      <p class="bajada" style="font-size: 35px; margin-bottom: 34px;">
        En <strong>${nombresBajoLocal}</strong>, la tasa en migrantes de fuera de la UE es incluso
        menor que la de nacionales.
      </p>
      <div>${filasBottom5}</div>
    `,
    cssExtra: `
      .bar-row { margin-bottom: 22px; }
      .bar-row:last-child { margin-bottom: 0; }
      .bar-top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 10px;
      }
      .bar-name { font-size: 31px; color: var(--texto-2); }
      .bar-name.activo { color: var(--papel); font-weight: 600; }
      .bar-val {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 29px;
        color: var(--texto-2);
      }
      .bar-val.activo { color: var(--papel); font-weight: 500; }
      .bar-ref { font-size: 23px; color: var(--pizarra); margin-left: 8px; }
      .bar-track { width: 100%; height: 18px; background: var(--superficie); }
      .bar-fill { height: 100%; background: var(--pizarra); }
      .bar-fill.verde { background: var(--ambar); }
    `,
  });

  // LÁMINA 5: Cierre
  const l5 = marco({
    cssFuentes,
    cejilla: "CARDINAL DATOS",
    paso: 5,
    total: TOTAL,
    anclarAbajo: true,
    fuentePie: `Construido con IA<br />cardinaldatos.org/ia/`,
    cuerpo: `
      <h1 class="titular" style="margin-bottom: 30px;">Busca tu país<br /><em>en el gráfico</em><span class="punto">.</span></h1>
      <p class="bajada" style="margin-bottom: 36px;">
        Compara los ${totalPaises} países año por año desde ${primero.anio} hasta ${ultimo.anio},
        con las banderas de fiabilidad y los datos abiertos en el enlace de la bio.
      </p>
      <p class="url-inline">cardinaldatos.org/pobreza-migrantes-ue/</p>
    `,
    cssExtra: `
      .url-inline {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 30px;
        color: var(--papel);
      }
    `,
  });

  return [
    { archivo: "pobreza-ue-p2-1-portada.png", html: l1 },
    { archivo: "pobreza-ue-p2-2-decada.png", html: l2 },
    { archivo: "pobreza-ue-p2-3-edades.png", html: l3 },
    { archivo: "pobreza-ue-p2-4-extremo.png", html: l4 },
    { archivo: "pobreza-ue-p2-5-cierre.png", html: l5 },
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
  const rutaDatos = path.join(RAIZ, "data", "pobreza-migrantes-ue", "limpio.json");
  const datos = JSON.parse(await readFile(rutaDatos, "utf-8"));
  const cssFuentes = await cargarCssFuentes();
  const laminas = construirLaminas(datos, cssFuentes);

  const navegador = await abrirNavegador();
  for (const l of laminas) {
    const pagina = await navegador.newPage({
      viewport: { width: ANCHO, height: ALTO },
      deviceScaleFactor: 1,
    });
    await pagina.setContent(l.html, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: path.join(SALIDA, l.archivo) });
    await pagina.close();
    console.log(`  generado: ${l.archivo} (${ANCHO}×${ALTO})`);
  }
  await navegador.close();
  console.log(`\nListo. ${laminas.length} imagen(es) en ${SALIDA}`);
}

main().catch((e) => {
  console.error("FALLO:", e);
  process.exit(1);
});
