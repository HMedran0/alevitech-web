# ADR-007: Marca v2 (isotipo facetado con barrido)

- Fecha: 2026-11-30
- Estado: aceptada (aprobada por el Director el 2026-11-30)

## Contexto

El Director entregó una referencia 3D (A de vidrio con circuitos, travesaño que sale en punta y pata de
cobre) y pidió mejorar logo y hero sin romper la armonía del sitio.

## Decisión

Isotipo v2 dibujado en vectores (`scripts/generar-marca.py`): A en dos facetas de azul prisma, barrido
cian que cruza y sale en punta, pata inferior en cobre (chispa). Circuitos solo en tamaños grandes.
Paleta y tipografía del sitio sin cambios. Hero renderizado en SVG → PNG con bordes fundidos al fondo.

## Alternativas consideradas

- Usar la imagen de referencia tal cual: raster, fondo claro, no escala a favicon ni a fondo oscuro.
- Render 3D en Blender: mayor fidelidad pero sin fuente versionable; queda como mejora futura del hero.

## Consecuencias

Todos los derivados (favicon, apple-icon, Open Graph, loader, logos) salen de un solo script. El GIF
de vista previa del loader debe regenerarse.
