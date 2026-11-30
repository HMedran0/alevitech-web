# Handoff Implementador → Arquitecto — 2026-11-30-02

## 1. Contexto

Spec 002 — Blog de Innovación (H-014), carril estándar. Rama `feat/002-blog-innovacion`. El Director pidió avanzar con el blog mientras no tiene acceso a su equipo.

## 2. Pedido o resultado

**Entregado:**

- Artículos en Markdown (`content/blog/*.md`) con encabezado validado; plantilla `_plantilla.md` para escribir nuevos (estado `borrador` no se publica).
- `/innovacion/blog` (listado) y `/innovacion/blog/<slug>` (artículo con migas, autor, fecha, tiempo de lectura calculado, portada, estilos de lectura, relacionados y CTA).
- SEO: metadatos por artículo, Open Graph `article` con fecha, JSON-LD `BlogPosting`, sitemap con el blog.
- La sección "A la vanguardia tech" de Innovación ahora enlaza a los artículos reales.
- Tres artículos escritos: agentes de IA, tableros en tiempo real para pymes y video 3D programático.
- De paso (carril rápido): corregido el título duplicado "| ALEVITECH | ALEVITECH" en todas las páginas internas, que venía de H0.

## 3. Evidencia

- `npm test` → 6 archivos, 30 pruebas en verde (antes 10). Pruebas escritas primero y vistas en rojo (commits d2b79d9 y la tanda roja de seguridad/borradores).
- `npm run lint`, `npm run typecheck` (ahora con `next typegen`) y `npm run build` en verde; los 3 artículos se generan como SSG.
- Playwright: sin desborde en 360/390/1440/1920 px en `/innovacion`, `/innovacion/blog` y un artículo con tabla; ≈72 caracteres por línea a 1440 px; slug inexistente → 404; `og:type=article`, `article:published_time` y JSON-LD presentes.
- Capturas: `docs/diseno/capturas/{blog,articulo,innovacion}-{390,1440}.png`.
- Revisor (subagente, contexto limpio): primera ronda **devuelto** (falta de capturas, prueba de borrador vacía, afirmaciones no confirmadas en artículos, Markdown sin sanear); segunda ronda **aprobado** tras 4 commits de corrección. Menores pasados a BACKLOG (H-021, H-022, H-023).
- `tests/protegidas/` sin cambios.

## 4. Decisiones abiertas

- Fecha de publicación de los 3 artículos (quedó 2026-11-30) y autor visible ("Equipo ALEVITECH" o nombre propio).
- Revisar el tono y contenido de los artículos: se evitaron cifras y afirmaciones sobre prácticas internas no confirmadas.
- Desviación del ajuste local "diseño visual primero": el blog no se diseñó antes en el canvas; reutiliza el sistema visual aprobado. Si el Director lo quiere en el canvas, se agrega.
- La invariante protegida usa `ARTICULOS` de `src/content/innovacion.ts`, que ahora se deriva del blog (H-022).

## 5. Siguiente paso

Director: revisar y fusionar el PR `feat/002-blog-innovacion` → `main`. Arquitecto: validar el modelo de contenido del blog para cuando crezca (H-023).
