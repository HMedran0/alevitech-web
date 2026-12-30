# Estado — alevitech-web

Actualizado: 2026-12-30

- **Hito actual:** H2 — Optimización y demos: spec 009 y 010 (diagnóstico) en línea; siguiente Demo A (agenda), luego AI 3 y Demo B
- **En línea (2026-12-01):** https://alevitech.com (y www), https://demo-catalogo.alevitech.com, https://demo-gestion.alevitech.com — Workers Builds publica en cada push a `main` (una compilación a la vez en el plan gratuito)
- **Hecho en este hito:** 8 líneas de servicio, datos reales (correo, teléfono, Colombia), marca v2 (aprobada), inglés en `/en`, SEO técnico, cabeceras de seguridad y auditoría, demo de catálogo con pedido por WhatsApp, Email Routing `contacto@` → Gmail del Director y DMARC
- **Bloqueos:** ninguno técnico. Pendientes del Director: rangos de presupuesto del formulario (`[Rango N]`), política de datos (H-019), verificación en Search Console (guía en `docs/seo/`), precio del servicio de catálogos (kit de ventas)
- **Pendiente técnico:** activar DNSSEC; desactivar URLs `*.workers.dev` cuando se confirme el dominio; regenerar GIF del loader (H-030)
- **Spec 009:** preloader no bloqueante, portafolio sin marcadores (caso real + demos + conceptuales), WhatsApp con contexto, banner en demos, demo de gestión y propuestas 3.1/3.2
- **Spec 011 (rama `feat/011-hero-3d`):** hero del inicio con el isotipo 3D en video H.264 en bucle (póster WebP como LCP, video diferido, pausa fuera de pantalla, sin video con movimiento reducido o ahorro de datos); pendiente aprobación del Director para publicar
- **Número de contacto (rama `claude/numero-contacto`):** teléfono y WhatsApp corporativos +57 310 670 5599 en el sitio y las dos demos; pendiente aprobación del Director para publicar
- **Saltos al desplazar la demo de catálogo (rama `claude/project-thread-jt5fo7`):** corregidos; la franja de categorías ya no mueve la página; pendiente aprobación del Director para publicar
- **Próximo paso:** Director aprueba publicar el hero 3D; luego Demo A (agenda). Director elige propuestas (docs/propuestas/2026-12-demos-e-ia.md); Director prueba la demo desde el celular con el QR y envía un correo de prueba a contacto@alevitech.com
- **Salud:** 72 pruebas del sitio (14 archivos, incluye el banner compartido) + 22 de la demo de gestión + 8 de la de catálogo · lint, tipos, `astro check` y build en verde
