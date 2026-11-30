import { describe, expect, it } from "vitest";
import { buildWhatsAppLink } from "@/config/business";

describe("buildWhatsAppLink", () => {
  it("normaliza el código de origen (mayúsculas, sin tildes ni símbolos)", () => {
    expect(decodeURIComponent(buildWhatsAppLink("Innovación-2"))).toContain("[INNOVACION2]");
  });
});
