# Handoff Arquitecto → Implementador — 2026-11-30-01

## 1. Contexto

Inicio del proyecto `alevitech-web` (spec 001, hito H0). El diseño se hizo y aprobó en el canvas de Claude: https://claude.ai/artifact/971AUGKFCdtEhtSSbRRxj1 (5 pantallas, móvil, tablet, horizontal, loader y marca). En esta sesión, Claude tuvo terminal y actuó también como Implementador para dejar la base funcionando.

## 2. Pedido o resultado

**Entregado:**

- Estructura LCD completa (CLAUDE.md, docs, agentes `implementador` y `revisor`, permisos que protegen `tests/protegidas/`, CI).
- Next.js 16 + Tailwind 4 con las 5 pantallas, responsive (móvil, tablet, horizontal, pantallas grandes), menú móvil accesible, loader de marca para conexiones lentas, SEO base (metadatos, Open Graph, sitemap, robots, manifest, íconos).
- Logo, ilustraciones y loader en HD en `assets/marca/` y versiones web en `public/images/`.
- ADR-001 a ADR-004 y spec 001 con tareas marcadas.

**Pedido al Implementador (próxima sesión en Claude Code):**

1. Leer CLAUDE.md, STATUS y este handoff; correr `npm install` y `npm run check` para confirmar la línea base en el equipo del Director (Node 24).
2. Esperar la priorización del Director entre H-010/H-019 (datos reales y política de datos, carril rápido) y H-012/H-013 (envío del formulario y despliegue).
3. Para la historia elegida: spec en `docs/specs/002-…`, aprobación del Director, pruebas primero, revisión con el subagente `revisor`.

## 3. Evidencia

- `npm run lint` → sin errores · `npm run typecheck` → sin errores
- `npm test` → 4 archivos, 10 pruebas en verde
- `npm run build` → 13 rutas estáticas generadas (/, /servicios, /portafolio, /innovacion, /contacto, 404, íconos, manifest, sitemap, robots, OG)
- Playwright a 390 y 1440 px: ancho del documento igual al de la pantalla en las 5 rutas (sin desborde), sin errores de consola; menú móvil abre; formulario vacío marca 4 campos inválidos; filtro "Motion 3D" deja 1 proyecto.
- Loader: con imágenes retrasadas 1,5 s aparece a los 350 ms y se oculta al terminar la carga.
- Capturas en `docs/diseno/capturas/`.

## 4. Decisiones abiertas

- Datos reales de contacto y redes (H-010).
- Proyectos reales del portafolio y autorización de clientes (H-011).
- Proveedor de correo para el formulario y el boletín (H-012, H-015): propuesta Resend.
- Dominio definitivo (H-013).

## 5. Siguiente paso

Director: revisar el sitio en local y aprobar el cierre de H0; priorizar la siguiente historia. Implementador: confirmar línea base y tomar la historia priorizada.
