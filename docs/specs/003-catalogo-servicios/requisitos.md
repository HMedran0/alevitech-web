# Requisitos — 003 Catálogo de servicios ampliado

Carril: estándar · Historia: H-024 · Aprobado por el Director: sí (pedido del 2026-11-30: seis líneas nuevas con diseño de tarjeta; "puedes modificar lo existente si hay redundancia")

## Decisiones de contenido
- **Backend** y **Frontend** se unen en **Software a la medida** (para el cliente son capas técnicas, no servicios distintos).
- **Consultoría TI** (asesorar y planear) se separa de **IA y automatización** (construir e implementar) para evitar ambigüedad.
- Resultado: 8 líneas, en este orden: Software a la medida, IA y automatización, Tiendas en línea, Posicionamiento local (SEO), SaaS y productos propios, Ciberseguridad, Consultoría TI y transformación digital, Motion graphics 3D.
- El portafolio conserva su diseño actual; sus filtros usan las nuevas líneas y solo muestran las que tienen proyectos.

## Criterios de aceptación
- **R1.1** Inicio muestra las 8 líneas con su ilustración, nombre y resumen, enlazadas a su ancla en Servicios.
- **R1.2** Servicios muestra las 8 líneas con número, título, descripción, entregables y (si aplica) tecnologías; cada una con ancla propia.
- **R1.3** Cada línea nueva (tiendas, SEO, SaaS, ciberseguridad, consultoría) tiene ilustración propia en el estilo isométrico de la marca.
- **R2.1** Los filtros del portafolio se generan a partir de las categorías con al menos un proyecto, más "Todos".
- **R2.2** El formulario de contacto ofrece las 8 líneas como opciones.
- **R3.1** La invariante protegida de servicios refleja las 8 líneas. Requiere aprobación explícita del Director para editar `tests/protegidas/` (pendiente).
