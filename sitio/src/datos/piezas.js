/* ==========================================================================
   Cardinal Datos — catálogo de piezas publicadas

   Este archivo es el único origen de verdad sobre QUÉ piezas existen.
   Lo leen tres sitios distintos:

     - src/pages/index.astro   -> la lista de la portada
     - src/pages/rss.xml.js    -> el feed RSS
     - src/pages/metodo.astro  -> la página de método público

   PARA AÑADIR UNA PIEZA: añade un objeto aquí. La portada, el feed y la
   página de método la recogen solas. No hay que tocar nada más.

   CAMPOS
   slug        carpeta de la URL: /<slug>/. Tiene que existir un
               src/pages/<slug>.astro con ese nombre.
   titulo      el titular de la pieza.
   resumen     una o dos frases. Se ve en la portada y en el feed.
   fuente      organismo. Se muestra como cejilla.
   anio        año de los DATOS, no de la publicación.
   publicado   fecha en que salió la pieza, AAAA-MM-DD. Solo la usa el
               RSS, para ordenar y para el campo pubDate. Si te la
               inventas, los lectores de feeds mostrarán fechas falsas:
               ponla real y no la cambies después.
   metodo      nombre de la carpeta dentro de data/ que contiene su
               metodo.md, o null si la pieza todavía no tiene método
               reproducible. null no es un error: se declara como tal en
               la página de método.
   script      ruta relativa del script en pipeline/ que produce los datos,
               o null si aún no existe. La usa /metodo/ para enlazar al
               código junto a limpio.json y crudo.json.
   ========================================================================== */

export const PIEZAS = [
  {
    slug: "diez-anos-despues-noruega",
    titulo: "Diez años después, el título sigue sin cruzar",
    resumen:
      "En Noruega, más de la mitad de los universitarios inmigrantes de América Latina, África, Asia y Europa no UE con pocos años en el país trabaja fuera de su profesión. Diez años después la tasa baja, pero sigue multiplicando la local. Quienes logran entrar a puestos profesionales ganan casi lo mismo que los noruegos.",
    fuente: "SSB",
    anio: "2025",
    publicado: "2026-12-16",
    metodo: "sobrecualificacion-noruega",
    script: "pipeline/sobrecualificacion_noruega.py",
  },
  {
    slug: "pobreza-migrantes-ue",
    titulo: "Vivir al borde",
    resumen:
      "Casi la mitad de las personas adultas de fuera de la UE vive en riesgo de pobreza o exclusión social, más del doble que los nacionales. Con las banderas de fiabilidad de cada país y el contraste frente al criterio de país de nacimiento.",
    fuente: "Eurostat",
    anio: "2025",
    publicado: "2026-12-04",
    metodo: "pobreza-migrantes-ue",
    script: "pipeline/pobreza_ue.py",
  },
  {
    slug: "remesas-costo-latam",
    titulo: "Cuánto se queda en el camino",
    resumen:
      "Lo que cuesta enviar 200 dólares a diez países de América Latina, y los tres que no aparecen en la estadística.",
    fuente: "Banco Mundial",
    anio: "2023",
    publicado: "2026-08-07",
    metodo: "remesas-costo-latam",
    script: "pipeline/remesas.py",
  },
  {
    slug: "desplazamiento-venezolano",
    titulo: "Cuando cambia la etiqueta, cambia el pasado",
    resumen:
      "ACNUR ha contado a las personas venezolanas desplazadas bajo tres nombres desde 2018, y con cada cambio rehízo la serie de los años anteriores. La mayoría no figura como refugiada, pero sigue dentro del recuento.",
    fuente: "ACNUR",
    anio: "2025",
    publicado: "2026-09-17",
    metodo: "desplazamiento-venezolano",
    script: "pipeline/acnur.py",
  },
  {
    slug: "titulo-no-cruza",
    titulo: "El título no cruza",
    resumen:
      "Cuatro de cada diez migrantes de fuera de la UE con título universitario trabajan por debajo de su formación. Y siete países de la UE no publican la cifra.",
    fuente: "Eurostat",
    anio: "2024",
    publicado: "2026-07-28",
    metodo: "sobrecualificacion-ue",
    script: "pipeline/sobrecualificacion.py",
  },
];

/** Las piezas ordenadas de más reciente a más antigua. */
export function piezasPorFecha() {
  return [...PIEZAS].sort((a, b) => b.publicado.localeCompare(a.publicado));
}
