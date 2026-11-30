# Tareas — 002 Blog de Innovación

Rama: `feat/002-blog-innovacion`

- [ ] **T1** Pruebas en rojo de la lógica del blog
  - Archivos: `tests/blog.test.ts`
  - Cubre: R1.1, R2.2, R2.3, R3.1–R3.3
  - Verificar: `npm test` → falla porque `src/lib/blog.ts` no existe
- [ ] **T2** Lógica del blog: encabezado, validación, tiempo de lectura, listado, relacionados, Markdown → HTML
  - Archivos: `src/lib/blog.ts`, `package.json` (marked)
  - Cubre: R3.1–R3.3, R1.1, R2.2, R2.3
  - Verificar: `npm test` → verde
- [ ] **T3** Escribir los 3 artículos en Markdown
  - Archivos: `content/blog/*.md`
  - Cubre: R3.1 · Verificar: `npm test`
- [ ] **T4** Listado `/innovacion/blog` y tarjeta de artículo reutilizable
  - Archivos: `src/app/innovacion/blog/page.tsx`, `src/components/blog/ArticuloCard.tsx`
  - Cubre: R1.1 · Verificar: `npm run build` + captura 390/1440
- [ ] **T5** Página de artículo con estilos de lectura, migas, relacionados, CTA, metadatos y JSON-LD
  - Archivos: `src/app/innovacion/blog/[slug]/page.tsx`, `src/app/globals.css` (`.prosa`)
  - Cubre: R2.1–R2.4, R4.1, R4.2 · Verificar: build + captura + 404 de slug inexistente
- [ ] **T6** Sección de blog en Innovación conectada a los artículos reales y sitemap
  - Archivos: `src/app/innovacion/page.tsx`, `src/content/innovacion.ts`, `src/app/sitemap.ts`
  - Cubre: R1.2, R4.3
- [ ] **T7** Revisión (subagente `revisor`), STATUS, métricas y handoff
