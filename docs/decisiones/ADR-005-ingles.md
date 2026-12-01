# ADR-005: Versión en inglés con rutas /en y vistas compartidas

- Fecha: 2026-11-30
- Estado: aceptada

## Contexto

El Director pidió el sitio en inglés. Las rutas en español ya existen, las cubre `tests/protegidas/` y
están indexadas en el sitemap.

## Decisión

Español en la raíz y inglés bajo `/en` con slugs en inglés (`/en/services`, `/en/portfolio`…). Las
páginas son envoltorios finos sobre vistas compartidas en `src/views/` que reciben `lang`. Textos de
interfaz en `src/content/ui.ts`; contenido de negocio con su par `_EN`. Cabecera y pie detectan el
idioma por la ruta. `<html lang>` se corrige en `/en` con un script mínimo en `app/en/layout.tsx`;
el contenido va además envuelto en `<div lang="en">`. Metadatos con `hreflang` y `x-default`.

## Alternativas consideradas

- `app/[lang]/`: mueve las rutas cubiertas por pruebas protegidas y exige middleware de redirección.
- Traducción automática en el navegador: mala calidad y sin SEO.

## Consecuencias

Cada texto nuevo necesita su versión en inglés; `tests/i18n.test.ts` verifica la paridad de claves,
rutas y artículos.
