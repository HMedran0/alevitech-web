# ADR-004: Indicador de carga para conexiones lentas

- Fecha: 2026-11-30
- Estado: aceptada; umbral actualizado por la spec 009 (2026-12-01)

## Contexto

El Director pidió un ícono propio de "Cargando…" cuando la conexión sea lenta. Un loader que aparece siempre empeora la experiencia en conexiones rápidas.

## Decisión

- **Primera carga:** `Preloader` va en el HTML del servidor, oculto. Un script inline lo muestra solo si la carga tarda más de 350 ms (o de inmediato con 2G / ahorro de datos) y lo oculta en `load` o a los 15 s.
- **Navegación interna:** `src/app/loading.tsx` muestra el mismo loader mientras llega una ruta.
- **Animación:** isotipo que se dibuja, se rellena y muestra la chispa, anillo en órbita, "CARGANDO…" y barra indeterminada; se detiene con `prefers-reduced-motion`.
- `role="status"` y `aria-live="polite"` para lectores de pantalla.

## Alternativas consideradas

Mostrarlo siempre durante X segundos (descartado: retrasa a todos); depender solo de la Network Information API (descartado: no existe en Safari ni Firefox).

## Consecuencias

Verificado con Playwright retrasando las imágenes: el loader aparece y desaparece al terminar la carga. Los originales (SVG animado, GIF y fragmento HTML independiente) están en `assets/marca/loader/`.

## Actualización 2026-12-01 (spec 009)

El preloader aparecía en conexiones normales porque esperaba al evento `load` (todas las imágenes)
con un umbral de 350 ms. Ahora solo se muestra si el documento no está listo (`DOMContentLoaded`) a
los **2,5 s**, y se oculta en cuanto lo está. Se retiró la activación inmediata en 2G / ahorro de
datos: en esas redes el umbral de 2,5 s ya la dispara. Pruebas: `tests/preloader.test.ts`.
