import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import { archivoHeaders, CABECERAS_SEGURIDAD } from "../src/config/seguridad";

const h = new Map(CABECERAS_SEGURIDAD.map((c) => [c.key.toLowerCase(), c.value]));

describe("cabeceras de seguridad (spec 005)", () => {
  it("no expone X-Powered-By", () => {
    expect(nextConfig.poweredByHeader).toBe(false);
  });

  it("define las cabeceras recomendadas por OWASP", () => {
    expect(h.get("strict-transport-security")).toMatch(/max-age=\d{8,}/);
    expect(h.get("x-content-type-options")).toBe("nosniff");
    expect(h.get("x-frame-options")).toBe("DENY");
    expect(h.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(h.get("permissions-policy")).toContain("camera=()");
    expect(h.get("cross-origin-opener-policy")).toBe("same-origin");
  });

  it("la CSP bloquea objetos, marcos y bases ajenas", () => {
    const csp = h.get("content-security-policy") ?? "";
    for (const d of [
      "default-src 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
    ]) {
      expect(csp).toContain(d);
    }
    expect(csp).not.toMatch(/\*/);
  });

  it("el archivo _headers de Cloudflare aplica todas las cabeceras a todas las rutas", () => {
    const txt = archivoHeaders();
    const global = txt.split("\n\n")[0];
    expect(global.startsWith("/*\n")).toBe(true);
    for (const c of CABECERAS_SEGURIDAD) expect(global).toContain(`  ${c.key}: ${c.value}`);
    expect(txt).toMatch(
      /\/_next\/static\/\*\n {2}Cache-Control: public, max-age=31536000, immutable/,
    );
  });

  it("publica security.txt vigente (RFC 9116)", () => {
    const ruta = "public/.well-known/security.txt";
    expect(existsSync(ruta)).toBe(true);
    const txt = readFileSync(ruta, "utf8");
    expect(txt).toMatch(/^Contact: mailto:contacto@alevitech\.com$/m);
    const expira = /^Expires: (.+)$/m.exec(txt)?.[1] ?? "";
    expect(new Date(expira).getTime()).toBeGreaterThan(Date.now());
  });
});
