# Estado — alevitech-web

Actualizado: 2026-12-01

- **Hito actual:** H1 — Lanzamiento en alevitech.com (specs 003–008, rama `feat/003-lanzamiento`)
- **En curso:** publicación en Cloudflare Workers (ADR-008): sitio en `alevitech.com` y demo en `demo-catalogo.alevitech.com`
- **Hecho en este hito:** 8 líneas de servicio, datos reales (correo, teléfono, Colombia), marca v2 (aprobada), inglés en `/en`, SEO técnico, cabeceras de seguridad y auditoría, demo de catálogo con pedido por WhatsApp, Email Routing `contacto@` → Gmail del Director y DMARC
- **Bloqueos:** ninguno técnico. Pendientes del Director: rangos de presupuesto del formulario (`[Rango N]`), política de datos (H-019), verificación en Search Console (guía en `docs/seo/`), precio del servicio de catálogos (kit de ventas)
- **Próximo paso:** Director prueba la demo desde el celular con el QR y envía un correo de prueba a contacto@alevitech.com
- **Salud:** 52 pruebas en verde (11 archivos) + 8 de la demo · lint, tipos y build en verde · sin errores de consola en las rutas principales con la CSP activa
