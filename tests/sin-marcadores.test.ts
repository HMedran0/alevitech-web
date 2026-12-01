import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { proyectos } from "../src/content/portafolio";
import { servicios } from "../src/content/servicios";

// Marcador = texto entre corchetes que no es un enlace Markdown, p. ej. "[Cliente]" o "[Rango 1]".
const MARCADOR = /\[[^\]\n]+\](?!\()/;

describe("producción sin marcadores ni lorem ipsum (spec 009)", () => {
  it("portafolio y servicios en ambos idiomas", () => {
    const textos = (["es", "en"] as const).flatMap((l) => [
      ...proyectos(l).flatMap((p) => [p.titulo, p.descripcion, p.etiqueta, p.enlace?.label ?? ""]),
      ...servicios(l).flatMap((s) => [s.nombre, s.resumen ?? "", ...(s.entregables ?? [])]),
    ]);
    for (const x of textos) {
      expect(x).not.toMatch(MARCADOR);
      expect(x.toLowerCase()).not.toContain("lorem");
    }
  });

  it("artículos del blog", () => {
    for (const dir of ["content/blog", "content/blog/en"]) {
      for (const f of readdirSync(dir).filter((n) => n.endsWith(".md"))) {
        const txt = readFileSync(join(dir, f), "utf8");
        expect(txt, f).not.toMatch(MARCADOR);
        expect(txt.toLowerCase(), f).not.toContain("lorem");
      }
    }
  });

  it("cada proyecto declara si es caso real, demo o conceptual", () => {
    for (const p of proyectos("es")) expect(["cliente", "demo", "conceptual"]).toContain(p.tipo);
  });
});

describe("enlaces de demos (spec 009 · R2.2)", () => {
  it("cada demo apunta a un subdominio https de alevitech.com", () => {
    const demos = proyectos("es").filter((p) => p.tipo === "demo");
    expect(demos.length).toBeGreaterThanOrEqual(2);
    for (const d of demos)
      expect(d.enlace?.href).toMatch(/^https:\/\/demo-[a-z0-9-]+\.alevitech\.com$/);
  });
});
