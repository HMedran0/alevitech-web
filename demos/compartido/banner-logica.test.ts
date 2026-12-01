import { describe, expect, it } from "vitest";
import { enlaceCotizar, enlaceSitio, TEXTOS } from "./banner-logica";

const texto = (url: string) => new URL(url).searchParams.get("text");

describe("banner de conversión de las demos (spec 009 · 2.2)", () => {
  it("el botón abre WhatsApp de ALEVITECH con la demo en el mensaje", () => {
    const url = enlaceCotizar("catálogo de comida rápida", "catalogo");
    expect(url.startsWith("https://wa.me/573218050211?text=")).toBe(true);
    expect(texto(url)).toBe(
      "Hola ALEVITECH, me interesa cotizar un proyecto de una solución como la demo de catálogo de comida rápida. (ref. DEMOCATALOGO)",
    );
  });

  it("en inglés", () => {
    expect(texto(enlaceCotizar("management", "gestion", "en"))).toBe(
      "Hi ALEVITECH, I'd like a quote for a project: a solution like the management demo. (ref. DEMOGESTION)",
    );
  });

  it("el enlace al sitio lleva UTM con la demo de origen", () => {
    expect(enlaceSitio("gestion")).toBe(
      "https://alevitech.com/portafolio?utm_source=demo-gestion&utm_medium=banner&utm_campaign=demos",
    );
  });

  it("textos con el aviso pedido", () => {
    expect(TEXTOS.es.aviso).toBe("Estás viendo una demo interactiva de ALEVITECH.");
    expect(TEXTOS.es.cta).toBe("Cotizar una solución similar");
  });
});
