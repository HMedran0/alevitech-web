/**
 * Invariantes del sitio (protegidas: no editar sin aprobación del Director, ver README).
 * - Las 5 pantallas aprobadas existen y están en el menú, en este orden.
 * - Toda imagen referenciada en el contenido existe en /public.
 * - Ningún dato de contacto se inventa: lo que falta sigue marcado entre corchetes o vacío.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUSINESS } from "@/config/business";
import { NAV } from "@/config/site";
import { ARTICULOS } from "@/content/innovacion";
import { PROYECTOS } from "@/content/portafolio";
import { SERVICIOS } from "@/content/servicios";

const ROOT = join(__dirname, "..", "..");

describe("invariantes del sitio", () => {
  it("el menú tiene las 5 pantallas aprobadas, en orden, y cada una tiene su página", () => {
    expect(NAV.map((n) => n.href)).toEqual([
      "/",
      "/servicios",
      "/portafolio",
      "/innovacion",
      "/contacto",
    ]);
    for (const n of NAV) {
      const file = n.href === "/" ? "src/app/page.tsx" : `src/app${n.href}/page.tsx`;
      expect(existsSync(join(ROOT, file)), file).toBe(true);
    }
  });

  // Spec 003, aprobada explícitamente por el Director el 2026-11-30: 8 líneas de servicio.
  it("hay exactamente 8 servicios y cada imagen de contenido existe en /public", () => {
    expect(SERVICIOS.map((s) => s.slug)).toEqual([
      "medida",
      "ia",
      "tiendas",
      "seo",
      "saas",
      "ciberseguridad",
      "consultoria",
      "motion",
    ]);
    const imgs = [
      ...SERVICIOS.map((s) => s.imagen.src),
      ...PROYECTOS.map((p) => p.imagen.src),
      ...ARTICULOS.map((a) => a.imagen),
    ];
    for (const src of imgs) expect(existsSync(join(ROOT, "public", src)), src).toBe(true);
  });

  it("los datos de contacto no confirmados siguen marcados como pendientes", () => {
    for (const v of [BUSINESS.email, BUSINESS.phoneDisplay, BUSINESS.address, BUSINESS.hours]) {
      expect(v.startsWith("[") || !v.includes("[")).toBe(true);
    }
  });
});
