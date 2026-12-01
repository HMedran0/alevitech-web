import { describe, expect, it } from "vitest";
import { cambiarCantidad, formatoCOP, mensajeWhatsApp, totales, urlWhatsApp, validarPedido, type Linea } from "../src/lib/pedido";

const CFG = { nombre: "Brasa Norte", whatsapp: "573218050211", domicilio: 3000, minimoDomicilio: 15000, demo: true };
const L: Linea[] = [
  { id: "h", nombre: "Hamburguesa clásica", precio: 16000, cantidad: 2 },
  { id: "b", nombre: "Limonada natural", precio: 6000, cantidad: 1 },
];
const DOM = { nombre: "Ana", entrega: { tipo: "domicilio" as const, direccion: "Calle 10 # 5-20", barrio: "Centro" }, pago: "Efectivo" };

describe("carrito", () => {
  it("suma y resta sin bajar de 0 ni pasar de 20", () => {
    let c = cambiarCantidad({}, "h", 1);
    c = cambiarCantidad(c, "h", 1);
    expect(c.h).toBe(2);
    expect(cambiarCantidad(c, "h", -5)).toEqual({});
    expect(cambiarCantidad({}, "h", 99).h).toBe(20);
  });
  it("calcula subtotal, domicilio y total", () => {
    expect(totales(L, "domicilio", CFG)).toMatchObject({ unidades: 3, subtotal: 38000, domicilio: 3000, total: 41000, faltaMinimo: 0 });
    expect(totales(L, "recoger", CFG).total).toBe(38000);
  });
  it("formatea pesos colombianos", () => {
    expect(formatoCOP(41000)).toMatch(/41\.000/);
  });
});

describe("validación", () => {
  it("pide productos, nombre y dirección para domicilio", () => {
    const e = validarPedido([], { ...DOM, nombre: "", entrega: { tipo: "domicilio", direccion: "", barrio: "" } }, CFG);
    expect(Object.keys(e).sort()).toEqual(["barrio", "direccion", "lineas", "minimo", "nombre"]);
  });
  it("avisa cuánto falta para el pedido mínimo de domicilio", () => {
    const e = validarPedido([{ id: "g", nombre: "Gaseosa", precio: 4000, cantidad: 1 }], DOM, CFG);
    expect(e.minimo).toMatch(/11\.000/);
  });
  it("el pago en efectivo debe cubrir el total", () => {
    expect(validarPedido(L, { ...DOM, pagaCon: 20000 }, CFG).pagaCon).toBeDefined();
    expect(validarPedido(L, { ...DOM, pagaCon: 50000 }, CFG)).toEqual({});
  });
});

describe("mensaje de WhatsApp", () => {
  it("incluye productos, totales, entrega y pago, y quita formato inyectado", () => {
    const m = mensajeWhatsApp(L, { ...DOM, nombre: "*Ana*", pagaCon: 50000, notas: "Sin cebolla" }, CFG);
    expect(m).toContain("*Nuevo pedido — Brasa Norte* (demo)");
    expect(m).toContain("2 × Hamburguesa clásica");
    expect(m).toMatch(/\*Total: \$\s?41\.000\*/);
    expect(m).toContain("Calle 10 # 5-20, barrio Centro");
    expect(m).toMatch(/cambio \$\s?9\.000/);
    expect(m).toContain("*Nombre:* Ana");
    expect(m).not.toContain("\n\n\n");
    expect(m).toMatch(/\*Nombre:\* Ana\n🛵/);
  });
  it("arma el enlace wa.me con el texto codificado", () => {
    expect(urlWhatsApp("+57 321 805 0211", "hola mundo")).toBe("https://wa.me/573218050211?text=hola%20mundo");
  });
});
