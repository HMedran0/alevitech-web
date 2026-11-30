# Diseño — 001 Sitio base

## Componentes y responsabilidades

- `app/layout.tsx`: fuentes, metadatos globales, `Preloader`, enlace "Saltar al contenido", cabecera y pie.
- `components/layout/`: `SiteHeader` (servidor) + `DesktopNav` y `MobileMenu` (cliente, leen la ruta actual), `SiteFooter`.
- `components/marca/`: `LoaderMark` y `LoaderContent` (SVG animado por CSS), `Preloader` (primera carga), usado también en `app/loading.tsx`.
- `components/portafolio/PortfolioGrid` (cliente): filtro con `filtrarProyectos()`.
- `components/contacto/ContactForm` (cliente): validación con `validarContacto()`; `NewsletterForm` sin proveedor aún.
- `content/*.ts`: textos y datos; `config/business.ts`: datos de la empresa; `lib/seo.ts`: metadatos.

## Datos

Sin base de datos. Contenido tipado en `src/content/`.

## API

Ninguna en esta spec. H-012 agregará una Server Action para el formulario.

## Riesgos y mitigaciones

- Imágenes PNG grandes → `next/image` (AVIF/WebP, `sizes`, carga diferida salvo el hero).
- Loader que molesta en conexiones rápidas → umbral de 350 ms (ADR-004).
- Datos inventados → marcadores `[ ]` y prueba protegida.

## ADR relacionados

ADR-001 (stack), ADR-002 (identidad visual), ADR-003 (responsive), ADR-004 (loader).
