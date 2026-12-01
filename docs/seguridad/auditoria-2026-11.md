# Auditoría de seguridad — alevitech-web y demo de catálogo

Fecha: 2026-11-30 · Alcance: sitio corporativo (Next.js estático), demo `demos/catalogo-comida-rapida`
(Astro estático), repositorio y CI, dominio `alevitech.com` (DNS y correo en Cloudflare, hosting en Vercel).
Marcos de referencia: OWASP Top 10 2021, OWASP ASVS 4.0.3 nivel 1, OWASP Secure Headers Project,
ISO/IEC 27001:2022 Anexo A, RFC 9116 (security.txt).

## Resumen

Superficie de ataque pequeña: dos sitios estáticos, sin base de datos, sin autenticación, sin backend
propio. Los formularios no envían datos a un servidor: arman un mensaje que el visitante decide mandar
por WhatsApp o correo. El riesgo principal era la **falta de cabeceras de seguridad**; ya está
corregido. Queda **un riesgo aceptado** (CSP con `'unsafe-inline'` en scripts, ADR-006) y **tres
pendientes del Director** (política de datos, DMARC y DNSSEC en Cloudflare, revisar HSTS preload).

| #   | Hallazgo                                                             | Severidad     | Referencia                 | Estado                                                                  |
| --- | -------------------------------------------------------------------- | ------------- | -------------------------- | ----------------------------------------------------------------------- |
| S1  | Sin CSP, HSTS, X-Frame-Options, nosniff, Referrer/Permissions-Policy | Alta          | A05, ASVS V14.4, ISO A.8.9 | Corregido (`next.config.ts`, `vercel.json`)                             |
| S2  | Cabecera `X-Powered-By: Next.js` revela tecnología                   | Baja          | A05, ASVS V14.3.3          | Corregido (`poweredByHeader: false`)                                    |
| S3  | Markdown del blog podía inyectar HTML o `javascript:`                | Alta          | A03, ASVS V5.3             | Corregido en spec 002 (saneado + pruebas)                               |
| S4  | JSON-LD con `</script>` podía romper el documento                    | Media         | A03, ASVS V5.3.3           | Corregido (escape de `<`, prueba)                                       |
| S5  | Campos de formulario sin límite de longitud                          | Baja          | A04, ASVS V5.1.4           | Corregido (`LIMITES` + `maxLength` + pruebas)                           |
| S6  | Enlaces a nueva pestaña                                              | —             | ASVS V14.5                 | Correcto: todos con `rel="noopener noreferrer"`                         |
| S7  | Dependencias sin vigilancia automática                               | Media         | A06, ISO A.8.8             | Corregido: Dependabot + `npm audit` en CI (0 vulnerabilidades hoy)      |
| S8  | Sin análisis estático de seguridad                                   | Media         | A06/A08, ISO A.8.28        | Corregido: CodeQL `security-extended`                                   |
| S9  | Sin canal de reporte de vulnerabilidades                             | Baja          | RFC 9116, ISO A.5.24       | Corregido: `/.well-known/security.txt`                                  |
| S10 | CI con permisos de escritura por defecto                             | Baja          | A08, ISO A.8.31            | Corregido: `permissions: contents: read`                                |
| S11 | Secretos en el repositorio                                           | —             | A02, ISO A.5.17            | Correcto: solo variables `NEXT_PUBLIC_*` no sensibles; `.env*` ignorado |
| S12 | CSP con `'unsafe-inline'` en scripts (sitio)                         | Media         | A03, ASVS V14.4.3          | Aceptado (ADR-006); la demo sí usa `script-src 'self'`                  |
| S13 | Formulario sin aviso de tratamiento de datos (Ley 1581)              | Media (legal) | ISO A.5.34                 | Pendiente H-019                                                         |
| S14 | Correo del dominio suplantable sin DMARC                             | Media         | ISO A.5.14, RFC 7489       | Pendiente: registro DMARC en Cloudflare                                 |
| S15 | DNS sin DNSSEC                                                       | Baja          | ISO A.8.20                 | Pendiente: activar en Cloudflare                                        |
| S16 | HSTS `preload` es difícil de revertir                                | Info          | —                          | Enviar a hstspreload.org solo cuando todo subdominio sirva HTTPS        |

## Cabeceras aplicadas (sitio)

`Content-Security-Policy` (default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self';
form-action restringido a WhatsApp y mailto; upgrade-insecure-requests) · `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` ·
`X-Content-Type-Options: nosniff` · `X-Frame-Options: DENY` · `Referrer-Policy: strict-origin-when-cross-origin` ·
`Permissions-Policy` (cámara, micrófono, ubicación, pagos y USB desactivados) · `Cross-Origin-Opener-Policy: same-origin` ·
`Cross-Origin-Resource-Policy: same-site`.

Evidencia: `tests/seguridad.test.ts` (4 pruebas) y `curl -I` sobre el build de producción; las 7 rutas
principales cargan sin errores de consola con la CSP activa.

## Recomendaciones de configuración (Cloudflare y Vercel)

1. **Cloudflare DNS:** registros de Vercel en modo _solo DNS_ (nube gris) para que Vercel emita el
   certificado; activar **DNSSEC**; registro `CAA` para `letsencrypt.org` cuando el certificado esté emitido.
2. **Correo:** Email Routing crea MX y SPF; agregar `_dmarc` con `v=DMARC1; p=quarantine; adkim=s; aspf=s`
   (subir a `p=reject` cuando se confirme que nadie envía en nombre del dominio).
3. **Vercel:** proteger los despliegues de vista previa (Deployment Protection), mantener el dominio
   `*.vercel.app` sin indexar (ya: `NEXT_PUBLIC_INDEXABLE` solo en producción) y activar _Attack Challenge
   Mode_ solo ante un ataque.
4. **Cuentas:** 2FA en GitHub, Vercel, Cloudflare y el correo personal que recibe el reenvío (ISO A.5.17).
5. **Revisión:** repetir esta auditoría cada 6 meses o al agregar backend (formulario con envío, H-012):
   entonces aplicar validación en servidor, límite de peticiones y protección anti-bots.
