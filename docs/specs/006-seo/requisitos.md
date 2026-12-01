# Requisitos — 006 SEO e indexación

Carril: estándar · Aprobado por el Director: 2026-11-30 (pedido directo) · Guía: `docs/seo/guia-indexacion.md`

## Criterios de aceptación

- **R1.1** Cada página tiene título único, descripción, canonical absoluto y `hreflang` es/en/x-default.
- **R1.2** El sitemap lista todas las páginas y artículos en ambos idiomas con alternos.
- **R1.3** El inicio publica JSON-LD `Organization` + `WebSite`; los artículos, `BlogPosting`.
- **R1.4** Solo producción es indexable (`NEXT_PUBLIC_INDEXABLE=true`); vistas previas con `noindex`.
- **R1.5** La verificación de Google Search Console se configura por variable de entorno, sin editar código.
