import { describe, expect, it } from "vitest";
import {
  actualizarVencidas,
  ajustarStock,
  aprobarCotizacion,
  bajoMinimo,
  crearCotizacion,
  crearEstadoInicial,
  esDatosValidos,
  formatoCOP,
  kpis,
  mensajeCotizacion,
  porVencer,
  responder,
  totalesCotizacion,
  validarCotizacion,
  ventasPorMes,
} from "../src/lib/gestion";

const HOY = new Date("2026-12-01T12:00:00-05:00");
const nuevo = () => crearEstadoInicial(HOY);

describe("estado inicial", () => {
  it("fechas relativas a hoy y vigencia de 15 días", () => {
    const e = nuevo();
    const c = e.cotizaciones.find((x) => x.id === "COT-0148")!;
    expect(c.fecha).toBe("2026-11-29");
    expect(c.vence).toBe("2026-12-14");
    expect(e.consecutivo).toBe(150);
  });
});

describe("cotizaciones", () => {
  it("calcula subtotal, IVA 19 % y total", () => {
    const e = nuevo();
    const t = totalesCotizacion({ items: [{ producto: "lam-18", cantidad: 2 }] }, e);
    expect(t).toEqual({ subtotal: 372_000, iva: 70_680, total: 442_680 });
  });

  it("valida cliente e ítems", () => {
    expect(validarCotizacion({ cliente: "", items: [] })).toEqual({
      cliente: "Elige un cliente.",
      items: "Agrega al menos un producto.",
    });
    expect(validarCotizacion({ cliente: "c1", items: [{ producto: "x", cantidad: 0 }] })).toEqual({
      items: "Las cantidades deben ser mayores que cero.",
    });
  });

  it("crea con consecutivo, estado enviada y vencimiento", () => {
    const { estado, id } = crearCotizacion(
      nuevo(),
      { cliente: "c2", items: [{ producto: "bis-3", cantidad: 10 }] },
      HOY,
    );
    expect(id).toBe("COT-0150");
    const c = estado.cotizaciones[0];
    expect(c).toMatchObject({ id: "COT-0150", estado: "enviada", fecha: "2026-12-01", vence: "2026-12-16" });
    expect(estado.consecutivo).toBe(151);
  });

  it("aprobar descuenta inventario (no los servicios)", () => {
    const r = aprobarCotizacion(nuevo(), "COT-0148");
    if ("error" in r) throw new Error(r.error);
    const lam = r.estado.productos.find((p) => p.id === "lam-18")!;
    const mo = r.estado.productos.find((p) => p.id === "mo-inst")!;
    expect(lam.stock).toBe(30);
    expect(mo.stock).toBe(999);
    expect(r.estado.cotizaciones.find((c) => c.id === "COT-0148")!.estado).toBe("aprobada");
  });

  it("no aprueba si falta inventario y dice qué falta", () => {
    const r = aprobarCotizacion(nuevo(), "COT-0147");
    expect(r).toEqual({ error: 'Falta inventario: Tubo cuadrado 2" cal. 16 (hay 18, se necesitan 30).' });
  });

  it("marca vencidas las enviadas fuera de vigencia", () => {
    const e = actualizarVencidas(nuevo(), new Date("2026-12-20T12:00:00-05:00"));
    expect(e.cotizaciones.find((c) => c.id === "COT-0148")!.estado).toBe("vencida");
    expect(e.cotizaciones.find((c) => c.id === "COT-0146")!.estado).toBe("aprobada");
  });

  it("lista las que vencen en los próximos 3 días", () => {
    expect(porVencer(nuevo(), HOY).map((c) => c.id)).toEqual(["COT-0144"]);
  });

  it("arma el mensaje para compartir por WhatsApp", () => {
    const m = mensajeCotizacion(nuevo(), "COT-0145");
    expect(m).toContain("*Cotización COT-0145 — Metalúrgica Andina* (demo)");
    expect(m).toContain("Cliente: Cliente de ejemplo (persona)");
    expect(m).toMatch(/\*Total: \$ [\d.]+\*/);
  });
});

describe("robustez", () => {
  it("las ventas del mes cuentan por fecha de aprobación", () => {
    const r = aprobarCotizacion(nuevo(), "COT-0148", HOY);
    if ("error" in r) throw new Error(r.error);
    expect(kpis(r.estado, HOY).ventasMes).toBeGreaterThan(1_038_000);
  });

  it("el asistente no falla sin productos cotizados", () => {
    const e = { ...nuevo(), cotizaciones: [] };
    expect(responder("¿qué producto se cotiza más?", e, HOY).texto).toBe("Aún no hay productos cotizados.");
  });

  it("descarta datos guardados con forma inválida", () => {
    expect(esDatosValidos({ productos: [] })).toBe(false);
    expect(esDatosValidos(nuevo())).toBe(true);
  });
});

describe("inventario", () => {
  it("detecta productos bajo el mínimo", () => {
    expect(bajoMinimo(nuevo().productos).map((p) => p.id)).toEqual(["tub-2", "pin-anti", "cer-seg"]);
  });

  it("ajusta stock sin bajar de cero", () => {
    const e = ajustarStock(nuevo(), "cer-seg", -50);
    expect(e.productos.find((p) => p.id === "cer-seg")!.stock).toBe(0);
  });
});

describe("indicadores", () => {
  it("ventas del mes, oportunidades abiertas y tasa de cierre", () => {
    const k = kpis(nuevo(), HOY);
    expect(k.ventasMes).toBe(1_038_000); // solo COT-0149 es de este mes
    expect(k.abiertas).toBe(4);
    expect(k.tasaCierre).toBe(50); // 4 aprobadas de 8 enviadas (sin borradores)
    expect(k.alertas).toBe(3);
  });

  it("serie de 6 meses terminando en el actual", () => {
    const s = ventasPorMes(nuevo(), HOY);
    expect(s).toHaveLength(6);
    expect(s[5].mes).toBe("dic");
    expect(s[4].mes).toBe("nov");
    expect(s[4].valor).toBeGreaterThan(26_800_000);
  });

  it("formato de pesos colombianos", () => {
    expect(formatoCOP(1_234_500)).toBe("$ 1.234.500");
  });
});

describe("asistente de consulta", () => {
  const e = nuevo();
  it("responde qué productos están por agotarse", () => {
    const r = responder("¿Qué productos están por agotarse?", e, HOY);
    expect(r.texto).toContain("3 productos están por debajo del mínimo");
    expect(r.texto).toContain("Pintura anticorrosiva gris");
  });

  it("responde cuánto se vendió", () => {
    expect(responder("cuánto vendimos este mes", e, HOY).texto).toMatch(/^Este mes llevas \$ 1\.038\.000 en ventas aprobadas/);
  });

  it("responde qué cotizaciones hay que seguir", () => {
    expect(responder("¿qué cotizaciones vencen pronto?", e, HOY).texto).toContain("COT-0144");
  });

  it("responde el mejor cliente", () => {
    expect(responder("¿quién es mi mejor cliente?", e, HOY).texto).toContain("Constructora Ejemplo S.A.S.");
  });

  it("si no entiende, sugiere preguntas", () => {
    const r = responder("hola", e, HOY);
    expect(r.texto).toContain("Puedo responder");
  });
});
