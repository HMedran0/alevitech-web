import { describe, expect, it } from "vitest";
import { buildWhatsAppLink } from "@/config/business";

const texto = (url: string) => decodeURIComponent(new URL(url).searchParams.get("text") ?? "");

describe("buildWhatsAppLink (spec 009 · 3.3)", () => {
  it("apunta al WhatsApp de la empresa", () => {
    expect(buildWhatsAppLink("inicio")).toMatch(/^https:\/\/wa\.me\/573218050211\?text=/);
  });

  it("normaliza el código de origen (mayúsculas, sin tildes ni símbolos)", () => {
    expect(texto(buildWhatsAppLink("Innovación-2"))).toContain("(ref. INNOVACION2)");
  });

  it("dice qué se quiere cotizar cuando el botón tiene contexto", () => {
    expect(texto(buildWhatsAppLink("servicios", { tema: "Ciberseguridad" }))).toBe(
      "Hola ALEVITECH, me interesa cotizar un proyecto de Ciberseguridad. (ref. SERVICIOS)",
    );
    expect(texto(buildWhatsAppLink("inicio"))).toBe(
      "Hola ALEVITECH, me interesa cotizar un proyecto. (ref. INICIO)",
    );
  });

  it("en inglés y con texto adicional", () => {
    expect(
      texto(buildWhatsAppLink("portfolio", { tema: "Online stores", lang: "en", extra: "Hi!" })),
    ).toBe("Hi ALEVITECH, I'd like a quote for a project: Online stores. (ref. PORTFOLIO)\nHi!");
  });

  it("permite una frase propia (diagnóstico)", () => {
    expect(
      texto(
        buildWhatsAppLink("diagnostico", {
          frase: "Hola, hice el diagnóstico.",
          extra: "Sector: X",
        }),
      ),
    ).toBe("Hola, hice el diagnóstico. (ref. DIAGNOSTICO)\nSector: X");
  });
});
