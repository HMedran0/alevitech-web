# Handoff — Implementador → Arquitecto · Lanzamiento (specs 003–008)

## Contexto

Rama `feat/003-lanzamiento`. Pedido del Director del 2026-11-30: servicios ampliados, dominio y correo,
seguridad, SEO, inglés y demo de catálogo. Marca v2 aprobada por el Director el 2026-11-30.

## Resultado

- Specs 003–008 implementadas; ADR-005 (inglés), ADR-006 (CSP), ADR-007 (marca v2), ADR-008 (Cloudflare).
- Hosting: el plan Hobby de Vercel no permite uso comercial → Director eligió Cloudflare (2026-12-01).
- Cloudflare: Email Routing `contacto@alevitech.com` → Gmail del Director, registros MX/SPF/DKIM, DMARC `p=quarantine`.

## Evidencia

- `npm run check`: lint, tipos, 52 pruebas y build en verde; demo: 8 pruebas y build de 109 KB.
- `wrangler dev`: rutas, 404, `_headers` y flujo completo de la demo con CSP estricta, sin errores de consola.
- Revisión (subagente revisor): 2 bloqueantes corregidos — script del preloader con regex rota (ahora
  probado con `new Function`) y rangos de presupuesto inventados (vuelven a `[Rango N]`). Importantes
  atendidos: caché de `/_img` sin `immutable`, mapa con marcador retirado, DoD (STATUS, métricas, BACKLOG).

## Decisiones abiertas

- Rangos de presupuesto (H-028); política de datos (H-019); HSTS `preload` (enviar a hstspreload.org solo
  cuando el Director lo confirme); plazo de respuesta en `security.txt` (se retiró hasta definirlo).
- Desviaciones: el canvas de diseño no se actualizó con las 8 líneas; commit db89342 agrupa 4 specs.

## Siguiente paso

Fusionar en `main` (aprobado por el Director) → Cloudflare Workers Builds publica sitio y demo → dominios
propios → QR de la demo.
