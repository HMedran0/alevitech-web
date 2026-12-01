@AGENTS.md

# alevitech-web — Sitio web de ALEVITECH

Proyecto gestionado con Living Context Development (LCD) v1.1.0. Ver `docs/LCD.md`.

## Qué es

Sitio corporativo de ALEVITECH (software a la medida, IA y motion graphics 3D): 5 pantallas
(Inicio, Servicios, Portafolio, Innovación, Contáctanos), responsive y con loader de marca para
conexiones lentas. Diseño aprobado en el canvas de Claude (enlace en `docs/diseno/README.md`).

## Stack

Next.js 16 (App Router, `output: "export"`) · React 19 · TypeScript estricto · Tailwind CSS 4 · Vitest ·
fuentes autoalojadas (Inter y Space Grotesk variables) · export estático en Cloudflare Workers (ADR-008).

## Comandos

- Instalar: `npm install` (Node 24, ver `.nvmrc`)
- Desarrollo: `npm run dev` → http://localhost:3000
- Pruebas: `npm test`
- Lint y tipos: `npm run lint` · `npm run typecheck`
- Build: `npm run build` (genera imágenes .webp antes y `out/_headers` después)
- Publicar: automático al hacer push a `main` (Cloudflare Workers Builds); manual: `npm run deploy`
- Todo junto (debe pasar antes de cada commit): `npm run check`

## Al empezar cada sesión

1. Lee `docs/STATUS.md`, `docs/BACKLOG.md` y el handoff más reciente en `docs/handoff/`.
2. Ejecuta `npm test` para conocer la línea base.

## Reglas

- Explora y planea en modo plan antes de editar.
- Pruebas primero en lógica (validaciones, filtros, utilidades); muestra la salida como evidencia.
- Nunca edites `tests/protegidas/`.
- Un commit por tarea, Conventional Commits en español (`feat:`, `fix:`, `chore:`, `test:`, `docs:`, `style:`).
- Al terminar: marca `tareas.md`, reescribe `docs/STATUS.md`, agrega fila a `docs/metricas.csv`.
- Decisiones de arquitectura nuevas → ADR en `docs/decisiones/` y consulta al Arquitecto.
- No inventes datos de la empresa, clientes ni cifras: lo que falta va entre corchetes `[Así]`.

## Estructura

- `src/app/` — rutas (una carpeta por página), `layout.tsx`, `loading.tsx`, metadatos, sitemap, robots
- `src/components/layout/` — cabecera, menú de escritorio y móvil, pie
- `src/components/marca/` — loader animado del isotipo y preloader de primera carga
- `src/components/ui/` — Button, Card, Icon, SectionHeader (sistema de diseño)
- `src/components/{portafolio,contacto,secciones}/` — piezas por página
- `src/content/` — TODOS los textos de servicios, portafolio e innovación; el marcado no lleva texto de negocio
- `src/config/business.ts` — ÚNICA fuente de datos de la empresa; `site.ts` — URL, menú e indexación
- `src/lib/` — lógica pura (seo, validación de contacto)
- `public/images/` — imágenes publicadas · `assets/marca/` — originales HD, no publicados
- `scripts/generar-marca.py` — logo, íconos, Open Graph y hero · `scripts/generar-assets.py` — ilustraciones

## Convenciones de código

- Server Components por defecto; `"use client"` solo con estado o eventos (menú, filtro, formularios).
- Imágenes con `next/image`, `sizes` y `alt` veraz (decorativas: `alt=""`).
- Colores, fuentes, radios y escala tipográfica solo desde `@theme` en `src/app/globals.css`.
- Responsive móvil primero; nada de anchos fijos en px que desborden 360 px; objetivos táctiles ≥ 44 px.
- Cada página exporta `metadata` con `buildPageMetadata()`.
- WhatsApp siempre con `buildWhatsAppLink(origen)`.
- Comentarios breves: el porqué. Las decisiones van en `docs/decisiones/`.
