# ADR-009: Demos como proyectos Astro independientes con código compartido

- Fecha: 2026-12-01
- Estado: aceptada (Implementador; pendiente de revisión del Arquitecto)

## Contexto

El Director quiere un ecosistema de demos interactivas en `demo-<nombre>.alevitech.com`, con un banner de
conversión común y despliegue gratuito.

## Decisión

- Cada demo es un proyecto Astro estático en `demos/<nombre>/` con su `package.json`, pruebas,
  `public/_headers` (CSP estricta) y `wrangler.jsonc`, publicado como un Worker de Cloudflare propio
  (Workers Builds con _root directory_ en su carpeta) y su subdominio.
- El código común vive en `demos/compartido/` (web component `<alevitech-demo-banner>` y su lógica) y se
  importa por ruta relativa; Vite lo empaqueta en cada demo. Sus pruebas corren en la raíz.
- CI prueba todas las demos con una matriz (`astro check`, pruebas, build, `npm audit`).

## Alternativas consideradas

- Un solo sitio con rutas `/demos/<nombre>`: un solo despliegue, pero mezcla dependencias y la CSP de las
  demos con la del sitio, y la URL vende menos.
- Paquete npm interno para el banner: más ceremonia para un archivo.

## Consecuencias

Cada demo nueva cuesta un Worker y un dominio personalizado (cuotas gratuitas amplias). Cambiar el banner
actualiza todas las demos en su siguiente build. El número de WhatsApp está duplicado en
`demos/compartido/banner-logica.ts` (las demos no importan la configuración del sitio).
