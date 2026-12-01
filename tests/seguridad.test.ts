import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

async function cabeceras() {
  const reglas = (await nextConfig.headers?.()) ?? [];
  const todas = reglas.find((r) => r.source === "/:path*");
  return new Map((todas?.headers ?? []).map((h) => [h.key.toLowerCase(), h.value]));
}

describe("cabeceras de seguridad (spec 005)", () => {
  it("no expone X-Powered-By", () => {
    expect(nextConfig.poweredByHeader).toBe(false);
  });

  it("envía las cabeceras recomendadas por OWASP", async () => {
    const h = await cabeceras();
    expect(h.get("strict-transport-security")).toMatch(/max-age=\d{8,}/);
    expect(h.get("x-content-type-options")).toBe("nosniff");
    expect(h.get("x-frame-options")).toBe("DENY");
    expect(h.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(h.get("permissions-policy")).toContain("camera=()");
    expect(h.get("cross-origin-opener-policy")).toBe("same-origin");
  });

  it("la CSP bloquea objetos, marcos y bases ajenas", async () => {
    const csp = (await cabeceras()).get("content-security-policy") ?? "";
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

  it("publica security.txt vigente (RFC 9116)", () => {
    const ruta = "public/.well-known/security.txt";
    expect(existsSync(ruta)).toBe(true);
    const txt = readFileSync(ruta, "utf8");
    expect(txt).toMatch(/^Contact: mailto:contacto@alevitech\.com$/m);
    const expira = /^Expires: (.+)$/m.exec(txt)?.[1] ?? "";
    expect(new Date(expira).getTime()).toBeGreaterThan(Date.now());
  });
});
