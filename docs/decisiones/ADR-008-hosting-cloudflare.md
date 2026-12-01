# ADR-008: Publicar en Cloudflare (export estático) en lugar de Vercel

- Fecha: 2026-12-01
- Estado: aceptada (Director, 2026-12-01) · Reemplaza la parte de hosting de ADR-001

## Contexto

El plan gratuito Hobby de Vercel es solo para uso personal y no comercial; un sitio que promociona
servicios de una empresa cuenta como comercial. El dominio y el correo ya están en Cloudflare.

## Decisión

- Sitio: `output: "export"` de Next.js servido por Cloudflare Workers con activos estáticos
  (`wrangler.jsonc`, carpeta `out/`). Despliegue automático desde GitHub (Workers Builds).
- Imágenes: loader propio de `next/image` y variantes `.webp` generadas antes del build con sharp.
- Cabeceras: `out/_headers` generado desde `src/config/seguridad.ts`.
- Demo: build de Astro en `dist/` con su `public/_headers`, mismo esquema.

- Worker mínimo (`worker/assets.ts`) solo para los prefetch de artículos: Next nombra el segmento
  dinámico `$d$slug` y el servidor de activos entra en un bucle de redirecciones con `$`; el build
  renombra esos archivos (`_S_`) y el Worker reescribe la ruta. Corre solo en esas rutas
  (`run_worker_first`), dentro del plan gratuito.
- CSP permite la baliza de Cloudflare Web Analytics (sin cookies), que el borde inyecta.

## Alternativas consideradas

- Vercel Pro (US$20/mes): sin cambios de código, pero con costo fijo.
- OpenNext en Workers: conserva funciones de servidor que hoy no se usan; más complejidad.

## Consecuencias

Gratis y con uso comercial permitido. No hay funciones de servidor: el futuro envío del formulario
(H-012) irá en un Worker aparte. Las imágenes nuevas deben estar en `public/images/` para que se generen
sus variantes.
