import { describe, expect, it } from "vitest";
import { SCRIPT } from "../src/components/marca/Preloader";

describe("script en línea del preloader (ADR-004)", () => {
  it("es JavaScript válido", () => {
    expect(() => new Function(SCRIPT)).not.toThrow();
  });

  it("detecta /en y /en/... pero no /enlaces", () => {
    const corre = (pathname: string) => {
      const p = {
        attrs: {} as Record<string, string>,
        setAttribute(k: string, v: string) {
          this.attrs[k] = v;
        },
        querySelectorAll: () => [],
        classList: { add() {}, remove() {} },
      };
      const g = {
        navigator: {},
        document: { readyState: "complete", getElementById: () => p },
        location: { pathname },
        window: { addEventListener() {} },
        setTimeout: () => 0,
        clearTimeout() {},
      };
      new Function(...Object.keys(g), SCRIPT)(...Object.values(g));
      return p.attrs["aria-label"];
    };
    expect(corre("/en")).toBe("Loading");
    expect(corre("/en/services")).toBe("Loading");
    expect(corre("/enlaces")).toBeUndefined();
    expect(corre("/servicios")).toBeUndefined();
  });
});
