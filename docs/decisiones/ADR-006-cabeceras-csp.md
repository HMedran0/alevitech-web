# ADR-006: Cabeceras de seguridad y CSP sin nonces

- Fecha: 2026-11-30
- Estado: aceptada

## Contexto

El sitio se publica estático. Next.js inyecta scripts en línea para hidratar; una CSP estricta exige
nonces (render dinámico por petición) o SRI experimental.

## Decisión

CSP estática en `next.config.ts` con `script-src 'self' 'unsafe-inline'` y todas las demás directivas
estrictas (`object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action` limitado).
Resto de cabeceras OWASP. La demo (Astro, sin scripts en línea) usa `script-src 'self'`.

## Alternativas consideradas

- Nonces vía proxy: obliga a render dinámico, pierde caché en CDN y sube el tiempo de carga.
- SRI (`experimental.sri`): experimental; se reevaluará cuando sea estable.

## Consecuencias

Riesgo residual bajo: no hay contenido de terceros en el HTML y el Markdown se sanea. Si se agrega
contenido de usuarios o un backend, migrar a nonces o SRI.
