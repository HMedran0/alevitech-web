import { describe, expect, it } from "vitest";
import { reescribirRuta } from "../worker/ruta";

describe("worker de activos: segmentos con $ (ADR-008)", () => {
  it("reescribe la ruta con $ literal o codificado", () => {
    const esperado = "/innovacion/blog/x/__next.innovacion.blog._S_d_S_slug.__PAGE__.txt";
    expect(reescribirRuta("/innovacion/blog/x/__next.innovacion.blog.$d$slug.__PAGE__.txt")).toBe(
      esperado,
    );
    expect(
      reescribirRuta("/innovacion/blog/x/__next.innovacion.blog.%24d%24slug.__PAGE__.txt"),
    ).toBe(esperado);
  });

  it("deja pasar las rutas normales y las mal codificadas", () => {
    expect(reescribirRuta("/innovacion/blog/x/__next._tree.txt")).toBeNull();
    expect(reescribirRuta("/%E0%A4%A")).toBeNull();
  });
});
