import { describe, expect, it } from "vitest";
import { resumenContacto, validarContacto, type DatosContacto } from "@/lib/contacto";

const OK: DatosContacto = {
  nombre: "Ana Pérez",
  correo: "ana@empresa.co",
  telefono: "",
  empresa: "",
  servicios: ["ia"],
  presupuesto: "Aún no lo sé",
  mensaje: "Quiero automatizar cotizaciones.",
  acepta: true,
};

describe("validarContacto (spec 001 · R5.2)", () => {
  it("acepta un formulario completo", () => {
    expect(validarContacto(OK)).toEqual({});
  });
  it("rechaza correo inválido, sin servicios, mensaje corto y sin autorización", () => {
    const e = validarContacto({
      ...OK,
      correo: "ana@",
      servicios: [],
      mensaje: "hola",
      acepta: false,
    });
    expect(Object.keys(e).sort()).toEqual(["acepta", "correo", "mensaje", "servicios"]);
  });
  it("el teléfono es opcional pero, si se escribe, debe tener al menos 7 dígitos", () => {
    expect(validarContacto({ ...OK, telefono: "300" }).telefono).toBeDefined();
    expect(validarContacto({ ...OK, telefono: "+57 300 123 4567" }).telefono).toBeUndefined();
  });
});

describe("resumenContacto", () => {
  it("omite los campos opcionales vacíos y nombra los servicios", () => {
    const r = resumenContacto(OK, { ia: "Automatización con IA" });
    expect(r).toContain("Servicios: Automatización con IA");
    expect(r).not.toContain("Teléfono");
  });
});

describe("validarContacto: límites y otro idioma", () => {
  it("rechaza entradas demasiado largas (OWASP ASVS V5)", () => {
    const e = validarContacto({ ...OK, mensaje: "x".repeat(2001), nombre: "y".repeat(101) });
    expect(e.mensaje).toMatch(/2000/);
    expect(e.nombre).toMatch(/100/);
  });
  it("devuelve los mensajes en inglés", () => {
    expect(validarContacto({ ...OK, correo: "x" }, "en").correo).toMatch(/valid email/);
  });
});

describe("rangos de presupuesto (sin cifras inventadas)", () => {
  it("oculta el campo mientras solo haya marcadores", async () => {
    const { opcionesPresupuesto } = await import("../src/lib/contacto");
    expect(opcionesPresupuesto("Aún no lo sé|[Rango 1]|[Rango 2]")).toEqual([]);
    expect(opcionesPresupuesto("Aún no lo sé|Hasta 5 M|Más de 5 M")).toEqual([
      "Aún no lo sé",
      "Hasta 5 M",
      "Más de 5 M",
    ]);
  });

  it("quedan como marcadores hasta que el Director los defina", async () => {
    const { UI } = await import("../src/content/ui");
    for (const l of ["es", "en"] as const) {
      const r = UI[l].form.presupuestos.split("|").slice(1);
      expect(r.every((x: string) => /^\[.+\]$/.test(x))).toBe(true);
    }
  });
});
