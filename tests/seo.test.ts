import { describe, expect, it } from "vitest";
import { buildPageMetadata, metaRuta, serializarJsonLd } from "@/lib/seo";

describe("buildPageMetadata", () => {
  it("el título es absoluto para que la plantilla del layout no repita ' | ALEVITECH'", () => {
    const m = buildPageMetadata({ title: "Servicios", description: "d", path: "/servicios" });
    expect(m.title).toEqual({ absolute: "Servicios | ALEVITECH" });
  });

  it("incluye hreflang para ambos idiomas y x-default (spec 006)", () => {
    const m = metaRuta("servicios", "en", { title: "Services", description: "d" });
    const langs = m.alternates?.languages as Record<string, string>;
    expect(langs["es-CO"]).toMatch(/\/servicios$/);
    expect(langs.en).toMatch(/\/en\/services$/);
    expect(langs["x-default"]).toMatch(/\/servicios$/);
    expect(String(m.alternates?.canonical)).toMatch(/\/en\/services$/);
  });

  it("serializarJsonLd neutraliza '<' para no cerrar el <script>", () => {
    expect(serializarJsonLd({ a: "</script><script>alert(1)</script>" })).not.toContain(
      "</script>",
    );
  });
});
