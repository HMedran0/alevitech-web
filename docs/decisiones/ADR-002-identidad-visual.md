# ADR-002: Identidad visual y tokens de diseño

- Fecha: 2026-11-30
- Estado: aceptada

## Contexto

El Director pidió un sitio moderno y profesional a partir de dos referencias (fondo oscuro, cian y naranja, una "A" 3D). El logo y los assets se crearon junto con el diseño en el canvas.

## Decisión

- Paleta: Noche `#060A13`, Superficie `#0B1220`, Línea `#1E2A44`, Cian ALEVI `#22D3EE`, Azul prisma `#3B82F6`, Chispa `#FB923C`, Texto `#E6EDF7`.
- Tipografía: Space Grotesk (títulos) e Inter (texto), variables y autoalojadas.
- Isotipo: "A" de dos prismas (cian y azul) atravesada por un trazo naranja.
- Todos los valores viven en `@theme` de `src/app/globals.css`; ningún componente usa colores sueltos salvo matices del diseño original documentados allí.
- Ilustraciones vectoriales propias (sin fotos de stock ni imágenes generadas); se regeneran con `scripts/generar-assets.py`.

## Alternativas consideradas

Modo claro por defecto (descartado: las referencias son oscuras; queda como H-017).

## Consecuencias

Contraste AA verificado para texto sobre fondos oscuros (texto apagado `#94A3B8` sobre `#0B1220` ≈ 7,3:1; botón cian con texto tinta ≈ 10,5:1; naranja sobre noche ≈ 8,8:1). Cambiar la marca es cambiar tokens y SVG en un solo lugar.
