/**
 * Cabeceras de seguridad (OWASP Secure Headers, ASVS V14). Ver ADR-006 y docs/seguridad/.
 * El sitio se publica como export estático en Cloudflare: estas cabeceras se escriben en
 * `out/_headers` (scripts/generar-headers.ts). CSP sin nonces: Next inyecta scripts en línea al
 * hidratar, por eso script-src lleva 'unsafe-inline'; el resto de directivas es estricto.
 */
export const CSP = [
  "default-src 'self'",
  // Cloudflare Web Analytics (sin cookies) inyecta su baliza en el borde.
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me https://api.whatsapp.com mailto:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

export const CABECERAS_SEGURIDAD: ReadonlyArray<{ key: string; value: string }> = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
];

const INMUTABLE = "public, max-age=31536000, immutable";

/** Contenido del archivo `_headers` de Cloudflare (formato de Pages / Workers static assets). */
export function archivoHeaders(): string {
  const bloque = (ruta: string, cab: ReadonlyArray<{ key: string; value: string }>) =>
    [ruta, ...cab.map((c) => `  ${c.key}: ${c.value}`)].join("\n");
  return (
    [
      bloque("/*", CABECERAS_SEGURIDAD),
      bloque("/_next/static/*", [{ key: "Cache-Control", value: INMUTABLE }]),
      // Sin hash en el nombre: caché de un día y revalidación, no inmutable.
      bloque("/videos/*", [
        { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
      ]),
      bloque("/_img/*", [
        { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
      ]),
    ].join("\n\n") + "\n"
  );
}
