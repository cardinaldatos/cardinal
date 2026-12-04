import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Salida totalmente estática. Las islas de React se renderizan a HTML en la
// compilación y se hidratan en el navegador: no hay servidor, así que no
// hace falta adaptador de Cloudflare.
//
// `site` es el dominio propio, no el subdominio .workers.dev. El Worker
// se llama "cardinal" y el dominio se asigna como Custom Domain; esto solo
// fija la forma canónica que usan las URLs absolutas del sitio.
//
// CSP gestionada por Astro 7 (`security.csp`): calcula automáticamente los
// hashes SHA-256 de los dos <script> en línea que Astro genera para hidratar
// las islas de React (`astro-island`), y los emite en una etiqueta <meta> por
// página. Así no hace falta recapturar hashes a mano cuando Astro se
// actualiza ni habilitar `'unsafe-inline'` en `script-src`.
//
// La única directiva que los navegadores ignoran en <meta> es
// `frame-ancestors`: esa vive en `sitio/public/_headers` como cabecera HTTP.
//
//   - inlineStylesheets: "never"  -> los estilos salen siempre a archivo .css,
//     lo que permite restringir `style-src-elem` a `'self'` y dejar
//     `'unsafe-inline'` solo para atributos `style="..."` de React.
//   - build.assetsInlineLimit: 0  -> nada se incrusta en base64 por ser pequeño.
export default defineConfig({
  site: "https://cardinaldatos.org",
  output: "static",
  trailingSlash: "always",
  integrations: [react()],
  markdown: {
    syntaxHighlight: false,
  },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "font-src 'self'",
        "img-src 'self' data:",
        "connect-src 'self' https://cloudflareinsights.com",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
      ],
      scriptDirective: {
        resources: ["'self'", "https://static.cloudflareinsights.com"],
      },
      styleDirective: {
        resources: [
          { resource: "'self'", kind: "element" },
          { resource: "'unsafe-inline'", kind: "attribute" },
        ],
      },
    },
  },
  build: {
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
