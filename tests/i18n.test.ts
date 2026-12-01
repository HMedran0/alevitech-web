import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { cargarArticulos } from "@/lib/blog";
import { RUTAS, langDePath, rutaEquivalente } from "@/lib/i18n";
import { TRADUCCIONES_BLOG } from "@/content/blog-traducciones";
import { SERVICIOS, SERVICIOS_EN, PROCESO, PROCESO_EN } from "@/content/servicios";
import { PROYECTOS, PROYECTOS_EN } from "@/content/portafolio";
import { AREAS, AREAS_EN } from "@/content/innovacion";
import { UI } from "@/content/ui";

describe("rutas por idioma (spec 007 · R1)", () => {
  it("detecta el idioma por la ruta", () => {
    expect(langDePath("/en")).toBe("en");
    expect(langDePath("/en/services")).toBe("en");
    expect(langDePath("/servicios")).toBe("es");
    expect(langDePath("/entrada")).toBe("es");
  });

  it("cada ruta tiene su página en ambos idiomas", () => {
    for (const r of Object.values(RUTAS)) {
      for (const p of [r.es, r.en]) {
        const file = p === "/" ? "src/app/page.tsx" : `src/app${p}/page.tsx`;
        expect(existsSync(join(process.cwd(), file)), file).toBe(true);
      }
    }
  });

  it("el selector de idioma lleva a la página equivalente", () => {
    expect(rutaEquivalente("/servicios", "en", {})).toBe("/en/services");
    expect(rutaEquivalente("/en/contact", "es", {})).toBe("/contacto");
    expect(rutaEquivalente("/", "en", {})).toBe("/en");
    expect(rutaEquivalente("/innovacion/blog/a", "en", { a: "b" })).toBe("/en/innovation/blog/b");
    expect(rutaEquivalente("/en/innovation/blog/b", "es", { a: "b" })).toBe("/innovacion/blog/a");
    expect(rutaEquivalente("/innovacion/blog/sin-traducir", "en", {})).toBe("/en/innovation/blog");
  });
});

describe("contenido completo en ambos idiomas (spec 007 · R2)", () => {
  it("servicios, proceso, proyectos y áreas tienen los mismos elementos en ambos idiomas", () => {
    expect(SERVICIOS_EN.map((s) => s.slug)).toEqual(SERVICIOS.map((s) => s.slug));
    expect(PROCESO_EN.map((p) => p.n)).toEqual(PROCESO.map((p) => p.n));
    expect(PROYECTOS_EN.map((p) => [p.slug, p.categoria])).toEqual(
      PROYECTOS.map((p) => [p.slug, p.categoria]),
    );
    expect(AREAS_EN.map((a) => a.icono)).toEqual(AREAS.map((a) => a.icono));
  });

  it("el diccionario de interfaz tiene las mismas claves en ambos idiomas", () => {
    const claves = (o: object, pre = ""): string[] =>
      Object.entries(o).flatMap(([k, v]) =>
        v && typeof v === "object" && !Array.isArray(v) ? claves(v, `${pre}${k}.`) : [`${pre}${k}`],
      );
    expect(claves(UI.en).sort()).toEqual(claves(UI.es).sort());
  });

  it("cada artículo traducido existe en ambos idiomas", () => {
    const es = new Set(cargarArticulos({ lang: "es" }).map((a) => a.slug));
    const en = new Set(cargarArticulos({ lang: "en" }).map((a) => a.slug));
    for (const [a, b] of Object.entries(TRADUCCIONES_BLOG)) {
      expect(es.has(a), a).toBe(true);
      expect(en.has(b), b).toBe(true);
    }
    expect(en.size).toBe(Object.keys(TRADUCCIONES_BLOG).length);
  });
});
