import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  cargarArticulos,
  markdownAHtml,
  obtenerArticulo,
  parseArticulo,
  relacionados,
  tiempoLectura,
  type Articulo,
} from "@/lib/blog";

const RAW = `---
titulo: Agentes de IA para pymes
resumen: Qué cambia cuando la IA ejecuta tareas.
categoria: Inteligencia artificial
fecha: 2026-11-30
autor: Equipo ALEVITECH
portada: /images/innovacion/red-neuronal.png
portadaAlt: Red neuronal
acento: cian
estado: publicado
---

## Introducción

Texto del artículo con **negrilla**.
`;

describe("parseArticulo (R3.1, R3.2)", () => {
  it("lee el encabezado y separa el cuerpo", () => {
    const a = parseArticulo("agentes", RAW);
    expect(a.slug).toBe("agentes");
    expect(a.titulo).toBe("Agentes de IA para pymes");
    expect(a.fecha).toBe("2026-11-30");
    expect(a.estado).toBe("publicado");
    expect(a.acento).toBe("cian");
    expect(a.cuerpo.trim().startsWith("## Introducción")).toBe(true);
  });

  it("falla nombrando el archivo y el campo cuando falta uno obligatorio", () => {
    expect(() =>
      parseArticulo("roto", RAW.replace("titulo: Agentes de IA para pymes\n", "")),
    ).toThrow(/content\/blog\/roto\.md.*titulo/);
  });

  it("falla con una fecha inválida", () => {
    expect(() => parseArticulo("fecha", RAW.replace("2026-11-30", "30/11/2026"))).toThrow(
      /content\/blog\/fecha\.md.*fecha/,
    );
    expect(() => parseArticulo("fecha", RAW.replace("2026-11-30", "2026-02-30"))).toThrow(/fecha/);
  });

  it("falla con un estado o acento desconocido", () => {
    expect(() => parseArticulo("e", RAW.replace("estado: publicado", "estado: listo"))).toThrow(
      /estado/,
    );
    expect(() => parseArticulo("a", RAW.replace("acento: cian", "acento: rojo"))).toThrow(/acento/);
  });

  it("falla si no hay encabezado", () => {
    expect(() => parseArticulo("x", "## Solo cuerpo")).toThrow(/encabezado/);
  });
});

describe("tiempoLectura (R3.3)", () => {
  it("calcula a 200 palabras por minuto, redondeando hacia arriba", () => {
    expect(tiempoLectura(Array(400).fill("palabra").join(" "))).toBe(2);
    expect(tiempoLectura(Array(401).fill("palabra").join(" "))).toBe(3);
  });
  it("nunca baja de 1 minuto", () => {
    expect(tiempoLectura("hola")).toBe(1);
    expect(tiempoLectura("")).toBe(1);
  });
});

describe("relacionados (R2.2)", () => {
  const base = parseArticulo("a", RAW);
  const mk = (slug: string, categoria: string, fecha: string): Articulo => ({
    ...base,
    slug,
    categoria,
    fecha,
  });
  it("excluye el actual, prioriza la misma categoría y devuelve como máximo n", () => {
    const actual = mk("a", "IA", "2026-11-01");
    const todos = [
      actual,
      mk("b", "Datos", "2026-11-20"),
      mk("c", "IA", "2026-10-01"),
      mk("d", "Motion", "2026-11-25"),
    ];
    expect(relacionados(actual, todos, 2).map((x) => x.slug)).toEqual(["c", "d"]);
  });
});

describe("markdownAHtml", () => {
  it("convierte títulos, negrilla y listas", () => {
    const html = markdownAHtml("## Título\n\n- uno\n- **dos**");
    expect(html).toContain("<h2");
    expect(html).toContain("<li>uno</li>");
    expect(html).toContain("<strong>dos</strong>");
  });
  it("los enlaces externos abren en pestaña nueva con rel seguro", () => {
    const html = markdownAHtml("[Remotion](https://www.remotion.dev)");
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
  it("los enlaces internos no abren pestaña nueva", () => {
    expect(markdownAHtml("[Contáctanos](/contacto)")).not.toContain("_blank");
  });
});

describe("seguridad del Markdown", () => {
  it("bloquea esquemas peligrosos en enlaces", () => {
    const html = markdownAHtml("[clic](javascript:alert(1))");
    expect(html).not.toContain("javascript:");
  });
  it("escapa comillas en href y title", () => {
    const html = markdownAHtml('[x](/ruta "un \\"título\\"")');
    expect(html).not.toMatch(/title="un "/);
  });
  it("no deja pasar HTML crudo", () => {
    expect(markdownAHtml("<script>alert(1)</script>\n\nTexto")).not.toContain("<script>");
    expect(markdownAHtml("Hola <img src=x onerror=alert(1)>")).not.toContain("<img");
  });
});

describe("borradores (R2.3)", () => {
  it("cargarArticulos excluye borradores salvo que se pidan y obtenerArticulo no los devuelve", () => {
    const dir = mkdtempSync(join(tmpdir(), "blog-"));
    writeFileSync(join(dir, "publicado.md"), RAW);
    writeFileSync(join(dir, "borrador.md"), RAW.replace("estado: publicado", "estado: borrador"));
    writeFileSync(join(dir, "_plantilla.md"), RAW);
    expect(cargarArticulos({ dir }).map((a) => a.slug)).toEqual(["publicado"]);
    expect(
      cargarArticulos({ dir, incluirBorradores: true })
        .map((a) => a.slug)
        .sort(),
    ).toEqual(["borrador", "publicado"]);
    expect(obtenerArticulo("borrador", { dir })).toBeUndefined();
    expect(obtenerArticulo("publicado", { dir })?.slug).toBe("publicado");
  });
});

describe("contenido real de content/blog (R1.1, R2.3, R3.1)", () => {
  const todos = cargarArticulos({ incluirBorradores: true });
  const publicados = cargarArticulos();

  it("hay al menos 3 artículos publicados", () => {
    expect(publicados.length).toBeGreaterThanOrEqual(3);
  });

  it("los publicados van del más reciente al más antiguo", () => {
    const fechas = publicados.map((a) => a.fecha);
    expect([...fechas].sort().reverse()).toEqual(fechas);
  });

  it("los slugs son únicos y las portadas existen en /public", () => {
    expect(new Set(todos.map((a) => a.slug)).size).toBe(todos.length);
    for (const a of todos)
      expect(existsSync(join(process.cwd(), "public", a.portada)), a.portada).toBe(true);
  });

  it("obtenerArticulo devuelve undefined para slugs inexistentes", () => {
    expect(obtenerArticulo("no-existe")).toBeUndefined();
    expect(obtenerArticulo(publicados[0].slug)?.slug).toBe(publicados[0].slug);
  });
});
