// Genera las 5 miniseries institucionales sobre Cardinal Datos que completan
// el bloque introductorio de @cardinaldatos (sin repetir Presentación, El
// problema ni Cada cifra se puede rastrear, ya publicados en el perfil):
//
//   1. Los huecos             — cardinal-huecos-{1,2,3}.png
//   2. Ficha de método        — cardinal-metodo-{1,2,3}.png
//   3. Uso de IA              — cardinal-ia-{1,2,3}.png
//   4. Registro de correcciones — cardinal-correcciones-{1,2,3}.png
//   5. Quién firma            — cardinal-quien-firma-{1,2,3}.png
//
// Sigue el Manual de marca v2 (fondo oscuro #14181C, titular unificado de
// 92 px en Archivo 700, cuerpo legible en móvil de 32–36 px en IBM Plex Sans,
// fuentes .woff2 autoalojadas desde sitio/public/, pie firma limpio sin línea
// divisoria). Ninguna cifra escrita a mano.

import { chromium } from "playwright";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";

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

function marco({
  cssFuentes,
  cejilla,
  paso,
  total,
  cuerpo,
  pieDerecha,
  anclarAbajo = false,
}) {
  const contador = `${paso} · ${total}`;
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
    padding: 68px 72px 60px 72px;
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
    padding-bottom: ${anclarAbajo ? "56px" : "20px"};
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

  .tarjetas {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin-top: 8px;
  }

  .tarjeta {
    background: var(--superficie);
    border-left: 6px solid var(--pizarra);
    padding: 30px 34px;
  }

  .tarjeta.rojo { border-left-color: var(--rojo); }
  .tarjeta.ambar { border-left-color: var(--ambar); }
  .tarjeta.verde { border-left-color: var(--verde); }

  .tarjeta-etiqueta {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-weight: 500;
    font-size: 25px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    margin-bottom: 14px;
  }

  .tarjeta.rojo .tarjeta-etiqueta { color: var(--rojo); }
  .tarjeta.ambar .tarjeta-etiqueta { color: var(--ambar); }
  .tarjeta.verde .tarjeta-etiqueta { color: var(--papel); }

  .tarjeta-texto {
    font-size: 32px;
    line-height: 1.42;
    color: var(--texto-2);
  }

  .tarjeta-texto strong {
    color: var(--papel);
    font-weight: 600;
  }

  .lista {
    display: flex;
    flex-direction: column;
    margin-top: 4px;
  }

  .item {
    padding: 26px 0;
    border-top: 1px solid var(--linea);
  }

  .item:first-child {
    border-top: none;
    padding-top: 8px;
  }

  .item-tag {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-weight: 500;
    font-size: 24px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--pizarra);
    margin-bottom: 10px;
  }

  .item-tag.papel { color: var(--papel); }
  .item-tag.ambar { color: var(--ambar); }
  .item-tag.rojo { color: var(--rojo); }

  .item-titulo {
    font-family: 'Archivo', sans-serif;
    font-weight: 700;
    font-size: 38px;
    line-height: 1.18;
    color: var(--papel);
    margin-bottom: 10px;
  }

  .item-texto {
    font-size: 32px;
    line-height: 1.42;
    color: var(--texto-2);
  }

  .item-texto strong {
    color: var(--papel);
    font-weight: 600;
  }

  .url-cierre {
    margin-top: 40px;
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-weight: 500;
    font-size: 30px;
    color: var(--papel);
    letter-spacing: 0.01em;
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

  .pie-derecha {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 25px;
    line-height: 1.35;
    color: var(--pizarra);
    text-align: right;
  }
</style>
</head>
<body>
  <header class="encabezado">
    <div class="cejilla">${cejilla}</div>
    <div class="contador">${contador}</div>
  </header>

  <main class="contenido">
    ${cuerpo}
  </main>

  <footer class="pie-firma">
    <div class="pie-marca">
      ${ISOTIPO_PIE}
      <span class="pie-dominio">CARDINALDATOS.ORG</span>
    </div>
    <div class="pie-derecha">${pieDerecha}</div>
  </footer>
</body>
</html>`;
}

function construirLaminas(cssFuentes) {
  const series = [
    // ── SERIE 1: LOS HUECOS ─────────────────────────────────────────────
    {
      prefijo: "cardinal-huecos",
      laminas: [
        {
          cejilla: "LOS HUECOS",
          anclarAbajo: true,
          pieDerecha: "Método editorial",
          cuerpo: `
            <h1 class="titular">Sin dato<br><em>no vale cero</em><span class="punto">.</span></h1>
            <p class="bajada">
              Cuando un organismo no publica un país, dibujar un cero miente:
              dice <strong>«aquí no pasa nada»</strong>, cuando en realidad nadie midió.
            </p>
          `,
        },
        {
          cejilla: "LA DIFERENCIA",
          anclarAbajo: false,
          pieDerecha: "cardinaldatos.org/metodo/",
          cuerpo: `
            <h1 class="titular">El hueco es<br><em>el hallazgo</em><span class="punto">.</span></h1>
            <div class="tarjetas">
              <div class="tarjeta rojo">
                <div class="tarjeta-etiqueta">No se mide</div>
                <div class="tarjeta-texto">
                  El organismo no incluye al país en la serie, como ocurre con
                  <strong>Venezuela</strong> en varios registros multilaterales.
                </div>
              </div>
              <div class="tarjeta ambar">
                <div class="tarjeta-etiqueta">Se midió sin dato</div>
                <div class="tarjeta-texto">
                  El país figura en la encuesta, pero la muestra resultó pequeña o
                  el valor quedó nulo.
                </div>
              </div>
            </div>
          `,
        },
        {
          cejilla: "EN CARDINAL",
          anclarAbajo: true,
          pieDerecha: "Construido con IA<br>cardinaldatos.org/ia/",
          cuerpo: `
            <h1 class="titular">Se declara,<br><em>no se rellena</em><span class="punto">.</span></h1>
            <p class="bajada">
              No estimamos lo que falta ni escondemos los avisos de muestra.
              Cada pieza explica qué quedó fuera y por qué.
            </p>
            <div class="url-cierre">cardinaldatos.org/metodo/</div>
          `,
        },
      ],
    },

    // ── SERIE 2: FICHA DE MÉTODO ────────────────────────────────────────
    {
      prefijo: "cardinal-metodo",
      laminas: [
        {
          cejilla: "FICHA DE MÉTODO",
          anclarAbajo: true,
          pieDerecha: "Datos abiertos",
          cuerpo: `
            <h1 class="titular">No confíes en<br><em>quien publica</em><span class="punto">.</span></h1>
            <p class="bajada">
              Confía en la cifra que puedes comprobar. Cada pieza trae su
              <strong>ficha de método</strong> a la vista, no escondida en un anexo.
            </p>
          `,
        },
        {
          cejilla: "QUÉ INCLUYE",
          anclarAbajo: false,
          pieDerecha: "cardinaldatos.org/metodo/",
          cuerpo: `
            <h1 class="titular">Qué dice<br><em>cada ficha</em><span class="punto">.</span></h1>
            <div class="lista">
              <div class="item">
                <div class="item-titulo">La fuente y la consulta</div>
                <div class="item-texto">Qué organismo publicó el dato y qué tabla exacta se descargó.</div>
              </div>
              <div class="item">
                <div class="item-titulo">La fecha y el código</div>
                <div class="item-texto">Qué día se bajó el archivo y el script público que lo reproduce.</div>
              </div>
              <div class="item">
                <div class="item-titulo">Los límites reales</div>
                <div class="item-texto">Qué países faltan, qué cambió de criterio y qué no mide la serie.</div>
              </div>
            </div>
          `,
        },
        {
          cejilla: "VERIFICABLE",
          anclarAbajo: true,
          pieDerecha: "Construido con IA<br>cardinaldatos.org/ia/",
          cuerpo: `
            <h1 class="titular">La escribe<br><em>el código</em><span class="punto">.</span></h1>
            <p class="bajada">
              El programa que descarga los datos genera la ficha al mismo tiempo.
              Así el texto y el archivo no pueden contradecirse.
            </p>
            <div class="url-cierre">cardinaldatos.org/metodo/</div>
          `,
        },
      ],
    },

    // ── SERIE 3: USO DE IA ──────────────────────────────────────────────
    {
      prefijo: "cardinal-ia",
      laminas: [
        {
          cejilla: "USO DE IA",
          anclarAbajo: true,
          pieDerecha: "Transparencia",
          cuerpo: `
            <h1 class="titular">Aquí se usa IA.<br><em>Y aquí no</em><span class="punto">.</span></h1>
            <p class="bajada">
              Este proyecto se construye con asistencia de inteligencia artificial,
              y lo dice antes de que alguien lo pregunte. <strong>No como excusa: como método.</strong>
            </p>
          `,
        },
        {
          cejilla: "EL LÍMITE",
          anclarAbajo: false,
          pieDerecha: "cardinaldatos.org/ia/",
          cuerpo: `
            <h1 class="titular">Tareas claras,<br><em>límites duros</em><span class="punto">.</span></h1>
            <div class="tarjetas">
              <div class="tarjeta verde">
                <div class="tarjeta-etiqueta">Lo que sí hace</div>
                <div class="tarjeta-texto">
                  Escribir y revisar código, explorar APIs en otros idiomas, auditar
                  coherencia y editar textos que siempre pasan por <strong>lectura humana</strong>.
                </div>
              </div>
              <div class="tarjeta rojo">
                <div class="tarjeta-etiqueta">Lo que no toca</div>
                <div class="tarjeta-texto">
                  <strong>Ningún número sale de un modelo.</strong> No rellena huecos,
                  no inventa fuentes ni genera imágenes de personas.
                </div>
              </div>
            </div>
          `,
        },
        {
          cejilla: "COMPROBABLE",
          anclarAbajo: true,
          pieDerecha: "Código y datos abiertos",
          cuerpo: `
            <h1 class="titular">Dibujar datos,<br><em>no personas</em><span class="punto">.</span></h1>
            <p class="bajada">
              Un auditor automático revisa cada cambio para que ninguna cifra se
              escriba a mano. El código, los datos y los límites son públicos.
            </p>
            <div class="url-cierre">cardinaldatos.org/ia/</div>
          `,
        },
      ],
    },

    // ── SERIE 4: REGISTRO DE CORRECCIONES ───────────────────────────────
    {
      prefijo: "cardinal-correcciones",
      laminas: [
        {
          cejilla: "CORRECCIONES",
          anclarAbajo: true,
          pieDerecha: "Rendición de cuentas",
          cuerpo: `
            <h1 class="titular">Si fallamos,<br><em>queda escrito</em><span class="punto">.</span></h1>
            <p class="bajada">
              La confianza no consiste en no equivocarse nunca, sino en tener un
              mecanismo público para corregir <strong>sin borrar el rastro</strong>.
            </p>
          `,
        },
        {
          cejilla: "CÓMO FUNCIONA",
          anclarAbajo: false,
          pieDerecha: "cardinaldatos.org/correcciones/",
          cuerpo: `
            <h1 class="titular">El registro<br><em>solo crece</em><span class="punto">.</span></h1>
            <div class="lista">
              <div class="item">
                <div class="item-tag">Qué decía</div>
                <div class="item-texto">Se guarda exactamente el texto o el dato anterior antes del ajuste.</div>
              </div>
              <div class="item">
                <div class="item-tag papel">Qué dice ahora</div>
                <div class="item-texto">Se publica el cambio aplicado con fecha visible en la página.</div>
              </div>
              <div class="item">
                <div class="item-tag ambar">Por qué cambió</div>
                <div class="item-texto">Se explica el motivo. Nada se suaviza ni se borra para verse limpio.</div>
              </div>
            </div>
          `,
        },
        {
          cejilla: "AVÍSANOS",
          anclarAbajo: true,
          pieDerecha: "cardinaldatos.org/correcciones/",
          cuerpo: `
            <h1 class="titular">¿Viste algo<br><em>que no cuadra</em><span class="punto">?</span></h1>
            <p class="bajada">
              Escríbenos con la página y el dato. Si se confirma el error, se
              corrige en el sitio y queda anotado en el registro público.
            </p>
            <div class="url-cierre">correcciones@cardinaldatos.org</div>
          `,
        },
      ],
    },

    // ── SERIE 5: QUIÉN FIRMA ────────────────────────────────────────────
    {
      prefijo: "cardinal-quien-firma",
      laminas: [
        {
          cejilla: "QUIÉN FIRMA",
          anclarAbajo: true,
          pieDerecha: "Proyecto independiente",
          cuerpo: `
            <h1 class="titular">Una persona,<br><em>sin redacción</em><span class="punto">.</span></h1>
            <p class="bajada">
              Detrás de Cardinal Datos no hay un colectivo ni un medio grande.
              Es un proyecto independiente, con <strong>código y datos abiertos</strong>.
            </p>
          `,
        },
        {
          cejilla: "RESPONSABILIDAD",
          anclarAbajo: false,
          pieDerecha: "cardinaldatos.org/licencia/",
          cuerpo: `
            <h1 class="titular">Mismo criterio<br><em>en cada paso</em><span class="punto">.</span></h1>
            <div class="lista">
              <div class="item">
                <div class="item-texto">
                  <strong>Quien arma el código</strong> verifica las fuentes y lee cada
                  texto completo antes de publicar.
                </div>
              </div>
              <div class="item">
                <div class="item-texto">
                  <strong>Firma con nombre propio</strong> en la web, en la licencia y en
                  cada respuesta a correcciones.
                </div>
              </div>
              <div class="item">
                <div class="item-texto">
                  <strong>Sin muro ni pago.</strong> Todo se publica bajo licencia abierta
                  para que cualquiera pueda citarlo.
                </div>
              </div>
            </div>
          `,
        },
        {
          cejilla: "LA PRUEBA",
          anclarAbajo: true,
          pieDerecha: "Construido con IA<br>cardinaldatos.org/ia/",
          cuerpo: `
            <h1 class="titular">No depende<br><em>de quién firma</em><span class="punto">.</span></h1>
            <p class="bajada">
              Ninguna cifra se sostiene en una biografía, sino en que cualquiera
              puede correr el script y obtener el mismo resultado.
            </p>
            <div class="url-cierre">cardinaldatos.org</div>
          `,
        },
      ],
    },
  ];

  const salida = [];
  for (const serie of series) {
    const total = serie.laminas.length;
    serie.laminas.forEach((lamina, idx) => {
      const paso = idx + 1;
      salida.push({
        archivo: `${serie.prefijo}-${paso}.png`,
        html: marco({
          cssFuentes,
          cejilla: lamina.cejilla,
          paso,
          total,
          cuerpo: lamina.cuerpo,
          pieDerecha: lamina.pieDerecha,
          anclarAbajo: lamina.anclarAbajo,
        }),
      });
    });
  }
  return salida;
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
  const cssFuentes = await cargarCssFuentes();
  const laminas = construirLaminas(cssFuentes);

  const navegador = await abrirNavegador();
  for (const l of laminas) {
    const pagina = await navegador.newPage({
      viewport: { width: ANCHO, height: ALTO },
      deviceScaleFactor: 1,
    });
    await pagina.setContent(l.html, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);

    const destino = path.join(SALIDA, l.archivo);
    await pagina.screenshot({ path: destino });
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
