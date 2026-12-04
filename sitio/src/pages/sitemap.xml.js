/* ==========================================================================
   Cardinal Datos — sitemap.xml estático

   Se genera una sola vez durante `astro build`, sin librerías externas, igual
   que rss.xml.js. Lee directamente PIEZAS y NOTAS para que no exista una
   segunda lista que pueda desincronizarse.

   Para las piezas, <lastmod> toma la fecha más reciente entre `publicado` y
   la fecha de extracción declarada en `data/<metodo>/metodo.md`: así, cuando
   un pipeline refresca los datos, Google ve el cambio en la siguiente
   compilación sin que nadie edite una fecha a mano.
   ========================================================================== */

import { readFile } from "node:fs/promises";
import path from "node:path";
import { piezasPorFecha } from "../datos/piezas.js";
import { notasPorFecha } from "../datos/notas.js";
import { correccionesPorFecha } from "../datos/correcciones.js";

const CARPETA_DATOS = path.join(process.cwd(), "..", "data");

function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function fechaExtraccion(metodo) {
  if (!metodo) return null;
  try {
    const md = await readFile(path.join(CARPETA_DATOS, metodo, "metodo.md"), "utf-8");
    const m = md.match(/\*\*Fecha de extracción:\*\*\s*(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

function mayorFecha(...fechas) {
  const validas = fechas.filter((f) => typeof f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f));
  if (!validas.length) return null;
  return validas.sort().at(-1);
}

export async function GET(context) {
  const SITIO = String(context.site).replace(/\/$/, "");

  const piezas = piezasPorFecha();
  const notas = notasPorFecha();
  const correcciones = correccionesPorFecha();

  const entradasPiezas = await Promise.all(
    piezas.map(async (p) => ({
      ruta: `/${p.slug}/`,
      lastmod: mayorFecha(p.publicado, await fechaExtraccion(p.metodo)),
    }))
  );

  const entradasNotas = notas.map((n) => ({
    ruta: `/notas/${n.slug}/`,
    lastmod: n.publicado,
  }));

  const ultimaActividad = mayorFecha(
    ...entradasPiezas.map((e) => e.lastmod),
    ...entradasNotas.map((e) => e.lastmod)
  );
  const ultimaNota = mayorFecha(...entradasNotas.map((e) => e.lastmod));
  const ultimaCorreccion = mayorFecha(...correcciones.map((c) => c.fecha));

  const urls = [
    { ruta: "/", lastmod: ultimaActividad },
    ...entradasPiezas,
    { ruta: "/notas/", lastmod: ultimaNota },
    ...entradasNotas,
    { ruta: "/metodo/", lastmod: ultimaActividad },
    { ruta: "/correcciones/", lastmod: ultimaCorreccion },
    { ruta: "/licencia/", lastmod: null },
    { ruta: "/ia/", lastmod: null },
  ];

  const cuerpo = urls
    .map((u) => {
      const loc = `${SITIO}${u.ruta}`;
      return [
        "  <url>",
        `    <loc>${escapar(loc)}</loc>`,
        u.lastmod ? `    <lastmod>${escapar(u.lastmod)}</lastmod>` : null,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${cuerpo}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
