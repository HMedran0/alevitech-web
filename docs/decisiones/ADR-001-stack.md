# ADR-001: Stack del sitio — Next.js 16 estático, Tailwind 4 y Vercel

- Fecha: 2026-11-30
- Estado: aceptada; hosting reemplazado por ADR-008 (Cloudflare)

## Contexto

El sitio es de presentación (5 pantallas), debe cargar rápido en conexiones lentas, posicionar en buscadores y poder crecer (blog, formulario con envío real, detalle de casos). El Director ya usa este stack en `vya-sanjuan-web`, lo que reduce la curva y permite reutilizar prácticas.

## Decisión

Next.js 16 (App Router) con generación estática de todas las páginas, React 19, TypeScript estricto, Tailwind CSS 4 con tokens en `@theme`, fuentes variables autoalojadas con `next/font/local`, Vitest para la lógica y despliegue previsto en Vercel.

## Alternativas consideradas

- **Astro:** excelente para sitios estáticos, pero introduce un segundo stack frente a los demás proyectos del Director.
- **HTML exportado del canvas:** rápido de publicar, pero sin componentes, sin pruebas y difícil de mantener.
- **Google Fonts en tiempo de build:** se descartó para no depender de la red al compilar y no enviar datos del visitante a terceros.

## Consecuencias

Todo se prerenderiza como HTML estático (rápido y barato de servir). Funcionalidades con servidor (envío de formulario) se agregarán con Server Actions o rutas de API sin cambiar el stack. Hay que leer `node_modules/next/dist/docs/` antes de usar APIs nuevas de Next 16.
