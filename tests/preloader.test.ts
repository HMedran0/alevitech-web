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

  describe("solo aparece si la carga es lenta (spec 009)", () => {
    function simular(readyState: string) {
      const clases = new Set<string>();
      const timers: { fn: () => void; ms: number }[] = [];
      const oyentes: Record<string, () => void> = {};
      const p = {
        setAttribute() {},
        querySelectorAll: () => [],
        classList: {
          add: (...c: string[]) => c.forEach((x) => clases.add(x)),
          remove: (...c: string[]) => c.forEach((x) => clases.delete(x)),
        },
      };
      const g = {
        navigator: {},
        document: {
          readyState,
          getElementById: () => p,
          addEventListener: (ev: string, fn: () => void) => (oyentes[ev] = fn),
        },
        location: { pathname: "/" },
        window: { addEventListener() {} },
        setTimeout: (fn: () => void, ms: number) => timers.push({ fn, ms }),
        clearTimeout() {},
      };
      new Function(...Object.keys(g), SCRIPT)(...Object.values(g));
      return { clases, timers, oyentes };
    }

    it("no programa nada si el documento ya está listo", () => {
      expect(simular("interactive").timers).toHaveLength(0);
    });

    it("espera 2,5 s antes de mostrarse y se oculta al estar listo el DOM", () => {
      const { clases, timers, oyentes } = simular("loading");
      expect(timers.map((x) => x.ms)).toContain(2500);
      oyentes.DOMContentLoaded();
      timers.find((x) => x.ms === 2500)!.fn();
      expect(clases.has("on")).toBe(false);
    });

    it("se muestra si a los 2,5 s el documento sigue cargando", () => {
      const { clases, timers } = simular("loading");
      timers.find((x) => x.ms === 2500)!.fn();
      expect(clases.has("on")).toBe(true);
    });
  });
});
