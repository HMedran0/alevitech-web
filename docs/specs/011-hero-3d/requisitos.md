# Requisitos — 011 Hero 3D en video

Carril: estándar · Historia: H-036 · Aprobado por el Director: 2026-12-02 (pedido en chat: "si pasa el filtro puedes proceder al cambio")

## Historias
- **R1.** Como visitante quiero ver el isotipo 3D girando en el hero del inicio para percibir la capacidad de motion graphics 3D de ALEVITECH.

## Criterios de aceptación
- **R1.1** Dado el inicio, cuando carga, entonces el póster WebP (primer cuadro del video) se pinta de inmediato y es el LCP; el video no se pide antes del evento `load`.
- **R1.2** Dado que el video empezó, cuando termina, entonces vuelve al inicio sin salto visible (bucle infinito de 6 s, diferencia primer/último cuadro ≈ 1/255).
- **R1.3** Dado movimiento reducido, ahorro de datos o 2G, cuando carga el inicio, entonces solo se muestra el póster y el video no se descarga.
- **R1.4** Dado que el hero sale de pantalla, entonces el video se pausa; al volver, se reanuda.
- **R1.5** Dado un hero de ≤ 900 px físicos, entonces se sirve la variante de 800 px; si no, la de 1200 px.
- **R1.6** Los bordes del video coinciden con el fondo del sitio (#060A13) y el primer cuadro coincide con el hero anterior.

## Fuera de alcance
- WebM/AV1 (H.264 resultó más liviano a igual SSIM para este contenido) y canal alfa.
