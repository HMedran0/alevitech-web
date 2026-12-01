import { describe, expect, it } from "vitest";
import cargarImagen from "../src/lib/image-loader";

describe("loader de imágenes del export estático", () => {
  it("lleva PNG y JPG a la variante .webp del ancho inmediato superior", () => {
    expect(cargarImagen({ src: "/images/hero/hero-a-3d.png", width: 700 })).toBe(
      "/_img/images/hero/hero-a-3d-828.webp",
    );
    expect(cargarImagen({ src: "/images/a.jpg", width: 256 })).toBe("/_img/images/a-256.webp");
  });

  it("usa el ancho máximo cuando se pide uno mayor", () => {
    expect(cargarImagen({ src: "/images/a.png", width: 3840 })).toBe("/_img/images/a-1920.webp");
  });

  it("deja pasar SVG y rutas fuera de /images", () => {
    expect(cargarImagen({ src: "/images/marca/logo.svg", width: 640 })).toBe(
      "/images/marca/logo.svg",
    );
    expect(cargarImagen({ src: "/icon.svg", width: 640 })).toBe("/icon.svg");
  });
});
