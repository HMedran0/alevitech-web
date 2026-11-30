# ADR-003: Estrategia responsive

- Fecha: 2026-11-30
- Estado: aceptada

## Contexto

El sitio debe verse bien en celular (vertical y horizontal), tablet, portátil y monitores grandes.

## Decisión

- Móvil primero. Tipografía y espacios fluidos con `clamp()` (escala `text-h1`, `text-h2`, `text-h3`, `text-lead`).
- Rejillas con `repeat(auto-fit, minmax(min(Npx, 100%), 1fr))`: nunca desbordan a 360 px.
- Menú hamburguesa por debajo de `lg` (1024 px), accesible (`aria-expanded`, cierre con Escape y al navegar).
- Contenedor máximo de 1240 px para pantallas grandes.
- Celular en horizontal (`orientation: landscape` y alto ≤ 520 px): cabecera no fija e imagen del hero limitada.
- Respeta muescas (`env(safe-area-inset-*)`, `viewport-fit=cover`) y `prefers-reduced-motion`.
- El realce de tarjetas al pasar el puntero solo aplica en dispositivos con mouse (`hover: hover`).

## Alternativas consideradas

Container queries en todas las secciones: más potentes, pero innecesarias mientras cada sección ocupe todo el ancho.

## Consecuencias

Se verifica con capturas a 390 px y 1440 px (y sin desborde horizontal) en cada entrega de UI hasta que exista H-016.
