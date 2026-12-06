# Mapa del repositorio

Índice de todos los archivos del proyecto, con enlace directo a cada uno.
Lo genera `pipeline/mapa.py` en cada push a `main`: no se edita a mano.

## Para quien trabaje con un asistente sobre este repositorio

Un asistente no ve el repositorio por defecto. Las páginas de carpeta y de
historial de GitHub bloquean el acceso automatizado; las páginas de archivo
individual, no.

**Regla:** antes de reescribir cualquier archivo existente, hay que abrir su
enlace y leer la versión que está en `main`. Nunca partir de una copia
pegada en una conversación anterior — el repositorio cambia y esa copia
envejece sin avisar.

**Cómo comprobar que lo que leíste es la versión de ahora.** Cada archivo
lleva su tamaño exacto en bytes y los ocho primeros dígitos de su SHA-256.
GitHub declara en la cabecera de cada archivo su tamaño: si no coincide con
el que dice aquí al byte, lo que estás leyendo es una copia cacheada y no
sirve. Pídele a la persona que lo pegue.

**Y cómo comprobar que este mapa es el de ahora.** GitHub también cachea
esta página. La misma copia se publica en https://cardinaldatos.org/mapa.txt
desde otra infraestructura: si las dos huellas de repositorio no coinciden,
la buena es la del sitio.

Este archivo no lleva fecha ni número de commit. Los llevaría a costa de
cambiar en cada ejecución, y eso llenaría el historial de commits vacíos.
La huella cumple la misma función sin ese precio: depende solo del
contenido del árbol, así que dos huellas distintas son dos árboles
distintos.


**104 archivos indexados, 1894921 bytes en total.**

**Huella del repositorio: `043bf595ec92d360`**


## Raíz

- [EDITORIAL.md](https://github.com/cardinaldatos/cardinal/blob/main/EDITORIAL.md) — 12478 B · `cafcfa43`
- [LICENCIA.md](https://github.com/cardinaldatos/cardinal/blob/main/LICENCIA.md) — 3328 B · `73220b79`
- [LICENSE](https://github.com/cardinaldatos/cardinal/blob/main/LICENSE) — 1072 B · `d8dd0101`
- [README.md](https://github.com/cardinaldatos/cardinal/blob/main/README.md) — 11076 B · `eef5d8c2`
- [requirements.txt](https://github.com/cardinaldatos/cardinal/blob/main/requirements.txt) — 1225 B · `4b95fa45`

## `.github/`

- [dependabot.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/dependabot.yml) — 2423 B · `26afa93d`

## `.github/workflows/`

- [acnur.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/acnur.yml) — 2257 B · `3c1b693c`
- [auditar.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/auditar.yml) — 2321 B · `303b0ff2`
- [datos.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/datos.yml) — 711 B · `1eaf4f6d`
- [desplegar.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/desplegar.yml) — 5955 B · `a1532606`
- [explorar-acnur.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/explorar-acnur.yml) — 1508 B · `58bda68c`
- [explorar-eurostat.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/explorar-eurostat.yml) — 1206 B · `f4dea115`
- [generar-lockfiles.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/generar-lockfiles.yml) — 1810 B · `f00bc72a`
- [instagram.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/instagram.yml) — 1596 B · `2ed54c61`
- [mapa.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/mapa.yml) — 1691 B · `ffeba6e6`
- [pobreza-ue.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/pobreza-ue.yml) — 1231 B · `22da2cd1`
- [publicar-programadas.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/publicar-programadas.yml) — 5109 B · `55b9ca85`
- [remesas.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/remesas.yml) — 1408 B · `4770afe5`
- [sobrecualificacion-noruega.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/sobrecualificacion-noruega.yml) — 1308 B · `e94eba97`
- [sobrecualificacion.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/sobrecualificacion.yml) — 1466 B · `238de87a`

## `auditoria/`

- [auditar.mjs](https://github.com/cardinaldatos/cardinal/blob/main/auditoria/auditar.mjs) — 28418 B · `7cdfbfa4`

## `data/`

- [fuentes.json](https://github.com/cardinaldatos/cardinal/blob/main/data/fuentes.json) — 13322 B · `bd5ca8a2`

## `data/desplazamiento-venezolano/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/desplazamiento-venezolano/crudo.json) — 537612 B · `7a250b41`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/desplazamiento-venezolano/limpio.json) — 42841 B · `019eda3a`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/desplazamiento-venezolano/metodo.md) — 4516 B · `b2c3dd86`

## `data/pobreza-migrantes-ue/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/pobreza-migrantes-ue/crudo.json) — 73955 B · `66ba336c`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/pobreza-migrantes-ue/limpio.json) — 11904 B · `e3896057`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/pobreza-migrantes-ue/metodo.md) — 2852 B · `1a13648d`

## `data/remesas-costo-latam/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/remesas-costo-latam/crudo.json) — 28174 B · `806a19ba`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/remesas-costo-latam/limpio.json) — 2456 B · `f60035e9`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/remesas-costo-latam/metodo.md) — 2989 B · `f49da99b`

## `data/sobrecualificacion-noruega/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-noruega/crudo.json) — 57090 B · `c4e62402`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-noruega/limpio.json) — 105903 B · `c135a1b7`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-noruega/metodo.md) — 2372 B · `463703ad`

## `data/sobrecualificacion-ue/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-ue/crudo.json) — 20451 B · `a0c61d4d`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-ue/limpio.json) — 4672 B · `9dff95fb`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-ue/metodo.md) — 2383 B · `41283119`

## `instagram/`

- [.gitignore](https://github.com/cardinaldatos/cardinal/blob/main/instagram/.gitignore) — 22 B · `ec750394`
- [comun.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/comun.mjs) — 3640 B · `1528ea8c`
- [generar-carrusel.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-carrusel.mjs) — 11307 B · `c24c183a`
- [generar-dominio.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-dominio.mjs) — 4602 B · `23da1a6f`
- [generar-pobreza-ue-extra.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-pobreza-ue-extra.mjs) — 18748 B · `3540bb94`
- [generar-pobreza-ue.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-pobreza-ue.mjs) — 22735 B · `526571f6`
- [generar-presentacion.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-presentacion.mjs) — 4128 B · `fc772f04`
- [generar-sobre-cardinal.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-sobre-cardinal.mjs) — 20847 B · `57628cd5`
- [generar.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar.mjs) — 5252 B · `5bca1bac`
- [package-lock.json](https://github.com/cardinaldatos/cardinal/blob/main/instagram/package-lock.json) — 1113 B · `730433ca`
- [package.json](https://github.com/cardinaldatos/cardinal/blob/main/instagram/package.json) — 348 B · `bacd9164`

## `pipeline/`

- [acnur.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/acnur.py) — 35901 B · `51fdb185`
- [comun.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/comun.py) — 2839 B · `6163a810`
- [explorar_acnur.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_acnur.py) — 32207 B · `8ec66e71`
- [explorar_comun.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_comun.py) — 11786 B · `5231a2e7`
- [explorar_eurostat.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_eurostat.py) — 6983 B · `b1addaa8`
- [explorar_rpw.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_rpw.py) — 3701 B · `d736855d`
- [mapa.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/mapa.py) — 8623 B · `15b7827a`
- [og.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/og.py) — 7466 B · `df95f895`
- [pobreza_ue.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/pobreza_ue.py) — 16469 B · `163e8131`
- [remesas.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/remesas.py) — 12364 B · `9b5adaad`
- [sobrecualificacion.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/sobrecualificacion.py) — 10435 B · `a88918b7`
- [sobrecualificacion_noruega.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/sobrecualificacion_noruega.py) — 9548 B · `2eada834`
- [verificar.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/verificar.py) — 6281 B · `671ecae9`

## `sitio/`

- [.gitignore](https://github.com/cardinaldatos/cardinal/blob/main/sitio/.gitignore) — 51 B · `239f7736`
- [astro.config.mjs](https://github.com/cardinaldatos/cardinal/blob/main/sitio/astro.config.mjs) — 2202 B · `790b0d95`
- [package-lock.json](https://github.com/cardinaldatos/cardinal/blob/main/sitio/package-lock.json) — 160645 B · `e4b9100a`
- [package.json](https://github.com/cardinaldatos/cardinal/blob/main/sitio/package.json) — 380 B · `c330c0f8`
- [wrangler.jsonc](https://github.com/cardinaldatos/cardinal/blob/main/sitio/wrangler.jsonc) — 1602 B · `c5165c4d`

## `sitio/public/`

- [_headers](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/_headers) — 278 B · `59b01426`
- [archivo-v25-latin-600.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/archivo-v25-latin-600.woff2) — 13820 B · `d9e8c29f`
- [archivo-v25-latin-700.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/archivo-v25-latin-700.woff2) — 14508 B · `abada6cd`
- [archivo-v25-latin-regular.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/archivo-v25-latin-regular.woff2) — 14700 B · `07f91601`
- [favicon.svg](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/favicon.svg) — 623 B · `ac9412af`
- [ibm-plex-mono-v20-latin-500.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/ibm-plex-mono-v20-latin-500.woff2) — 14888 B · `01d28544`
- [ibm-plex-mono-v20-latin-regular.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/ibm-plex-mono-v20-latin-regular.woff2) — 14708 B · `08949f72`
- [ibm-plex-sans-v23-latin-500.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/ibm-plex-sans-v23-latin-500.woff2) — 24184 B · `0717336f`
- [ibm-plex-sans-v23-latin-600.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/ibm-plex-sans-v23-latin-600.woff2) — 24252 B · `8960851d`
- [ibm-plex-sans-v23-latin-regular.woff2](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/ibm-plex-sans-v23-latin-regular.woff2) — 22588 B · `3b646991`
- [og.png](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/og.png) — 76353 B · `1e4fa6ff`
- [robots.txt](https://github.com/cardinaldatos/cardinal/blob/main/sitio/public/robots.txt) — 71 B · `7b330c0a`

## `sitio/src/components/`

- [DesplazamientoVenezolano.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/DesplazamientoVenezolano.jsx) — 22800 B · `17b147f4`
- [DiezAnosDespuesNoruega.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/DiezAnosDespuesNoruega.jsx) — 23169 B · `78bb0085`
- [PobrezaMigrantesUe.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/PobrezaMigrantesUe.jsx) — 20333 B · `31757032`
- [Relacionado.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/Relacionado.astro) — 4721 B · `8b62c146`
- [RemesasCostoLatam.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/RemesasCostoLatam.jsx) — 7972 B · `34ada33d`
- [TituloNoCruza.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/TituloNoCruza.jsx) — 12866 B · `e52ca96d`

## `sitio/src/datos/`

- [correcciones.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/datos/correcciones.js) — 11199 B · `c8796f38`
- [notas.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/datos/notas.js) — 3060 B · `311a0d62`
- [piezas.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/datos/piezas.js) — 4270 B · `0d732c7b`

## `sitio/src/layouts/`

- [Base.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/layouts/Base.astro) — 23359 B · `144b59c6`

## `sitio/src/pages/`

- [404.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/404.astro) — 703 B · `447837d4`
- [correcciones.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/correcciones.astro) — 10388 B · `4fa77172`
- [desplazamiento-venezolano.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/desplazamiento-venezolano.astro) — 5805 B · `55b7fd23`
- [diez-anos-despues-noruega.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/diez-anos-despues-noruega.astro) — 4646 B · `bd11f157`
- [ia.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/ia.astro) — 12714 B · `57f645e7`
- [index.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/index.astro) — 3932 B · `855279ae`
- [licencia.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/licencia.astro) — 13619 B · `6de15312`
- [metodo.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/metodo.astro) — 18237 B · `4dd60187`
- [pobreza-migrantes-ue.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/pobreza-migrantes-ue.astro) — 4365 B · `8b55d569`
- [remesas-costo-latam.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/remesas-costo-latam.astro) — 1710 B · `813b80aa`
- [rss.xml.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/rss.xml.js) — 5155 B · `5bb4ffbe`
- [sitemap.xml.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/sitemap.xml.js) — 3407 B · `78e79cae`
- [titulo-no-cruza.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/titulo-no-cruza.astro) — 3103 B · `2bd6ef27`

## `sitio/src/pages/notas/`

- [index.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/notas/index.astro) — 4840 B · `95a54a5f`
- [misma-estadistica-dos-cifras.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/notas/misma-estadistica-dos-cifras.astro) — 8393 B · `77e4fd02`

## `sitio/src/styles/`

- [sistema.css](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/styles/sistema.css) — 13868 B · `0093224e`
