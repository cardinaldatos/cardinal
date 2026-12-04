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


**82 archivos indexados, 1465951 bytes en total.**

**Huella del repositorio: `2be0d3eaa8ed4d32`**


## Raíz

- [EDITORIAL.md](https://github.com/cardinaldatos/cardinal/blob/main/EDITORIAL.md) — 11442 B · `2648f123`
- [LICENCIA.md](https://github.com/cardinaldatos/cardinal/blob/main/LICENCIA.md) — 3326 B · `8489f8b4`
- [LICENSE](https://github.com/cardinaldatos/cardinal/blob/main/LICENSE) — 1071 B · `033671ef`
- [README.md](https://github.com/cardinaldatos/cardinal/blob/main/README.md) — 11075 B · `7df9002d`
- [requirements.txt](https://github.com/cardinaldatos/cardinal/blob/main/requirements.txt) — 1225 B · `4b95fa45`

## `.github/`

- [dependabot.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/dependabot.yml) — 2423 B · `26afa93d`

## `.github/workflows/`

- [acnur.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/acnur.yml) — 2257 B · `3c1b693c`
- [auditar.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/auditar.yml) — 2005 B · `3de599a1`
- [datos.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/datos.yml) — 711 B · `1eaf4f6d`
- [desplegar.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/desplegar.yml) — 5876 B · `c12fe974`
- [explorar-acnur.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/explorar-acnur.yml) — 1508 B · `58bda68c`
- [explorar-eurostat.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/explorar-eurostat.yml) — 1206 B · `f4dea115`
- [generar-lockfiles.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/generar-lockfiles.yml) — 1810 B · `f00bc72a`
- [instagram.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/instagram.yml) — 1254 B · `339a392f`
- [mapa.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/mapa.yml) — 1691 B · `ffeba6e6`
- [remesas.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/remesas.yml) — 1408 B · `4770afe5`
- [sobrecualificacion.yml](https://github.com/cardinaldatos/cardinal/blob/main/.github/workflows/sobrecualificacion.yml) — 1466 B · `238de87a`

## `auditoria/`

- [auditar.mjs](https://github.com/cardinaldatos/cardinal/blob/main/auditoria/auditar.mjs) — 22908 B · `5f15fbaf`

## `data/`

- [fuentes.json](https://github.com/cardinaldatos/cardinal/blob/main/data/fuentes.json) — 13417 B · `060b0a77`

## `data/desplazamiento-venezolano/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/desplazamiento-venezolano/crudo.json) — 537612 B · `7a250b41`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/desplazamiento-venezolano/limpio.json) — 42843 B · `7d82ccc6`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/desplazamiento-venezolano/metodo.md) — 4518 B · `98877142`

## `data/remesas-costo-latam/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/remesas-costo-latam/crudo.json) — 28174 B · `966aacb4`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/remesas-costo-latam/limpio.json) — 1974 B · `fd324ade`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/remesas-costo-latam/metodo.md) — 2241 B · `9284fa0b`

## `data/sobrecualificacion-ue/`

- [crudo.json](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-ue/crudo.json) — 20451 B · `a0c61d4d`
- [limpio.json](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-ue/limpio.json) — 4672 B · `9dff95fb`
- [metodo.md](https://github.com/cardinaldatos/cardinal/blob/main/data/sobrecualificacion-ue/metodo.md) — 2387 B · `231b52de`

## `instagram/`

- [comun.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/comun.mjs) — 3640 B · `1528ea8c`
- [generar-carrusel.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-carrusel.mjs) — 11307 B · `c24c183a`
- [generar-dominio.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-dominio.mjs) — 4602 B · `23da1a6f`
- [generar-presentacion.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar-presentacion.mjs) — 4128 B · `fc772f04`
- [generar.mjs](https://github.com/cardinaldatos/cardinal/blob/main/instagram/generar.mjs) — 5252 B · `5bca1bac`
- [package-lock.json](https://github.com/cardinaldatos/cardinal/blob/main/instagram/package-lock.json) — 1113 B · `730433ca`
- [package.json](https://github.com/cardinaldatos/cardinal/blob/main/instagram/package.json) — 181 B · `c3d0d48f`

## `pipeline/`

- [acnur.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/acnur.py) — 35905 B · `c8e2e883`
- [comun.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/comun.py) — 2839 B · `6163a810`
- [explorar_acnur.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_acnur.py) — 32207 B · `8ec66e71`
- [explorar_comun.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_comun.py) — 11786 B · `5231a2e7`
- [explorar_eurostat.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_eurostat.py) — 6983 B · `b1addaa8`
- [explorar_rpw.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/explorar_rpw.py) — 3701 B · `d736855d`
- [mapa.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/mapa.py) — 8623 B · `15b7827a`
- [og.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/og.py) — 7466 B · `df95f895`
- [remesas.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/remesas.py) — 12369 B · `0cb4090d`
- [sobrecualificacion.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/sobrecualificacion.py) — 10439 B · `fbce478a`
- [verificar.py](https://github.com/cardinaldatos/cardinal/blob/main/pipeline/verificar.py) — 6281 B · `671ecae9`

## `sitio/`

- [.gitignore](https://github.com/cardinaldatos/cardinal/blob/main/sitio/.gitignore) — 51 B · `239f7736`
- [astro.config.mjs](https://github.com/cardinaldatos/cardinal/blob/main/sitio/astro.config.mjs) — 2202 B · `790b0d95`
- [package-lock.json](https://github.com/cardinaldatos/cardinal/blob/main/sitio/package-lock.json) — 160645 B · `e4b9100a`
- [package.json](https://github.com/cardinaldatos/cardinal/blob/main/sitio/package.json) — 454 B · `cb061f9e`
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

## `sitio/src/components/`

- [DesplazamientoVenezolano.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/DesplazamientoVenezolano.jsx) — 22804 B · `60adcc92`
- [RemesasCostoLatam.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/RemesasCostoLatam.jsx) — 7978 B · `ae7f7338`
- [TituloNoCruza.jsx](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/components/TituloNoCruza.jsx) — 12866 B · `e52ca96d`

## `sitio/src/datos/`

- [correcciones.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/datos/correcciones.js) — 11205 B · `b931d5e4`
- [notas.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/datos/notas.js) — 3060 B · `311a0d62`
- [piezas.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/datos/piezas.js) — 3168 B · `7f2e596b`

## `sitio/src/layouts/`

- [Base.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/layouts/Base.astro) — 16948 B · `50e8b771`

## `sitio/src/pages/`

- [404.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/404.astro) — 703 B · `447837d4`
- [correcciones.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/correcciones.astro) — 10388 B · `4fa77172`
- [desplazamiento-venezolano.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/desplazamiento-venezolano.astro) — 5567 B · `392f6333`
- [ia.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/ia.astro) — 12713 B · `8abec102`
- [index.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/index.astro) — 3932 B · `855279ae`
- [licencia.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/licencia.astro) — 13625 B · `35437be9`
- [metodo.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/metodo.astro) — 18173 B · `512b0eb0`
- [remesas-costo-latam.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/remesas-costo-latam.astro) — 1504 B · `ac1b74da`
- [rss.xml.js](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/rss.xml.js) — 5155 B · `5bb4ffbe`
- [titulo-no-cruza.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/titulo-no-cruza.astro) — 2884 B · `cb97e016`

## `sitio/src/pages/notas/`

- [index.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/notas/index.astro) — 4283 B · `3a57b638`
- [misma-estadistica-dos-cifras.astro](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/pages/notas/misma-estadistica-dos-cifras.astro) — 7498 B · `c2373ee4`

## `sitio/src/styles/`

- [sistema.css](https://github.com/cardinaldatos/cardinal/blob/main/sitio/src/styles/sistema.css) — 13868 B · `0093224e`
