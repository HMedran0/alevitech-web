import { describe, expect, it } from "vitest";
import { FILTROS, PROYECTOS, filtrarProyectos } from "@/content/portafolio";

describe("filtro del portafolio (spec 001 · R3.2)", () => {
  it("'todos' devuelve todos los proyectos", () => {
    expect(filtrarProyectos(PROYECTOS, "todos")).toHaveLength(PROYECTOS.length);
  });
  it("cada filtro devuelve solo proyectos de su categoría y ninguno queda vacío", () => {
    for (const f of FILTROS.filter((x) => x.valor !== "todos")) {
      const r = filtrarProyectos(PROYECTOS, f.valor);
      expect(r.length, f.label).toBeGreaterThan(0);
      expect(r.every((p) => p.categoria === f.valor)).toBe(true);
    }
  });
});

describe("filtros derivados (spec 003 · R2.1)", () => {
  it("cada categoría con proyectos tiene exactamente un filtro, en ambos idiomas", async () => {
    const { filtros, proyectos } = await import("@/content/portafolio");
    for (const lang of ["es", "en"] as const) {
      const categorias = [...new Set(proyectos(lang).map((p) => p.categoria))].sort();
      const valores = filtros(lang)
        .map((f) => f.valor)
        .filter((v) => v !== "todos")
        .sort();
      expect(valores).toEqual(categorias);
    }
  });
});
