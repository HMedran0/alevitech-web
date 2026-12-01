# Requisitos — 004 Datos reales y dominio alevitech.com

Carril: estándar · Historia(s): H-010, H-013 · Aprobado por el Director: 2026-11-30 (pedido directo)

## Criterios de aceptación

- **R1.1** Dado cualquier página, cuando se muestran los datos de contacto, entonces el correo es `contacto@alevitech.com`, el teléfono `+57 321 805 0211` y WhatsApp abre `wa.me/573218050211`.
- **R1.2** Dado que no hay oficina, cuando se muestra la ubicación, entonces solo aparece "Colombia" y no hay horario ni mapa con dirección.
- **R1.3** Dado el build de producción, cuando se generan canonical, sitemap y Open Graph, entonces usan `https://alevitech.com`.
- **R1.4** Dado un correo a `contacto@alevitech.com`, cuando llega, entonces se reenvía al correo personal del Director (Cloudflare Email Routing).

## Fuera de alcance

- Buzón con envío propio (Google Workspace / Zoho): se evalúa cuando haya volumen.
