import { describe, expect, it } from "vitest";
import { conOrigen, conUtm, leerOrigen } from "@/lib/origen";

describe("contexto de origen de los botones (spec 009 · 3.3)", () => {
  it("ida y vuelta: el enlace a Contacto conserva origen y tema", () => {
    const href = conOrigen("/contacto", "servicios", "Tiendas en línea");
    expect(href).toBe("/contacto?origen=servicios&tema=Tiendas+en+l%C3%ADnea");
    expect(leerOrigen(href.split("?")[1])).toEqual({
      origen: "servicios",
      tema: "Tiendas en línea",
    });
  });

  it("limpia lo que llega por la URL (sin símbolos raros y máximo 60 caracteres)", () => {
    const { tema, origen } = leerOrigen(`?origen=<script>&tema=${"x".repeat(80)}`);
    expect(origen).toBe("script");
    expect(tema).toHaveLength(60);
    expect(leerOrigen("")).toEqual({ origen: undefined, tema: undefined });
  });

  it("agrega UTM a los enlaces de demos", () => {
    expect(conUtm("https://demo-catalogo.alevitech.com", "portafolio")).toBe(
      "https://demo-catalogo.alevitech.com/?utm_source=alevitech.com&utm_medium=portafolio&utm_campaign=demos",
    );
  });
});
