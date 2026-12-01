# Requisitos — 005 Seguridad

Carril: completo · Aprobado por el Director: 2026-11-30 (pedido directo) · Auditoría: `docs/seguridad/auditoria-2026-11.md` · ADR-006

## Criterios de aceptación

- **R1.1** Dado cualquier respuesta del sitio, entonces incluye CSP, HSTS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy y COOP, y no incluye `X-Powered-By`.
- **R1.2** Dado `/.well-known/security.txt`, entonces existe, tiene `Contact` y `Expires` vigente.
- **R1.3** Dado un push o PR, entonces CI ejecuta `npm audit` (alto o crítico falla), lint, tipos, pruebas y build; CodeQL analiza el código; Dependabot propone actualizaciones.
- **R1.4** Dado el navegador con la CSP activa, cuando se recorren las páginas en ambos idiomas, entonces no hay errores de consola.
