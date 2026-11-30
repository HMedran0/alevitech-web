# Requisitos — 002 Blog de Innovación

Carril: estándar · Historia: H-014 · Aprobado por el Director: pendiente (se aprueba al revisar el Pull Request) · Revisor: aprobado en segunda ronda (2026-11-30)

## Historias

- **R1.** Como visitante quiero ver la lista de artículos del blog dentro de Innovación para elegir qué leer.
- **R2.** Como visitante quiero leer un artículo completo, cómodo en celular y escritorio.
- **R3.** Como Director quiero escribir y editar artículos en archivos Markdown sin tocar código.
- **R4.** Como Director quiero que los artículos se encuentren en buscadores y se compartan bien en redes.

## Criterios de aceptación

- **R1.1** Dado que entro a `/innovacion/blog`, entonces veo todos los artículos publicados, del más reciente al más antiguo, cada uno con portada, categoría, tiempo de lectura, fecha, título y resumen, enlazado a su página.
- **R1.2** Dado que entro a `/innovacion`, entonces la sección "A la vanguardia tech" muestra los 3 artículos más recientes enlazados a su página (ya no dice "Próximamente") y un enlace a "Ver todos los artículos".
- **R2.1** Dado que entro a `/innovacion/blog/<slug>` de un artículo publicado, entonces veo migas de pan (Innovación › Blog › título), categoría, título, autor, fecha, tiempo de lectura, portada y el cuerpo del artículo con títulos, listas, citas y enlaces con estilo de lectura.
- **R2.2** Al final del artículo veo una llamada a la acción hacia Contáctanos y hasta 2 artículos relacionados (otros artículos, primero los de la misma categoría).
- **R2.3** Dado un slug que no existe o un artículo en borrador, entonces la página responde 404.
- **R2.4** El ancho del texto es de lectura cómoda (≤ 72 caracteres por línea) y no hay desplazamiento horizontal de 360 a 1920 px.
- **R3.1** Cada artículo es un archivo `content/blog/<slug>.md` con encabezado (`titulo`, `resumen`, `categoria`, `fecha` AAAA-MM-DD, `autor`, `portada`, `portadaAlt`, `acento`, `estado` publicado|borrador) y cuerpo en Markdown.
- **R3.2** Un encabezado incompleto o una fecha inválida hace fallar las pruebas y el build con un mensaje que dice qué archivo y qué campo.
- **R3.3** El tiempo de lectura se calcula solo (200 palabras por minuto, mínimo 1 min).
- **R4.1** Cada artículo tiene título, descripción, URL canónica y Open Graph de tipo `article` con fecha de publicación.
- **R4.2** Cada artículo incluye datos estructurados `BlogPosting` (JSON-LD).
- **R4.3** El sitemap incluye `/innovacion/blog` y cada artículo publicado.

## Fuera de alcance

Comentarios, búsqueda, etiquetas múltiples, paginación (se agrega al pasar de ~12 artículos), RSS, boletín (H-015), editor visual.

## Preguntas abiertas

- Fecha de publicación de los 3 primeros artículos (se dejó 2026-11-30; el Director la ajusta en el encabezado).
- Autor visible: "Equipo ALEVITECH" o un nombre propio.
