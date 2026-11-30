import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "@/lib/seo";

describe("buildPageMetadata", () => {
  it("el título es absoluto para que la plantilla del layout no repita ' | ALEVITECH'", () => {
    const m = buildPageMetadata({ title: "Servicios", description: "d", path: "/servicios" });
    expect(m.title).toEqual({ absolute: "Servicios | ALEVITECH" });
  });
});
