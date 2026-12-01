import { describe, expect, it } from "vitest";
import { textosDiagnostico } from "@/content/diagnostico";
import { servicios } from "@/content/servicios";
import { diagnosticar } from "@/lib/diagnostico";

describe("diagnóstico en 30 segundos (spec 010)", () => {
  it("restaurante que quiere vender en línea → tiendas + demo de catálogo", () => {
    expect(
      diagnosticar({ sector: "restaurante", necesidad: "vender", situacion: "excel" }),
    ).toEqual({
      principal: "tiendas",
      complemento: "medida",
      demo: { url: "https://demo-catalogo.alevitech.com", nombre: "catalogo" },
    });
  });

  it("manufactura que cotiza en Excel → software a la medida + IA + demo de gestión", () => {
    expect(
      diagnosticar({ sector: "manufactura", necesidad: "cotizar", situacion: "excel" }),
    ).toEqual({
      principal: "medida",
      complemento: "ia",
      demo: { url: "https://demo-gestion.alevitech.com", nombre: "gestion" },
    });
  });

  it("sin herramientas digitales → el complemento es consultoría", () => {
    const d = diagnosticar({ sector: "salud", necesidad: "google", situacion: "nada" });
    expect(d).toEqual({ principal: "seo", complemento: "consultoria", demo: undefined });
  });

  it("nunca repite el servicio principal como complemento (todas las combinaciones)", () => {
    const T = textosDiagnostico("es");
    const slugs = new Set(servicios("es").map((s) => s.slug));
    for (const s of T.sectores)
      for (const n of T.necesidades)
        for (const x of T.situaciones) {
          const d = diagnosticar({ sector: s.valor, necesidad: n.valor, situacion: x.valor });
          expect(d.complemento).not.toBe(d.principal);
          expect(slugs.has(d.principal) && slugs.has(d.complemento)).toBe(true);
        }
  });

  it("paridad de opciones entre idiomas", () => {
    const es = textosDiagnostico("es");
    const en = textosDiagnostico("en");
    for (const k of ["sectores", "necesidades", "situaciones"] as const)
      expect(en[k].map((o) => o.valor)).toEqual(es[k].map((o) => o.valor));
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
  });
});
