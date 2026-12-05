// Genera el paquete de Instagram para «Vivir al borde» (Eurostat EU-SILC,
// riesgo de pobreza o exclusión social en la UE por ciudadanía):
//   - Carrusel de 6 láminas (1080×1350, fondo oscuro)
//   - 2 historias (1080×1920, respetando zonas seguras de stickers)
//
// Sigue el formato editorial vigente de @cardinaldatos (Manual de marca v2):
//   - Cejilla superior corta en mono (26 px), mucho aire oscuro arriba.
//   - Titulares grandes en Archivo 700 (86–118 px), énfasis en rojo cardinal
//     y punto final en papel.
//   - Cuerpo siempre legible en móvil (34–38 px en IBM Plex Sans) y etiquetas
//     de gráfico nunca por debajo de 26 px.
//   - Pie firma limpio sin línea divisoria: isotipo + CARDINALDATOS.ORG a la
//     izquierda y fuente a la derecha.
//
// Lee todas las cifras de data/pobreza-migrantes-ue/limpio.json y usa las
// fuentes .woff2 autoalojadas de sitio/public/. Ninguna cifra va a mano.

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

const personas = (milesVal) => {
  if (milesVal === null || milesVal === undefined) return "";
  if (milesVal >= 1000) return `${coma(milesVal / 1000, 1)} millones`;
  return `${Math.round(milesVal).toLocaleString("es")} mil`;
};

const pctAncho = (v, escala) => `${Math.min(Math.max((v / escala) * 100, 0), 100)}%`;

function marco({
  ancho,
  alto,
  padding,
  cssFuentes,
  cejilla,
  contador,
  cuerpo,
  fuentePie,
  centrarVertical = false,
  cssExtra = "",
}) {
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
    justify-content: ${centrarVertical ? "flex-end" : "center"};
    padding-bottom: ${centrarVertical ? "54px" : "24px"};
  }

  .titular {
    font-family: 'Archivo', sans-serif;
    font-weight: 700;
    font-size: 128px;
    line-height: 1.02;
    letter-spacing: -0.028em;
    margin-bottom: 34px;
  }

  .titular em {
    font-style: normal;
    color: var(--rojo);
  }

  .titular .punto {
    color: var(--papel);
  }

  .dato-hero {
    font-family: 'Archivo', sans-serif;
    font-weight: 700;
    font-size: 176px;
    line-height: 0.96;
    letter-spacing: -0.03em;
    color: var(--rojo);
    margin-bottom: 24px;
  }

  .dato-hero .bandera-hero {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-weight: 500;
    font-size: 46px;
    color: var(--ambar);
    vertical-align: super;
    margin-left: 12px;
  }

  .bajada {
    font-size: 40px;
    line-height: 1.42;
    color: var(--texto-2);
    max-width: 34ch;
  }

  .bajada strong {
    color: var(--papel);
    font-weight: 600;
  }

  .pie-firma {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
  }

  .pie-marca {
    display: flex;
    align-items: center;
    gap: 18px;
  }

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

  .bandera-tag {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 24px;
    color: var(--ambar);
    margin-left: 10px;
  }

  ${cssExtra}
</style>
</head>
<body>
  <div class="encabezado">
    <p class="cejilla">${cejilla}</p>
    ${contador ? `<p class="contador">${contador}</p>` : ""}
  </div>

  <main class="contenido">
    ${cuerpo}
  </main>

  <footer class="pie-firma">
    <div class="pie-marca">
      ${ISOTIPO_PIE}
      <p class="pie-dominio">CARDINALDATOS.ORG</p>
    </div>
    ${fuentePie ? `<p class="pie-fuente">${fuentePie}</p>` : ""}
  </footer>
</body>
</html>`;
}

function construirLaminas(datos, cssFuentes) {
  const ultimo = datos.serie[datos.serie.length - 1];
  const extraUe = ultimo.por_grupo.NEU27_2020_FOR;
  const nat = ultimo.por_grupo.NAT;
  const milesExtra = ultimo.miles?.NEU27_2020_FOR;

  const porTasa = [...datos.paises].sort((a, b) => b.extra_ue - a.extra_ue);
  const topTasa = porTasa[0];
  const top5Tasa = porTasa.slice(0, 5);

  const porBrecha = [...datos.paises]
    .filter((p) => p.brecha !== null)
    .sort((a, b) => b.brecha - a.brecha);
  const topBrecha = porBrecha[0];
  const top4Brecha = porBrecha.slice(0, 4);

  const edad65 = datos.por_edad.find((e) => e.codigo === "Y_GE65");
  const contrasteExtra = datos.contraste_nacimiento.find((c) => c.id === "NEU27_2020_FOR");
  const conBandera = datos.paises.filter((p) => p.banderas?.extra_ue);
  const totalPaises = datos.paises.length + (datos.sin_dato?.length ?? 0);
  const totalAnios = datos.anios.length;

  const TOTAL = 6;
  const ESCALA = 60;
  const FUENTE_CORTA = `Fuente: Eurostat,<br />${datos.anio}`;

  /* ---- LÁMINA 1: Portada de grid (mismo peso y aire que «El título no cruza.») ---- */
  const l1 = marco({
    ancho: 1080,
    alto: 1350,
    padding: "68px 72px 60px",
    cssFuentes,
    cejilla: "POBREZA UE",
    contador: `1 · ${TOTAL}`,
    centrarVertical: true,
    cuerpo: `
      <p class="titular">Vivir<br /><em>al borde</em><span class="punto">.</span></p>
      <p class="bajada">
        El <strong>${coma(extraUe, 1)} %</strong> de los adultos de fuera de la UE,
        cerca de <strong>${personas(milesExtra)}</strong>, vive en riesgo de
        pobreza o exclusión social. Más del doble que los nacionales
        (<strong>${coma(nat, 1)} %</strong>).
      </p>
    `,
    fuentePie: FUENTE_CORTA,
  });

  /* ---- LÁMINA 2: España #1 en tasa + top 5 súper legible ---- */
  const filasTop5 = top5Tasa
    .map((p, i) => {
      const activo = i === 0;
      const flag = p.banderas?.extra_ue ? `<span class="bandera-tag">[${p.banderas.extra_ue}]</span>` : "";
      return `
        <div class="bar-row">
          <div class="bar-top">
            <span class="bar-name${activo ? " activo" : ""}">${p.pais}${flag}</span>
            <span class="bar-val${activo ? " activo" : ""}">${coma(p.extra_ue, 1)} %</span>
          </div>
          <div class="bar-track"><div class="bar-fill${activo ? " activo" : ""}" style="width:${pctAncho(p.extra_ue, ESCALA)}"></div></div>
        </div>`;
    })
    .join("");

  const l2 = marco({
    ancho: 1080,
    alto: 1350,
    padding: "68px 72px 60px",
    cssFuentes,
    cejilla: "TASA MÁS ALTA",
    contador: `2 · ${TOTAL}`,
    cuerpo: `
      <p class="titular" style="margin-bottom: 22px;">
        ${topTasa.pais}:<br /><em>${coma(topTasa.extra_ue, 1)} %</em><span class="punto">.</span>
      </p>
      <p class="bajada" style="font-size: 36px; margin-bottom: 36px;">
        Más de la mitad de los adultos de fuera de la UE, frente a
        <strong>${coma(topTasa.nacionales, 1)} %</strong> en nacionales.
      </p>
      <div>${filasTop5}</div>
    `,
    fuentePie: FUENTE_CORTA,
    cssExtra: `
      .bar-row { margin-bottom: 20px; }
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
        font-size: 30px;
        color: var(--texto-2);
      }
      .bar-val.activo { color: var(--papel); font-weight: 500; }
      .bar-track { width: 100%; height: 18px; background: var(--superficie); }
      .bar-fill { height: 100%; background: var(--pizarra); }
      .bar-fill.activo { background: var(--rojo); }
    `,
  });

  /* ---- LÁMINA 3: Países Bajos #1 en brecha + 4 ejes grandes y claros ---- */
  const filasBrecha = top4Brecha
    .map((p, i) => {
      const izq = Math.min(p.nacionales, p.extra_ue);
      const der = Math.max(p.nacionales, p.extra_ue);
      const activo = i === 0;
      return `
        <div class="gap-row">
          <div class="gap-top">
            <span class="gap-name${activo ? " activo" : ""}">${p.pais}</span>
            <span class="gap-val${activo ? " activo" : ""}">${coma(p.nacionales, 1)} % → ${coma(p.extra_ue, 1)} %</span>
          </div>
          <div class="gap-axis">
            <div class="gap-bridge${activo ? " activo" : ""}" style="left:${pctAncho(izq, ESCALA)};width:${pctAncho(der - izq, ESCALA)}"></div>
            <div class="gap-dot ref" style="left:${pctAncho(p.nacionales, ESCALA)}"></div>
            <div class="gap-dot pri${activo ? " activo" : ""}" style="left:${pctAncho(p.extra_ue, ESCALA)}"></div>
          </div>
        </div>`;
    })
    .join("");

  const l3 = marco({
    ancho: 1080,
    alto: 1350,
    padding: "68px 72px 60px",
    cssFuentes,
    cejilla: "MAYOR BRECHA",
    contador: `3 · ${TOTAL}`,
    cuerpo: `
      <p class="titular" style="margin-bottom: 22px;">
        ${topBrecha.pais}:<br /><em>+${coma(topBrecha.brecha, 1)} pts</em><span class="punto">.</span>
      </p>
      <p class="bajada" style="font-size: 36px; margin-bottom: 30px;">
        La mayor distancia frente a locales: <strong>${coma(topBrecha.extra_ue, 1)} %</strong>
        frente a <strong>${coma(topBrecha.nacionales, 1)} %</strong>.
      </p>
      <div class="gap-legend">
        <span><i class="gdot ref"></i> Nacionales</span>
        <span><i class="gdot pri"></i> Fuera de la UE</span>
      </div>
      <div>${filasBrecha}</div>
    `,
    fuentePie: FUENTE_CORTA,
    cssExtra: `
      .gap-legend {
        display: flex;
        gap: 36px;
        font-size: 27px;
        color: var(--texto-2);
        margin-bottom: 22px;
      }
      .gdot {
        display: inline-block;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        margin-right: 10px;
        vertical-align: -2px;
      }
      .gdot.ref { background: var(--tinta); border: 3px solid var(--papel); }
      .gdot.pri { background: var(--papel); }
      .gap-row { margin-bottom: 24px; }
      .gap-top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 14px;
      }
      .gap-name { font-size: 31px; color: var(--texto-2); }
      .gap-name.activo { color: var(--papel); font-weight: 600; }
      .gap-val {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 28px;
        color: var(--texto-2);
      }
      .gap-val.activo { color: var(--papel); font-weight: 500; }
      .gap-axis { position: relative; height: 26px; }
      .gap-axis::before {
        content: "";
        position: absolute;
        left: 0; right: 0; top: 12px;
        height: 2px;
        background: var(--linea);
      }
      .gap-bridge {
        position: absolute;
        top: 9px;
        height: 8px;
        background: var(--ambar);
      }
      .gap-bridge.activo { background: var(--rojo); }
      .gap-dot {
        position: absolute;
        top: 1px;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        transform: translateX(-50%);
      }
      .gap-dot.ref { background: var(--tinta); border: 3.5px solid var(--papel); }
      .gap-dot.pri { background: var(--papel); }
      .gap-dot.pri.activo { background: var(--rojo); }
    `,
  });

  /* ---- LÁMINA 4: Mayores de 65 años (súper limpia, grande y clara) ---- */
  const l4 = marco({
    ancho: 1080,
    alto: 1350,
    padding: "68px 72px 60px",
    cssFuentes,
    cejilla: "POR EDAD",
    contador: `4 · ${TOTAL}`,
    cuerpo: `
      <p class="dato-hero">${coma(edad65.extra_ue, 1)} %${edad65.bandera_extra_ue ? `<span class="bandera-hero">[${edad65.bandera_extra_ue}]</span>` : ""}</p>
      <p class="sub-hero">en personas de ${edad65.etiqueta.toLowerCase()} de fuera de la UE.</p>
      <p class="bajada" style="margin-bottom: 44px;">
        Frente a <strong>${coma(edad65.nacionales, 1)} %</strong> en nacionales de la misma edad,
        <strong>más del triple</strong> (+${coma(edad65.brecha, 1)} puntos).
      </p>
      <div class="aviso-box">
        <p class="aviso-txt">
          <strong>Aviso [${edad65.bandera_extra_ue}]:</strong> ${datos.banderas_leyenda[edad65.bandera_extra_ue] ?? "Baja fiabilidad."}
        </p>
      </div>
    `,
    fuentePie: FUENTE_CORTA,
    cssExtra: `
      .sub-hero {
        font-family: 'Archivo', sans-serif;
        font-weight: 700;
        font-size: 56px;
        line-height: 1.12;
        letter-spacing: -0.02em;
        color: var(--papel);
        margin-bottom: 30px;
        max-width: 19ch;
      }
      .aviso-box {
        background: var(--superficie);
        border-left: 5px solid var(--ambar);
        padding: 24px 28px;
      }
      .aviso-txt {
        font-size: 28px;
        line-height: 1.45;
        color: var(--texto-2);
      }
      .aviso-txt strong { color: var(--ambar); font-weight: 600; }
    `,
  });

  /* ---- LÁMINA 5: Ciudadanía vs país de nacimiento ---- */
  const l5 = marco({
    ancho: 1080,
    alto: 1350,
    padding: "68px 72px 60px",
    cssFuentes,
    cejilla: "MÉTODO",
    contador: `5 · ${TOTAL}`,
    cuerpo: `
      <p class="titular" style="margin-bottom: 32px;">
        El criterio<br /><em>mueve el dato</em><span class="punto">.</span>
      </p>
      <div class="crit-grid">
        <div class="crit-card rojo">
          <p class="crit-eti">Por ciudadanía</p>
          <p class="crit-num rojo">${coma(contrasteExtra.por_ciudadania, 1)} %</p>
        </div>
        <div class="crit-card ambar">
          <p class="crit-eti">Por nacimiento</p>
          <p class="crit-num ambar">${coma(contrasteExtra.por_nacimiento, 1)} %</p>
        </div>
      </div>
      <p class="bajada">
        <strong>${coma(Math.abs(contrasteExtra.diferencia), 1)} puntos menos</strong> en la misma encuesta.
        Quienes se nacionalizan pasan a contar como nacionales. Además,
        <strong>${conBandera.length} países</strong> traen avisos de muestra que mostramos uno por uno.
      </p>
    `,
    fuentePie: `Eurostat: ${datos.conjunto}<br />y ${datos.conjunto_nacimiento}`,
    cssExtra: `
      .crit-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 26px;
        margin-bottom: 40px;
      }
      .crit-card {
        background: var(--superficie);
        border-top: 5px solid var(--pizarra);
        padding: 32px 28px;
      }
      .crit-card.rojo { border-top-color: var(--rojo); }
      .crit-card.ambar { border-top-color: var(--ambar); }
      .crit-eti {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 24px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--texto-2);
        margin-bottom: 18px;
      }
      .crit-num {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 82px;
        font-weight: 500;
        line-height: 1;
      }
      .crit-num.rojo { color: var(--rojo); }
      .crit-num.ambar { color: var(--ambar); }
    `,
  });

  /* ---- LÁMINA 6: Cierre ---- */
  const l6 = marco({
    ancho: 1080,
    alto: 1350,
    padding: "68px 72px 60px",
    cssFuentes,
    cejilla: "CARDINAL DATOS",
    contador: `${TOTAL} · ${TOTAL}`,
    centrarVertical: true,
    cuerpo: `
      <p class="titular" style="margin-bottom: 32px;">
        Los ${totalPaises} países<br /><em>en ${totalAnios} años</em><span class="punto">.</span>
      </p>
      <p class="bajada" style="margin-bottom: 36px;">
        Explora el deslizador de ${datos.anios[0]} a ${datos.anio}, las banderas
        de cada país y los datos descargables en el enlace de la bio.
      </p>
      <p class="url-inline">cardinaldatos.org/pobreza-migrantes-ue/</p>
    `,
    fuentePie: `Construido con IA<br />cardinaldatos.org/ia/`,
    cssExtra: `
      .url-inline {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 30px;
        color: var(--papel);
      }
    `,
  });

  /* ---- HISTORIA 1 (1080×1920): Encuesta sin cifras ---- */
  const h1 = marco({
    ancho: 1080,
    alto: 1920,
    padding: "220px 82px 210px",
    cssFuentes,
    cejilla: "POBREZA UE",
    contador: null,
    cuerpo: `
      <p class="titular" style="font-size: 92px; line-height: 1.06; margin-bottom: 36px;">
        ¿Cuántos migrantes de fuera de la UE viven <em>en riesgo de pobreza</em>?
      </p>
      <p class="bajada" style="font-size: 38px; margin-bottom: 60px;">
        Encuesta oficial de Eurostat (personas adultas, último año publicado).
      </p>
      <div style="height: 440px;"></div>
    `,
    fuentePie: "Vota arriba",
  });

  /* ---- HISTORIA 2 (1080×1920): Revelación + zona para sticker de enlace ---- */
  const h2 = marco({
    ancho: 1080,
    alto: 1920,
    padding: "220px 82px 220px",
    cssFuentes,
    cejilla: "POBREZA UE",
    contador: null,
    cuerpo: `
      <p class="dato-hero" style="font-size: 196px; margin-bottom: 20px;">${coma(extraUe, 1)} %</p>
      <p class="sub-h2">de los adultos de fuera de la UE vive en riesgo de pobreza.</p>
      <p class="bajada" style="font-size: 36px; margin-bottom: 48px;">
        En <strong>${topTasa.pais}</strong> llega al <strong>${coma(topTasa.extra_ue, 1)}&nbsp;%</strong>.
        En personas de ${edad65.etiqueta.toLowerCase()}, al <strong>${coma(edad65.extra_ue, 1)}&nbsp;%&nbsp;[${edad65.bandera_extra_ue}]</strong>.
      </p>
      <div class="zona-link">
        <p class="link-cta">Abre la pieza interactiva ↓</p>
      </div>
    `,
    fuentePie: FUENTE_CORTA,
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
      .zona-link {
        height: 260px;
        display: flex;
        align-items: flex-start;
        padding-top: 24px;
      }
      .link-cta {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 28px;
        color: var(--ambar);
      }
    `,
  });

  return [
    { archivo: "pobreza-ue-1-portada.png", html: l1, ancho: 1080, alto: 1350 },
    { archivo: "pobreza-ue-2-espana.png", html: l2, ancho: 1080, alto: 1350 },
    { archivo: "pobreza-ue-3-brecha.png", html: l3, ancho: 1080, alto: 1350 },
    { archivo: "pobreza-ue-4-mayores65.png", html: l4, ancho: 1080, alto: 1350 },
    { archivo: "pobreza-ue-5-criterio.png", html: l5, ancho: 1080, alto: 1350 },
    { archivo: "pobreza-ue-6-cierre.png", html: l6, ancho: 1080, alto: 1350 },
    { archivo: "pobreza-ue-historia-1-encuesta.png", html: h1, ancho: 1080, alto: 1920 },
    { archivo: "pobreza-ue-historia-2-dato.png", html: h2, ancho: 1080, alto: 1920 },
  ];
}

async function abrirNavegador() {
  try {
    return await chromium.launch();
  } catch (err) {
    for (const channel of ["msedge", "chrome"]) {
      try {
        return await chromium.launch({ channel });
      } catch {
        // probar siguiente canal
      }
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
      viewport: { width: l.ancho, height: l.alto },
      deviceScaleFactor: 1,
    });
    await pagina.setContent(l.html, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);

    const destino = path.join(SALIDA, l.archivo);
    await pagina.screenshot({ path: destino });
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
