/**
 * Lógica pura de la demo de gestión (spec 009 · 2.1): cotizaciones, inventario, indicadores y el
 * asistente de consulta. Sin DOM ni almacenamiento: todo recibe y devuelve un `Estado` nuevo.
 */
import {
  CLIENTES_SEMILLA,
  COTIZACIONES_SEMILLA,
  EMPRESA,
  PRODUCTOS_SEMILLA,
  VENTAS_MESES_ANTERIORES,
} from "../data/semilla";

export type Estado = "borrador" | "enviada" | "aprobada" | "vencida";

export type Producto = {
  id: string;
  nombre: string;
  unidad: string;
  precio: number;
  stock: number;
  minimo: number;
  servicio?: boolean;
};
export type Cliente = { id: string; nombre: string; ciudad: string };
export type Item = { producto: string; cantidad: number };
export type Cotizacion = {
  id: string;
  cliente: string;
  fecha: string;
  vence: string;
  estado: Estado;
  items: Item[];
  /** Fecha de aprobación: las ventas del mes se cuentan por esta fecha. */
  aprobada?: string;
};
export type Datos = {
  productos: Producto[];
  clientes: Cliente[];
  cotizaciones: Cotizacion[];
  consecutivo: number;
};

const DIA = 86_400_000;
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** Fecha local de Bogotá (UTC-5, sin horario de verano) en formato AAAA-MM-DD. */
export function fechaISO(d: Date): string {
  return new Date(d.getTime() - 5 * 3_600_000).toISOString().slice(0, 10);
}
const sumarDias = (iso: string, dias: number) =>
  fechaISO(new Date(Date.parse(`${iso}T12:00:00-05:00`) + dias * DIA));

export function formatoCOP(n: number): string {
  const s = Math.round(Math.abs(n))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${n < 0 ? "-" : ""}$ ${s}`;
}

export function crearEstadoInicial(hoy: Date): Datos {
  const h = fechaISO(hoy);
  const cotizaciones = COTIZACIONES_SEMILLA.map((c) => {
    const fecha = sumarDias(h, -c.hace);
    return {
      id: c.id,
      cliente: c.cliente,
      fecha,
      vence: sumarDias(fecha, EMPRESA.vigencia),
      estado: c.estado,
      items: c.items.map(([producto, cantidad]) => ({ producto, cantidad })),
    };
  });
  const max = Math.max(...cotizaciones.map((c) => Number(c.id.slice(4))));
  return actualizarVencidas(
    {
      productos: PRODUCTOS_SEMILLA.map((p) => ({ ...p })),
      clientes: CLIENTES_SEMILLA.map((c) => ({ ...c })),
      cotizaciones,
      consecutivo: max + 1,
    },
    hoy,
  );
}

const producto = (d: Datos, id: string) => d.productos.find((p) => p.id === id);
const cliente = (d: Datos, id: string) => d.clientes.find((c) => c.id === id);

export function totalesCotizacion(c: Pick<Cotizacion, "items">, d: Datos) {
  const subtotal = c.items.reduce((s, i) => s + (producto(d, i.producto)?.precio ?? 0) * i.cantidad, 0);
  const iva = Math.round(subtotal * EMPRESA.iva);
  return { subtotal, iva, total: subtotal + iva };
}

export type ErroresCotizacion = { cliente?: string; items?: string };

export function validarCotizacion(b: { cliente: string; items: Item[] }): ErroresCotizacion {
  const e: ErroresCotizacion = {};
  if (!b.cliente) e.cliente = "Elige un cliente.";
  if (b.items.length === 0) e.items = "Agrega al menos un producto.";
  else if (b.items.some((i) => !Number.isInteger(i.cantidad) || i.cantidad <= 0))
    e.items = "Las cantidades deben ser mayores que cero.";
  return e;
}

export function crearCotizacion(d: Datos, b: { cliente: string; items: Item[] }, hoy: Date) {
  const id = `COT-${String(d.consecutivo).padStart(4, "0")}`;
  const fecha = fechaISO(hoy);
  const nueva: Cotizacion = {
    id,
    cliente: b.cliente,
    fecha,
    vence: sumarDias(fecha, EMPRESA.vigencia),
    estado: "enviada",
    items: b.items.map((i) => ({ ...i })),
  };
  return { id, estado: { ...d, cotizaciones: [nueva, ...d.cotizaciones], consecutivo: d.consecutivo + 1 } };
}

export function aprobarCotizacion(
  d: Datos,
  id: string,
  hoy: Date = new Date(),
): { estado: Datos } | { error: string } {
  const c = d.cotizaciones.find((x) => x.id === id);
  if (!c) return { error: "No existe esa cotización." };
  if (c.estado === "aprobada") return { error: "Ya estaba aprobada." };
  const faltantes = c.items
    .map((i) => ({ i, p: producto(d, i.producto) }))
    .filter(({ i, p }) => p && !p.servicio && p.stock < i.cantidad)
    .map(({ i, p }) => `${p!.nombre} (hay ${p!.stock}, se necesitan ${i.cantidad})`);
  if (faltantes.length) return { error: `Falta inventario: ${faltantes.join("; ")}.` };
  const productos = d.productos.map((p) => {
    if (p.servicio) return p;
    const usado = c.items.filter((i) => i.producto === p.id).reduce((s, i) => s + i.cantidad, 0);
    return usado ? { ...p, stock: p.stock - usado } : p;
  });
  const cotizaciones = d.cotizaciones.map((x) => (x.id === id ? { ...x, estado: "aprobada" as const, aprobada: fechaISO(hoy) } : x));
  return { estado: { ...d, productos, cotizaciones } };
}

export function ajustarStock(d: Datos, id: string, delta: number): Datos {
  return {
    ...d,
    productos: d.productos.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)),
  };
}

export function actualizarVencidas(d: Datos, hoy: Date): Datos {
  const h = fechaISO(hoy);
  return {
    ...d,
    cotizaciones: d.cotizaciones.map((c) =>
      (c.estado === "enviada" || c.estado === "borrador") && c.vence < h ? { ...c, estado: "vencida" } : c,
    ),
  };
}

export const bajoMinimo = (productos: Producto[]) => productos.filter((p) => !p.servicio && p.stock < p.minimo);

export function porVencer(d: Datos, hoy: Date, dias = 3): Cotizacion[] {
  const h = fechaISO(hoy);
  const limite = sumarDias(h, dias);
  return d.cotizaciones.filter((c) => c.estado === "enviada" && c.vence >= h && c.vence <= limite);
}

export function kpis(d: Datos, hoy: Date) {
  const mes = fechaISO(hoy).slice(0, 7);
  const aprobadas = d.cotizaciones.filter((c) => c.estado === "aprobada");
  const ventasMes = aprobadas
    .filter((c) => (c.aprobada ?? c.fecha).startsWith(mes))
    .reduce((s, c) => s + totalesCotizacion(c, d).subtotal, 0);
  const abiertasLista = d.cotizaciones.filter((c) => c.estado === "enviada" || c.estado === "borrador");
  const decididas = d.cotizaciones.filter((c) => c.estado !== "borrador").length;
  return {
    ventasMes,
    abiertas: abiertasLista.length,
    valorAbiertas: abiertasLista.reduce((s, c) => s + totalesCotizacion(c, d).subtotal, 0),
    tasaCierre: decididas ? Math.round((aprobadas.length / decididas) * 100) : 0,
    alertas: bajoMinimo(d.productos).length,
  };
}

/** Ventas aprobadas (sin IVA) de los últimos 6 meses, terminando en el actual. */
export function ventasPorMes(d: Datos, hoy: Date): { mes: string; valor: number }[] {
  const [y, m] = fechaISO(hoy).split("-").map(Number);
  return Array.from({ length: 6 }, (_, k) => {
    const idx = (m - 1 - (5 - k) + 24) % 12;
    const anio = y - (m - 1 - (5 - k) < 0 ? 1 : 0);
    const clave = `${anio}-${String(idx + 1).padStart(2, "0")}`;
    const base = k < 5 ? (VENTAS_MESES_ANTERIORES[k] ?? 0) : 0;
    const calc = d.cotizaciones
      .filter((c) => c.estado === "aprobada" && (c.aprobada ?? c.fecha).startsWith(clave))
      .reduce((s, c) => s + totalesCotizacion(c, d).subtotal, 0);
    return { mes: MESES[idx], valor: base + calc };
  });
}

export function mensajeCotizacion(d: Datos, id: string): string {
  const c = d.cotizaciones.find((x) => x.id === id);
  if (!c) return "";
  const t = totalesCotizacion(c, d);
  const lineas = c.items.map((i) => {
    const p = producto(d, i.producto);
    return `• ${i.cantidad} × ${p?.nombre ?? i.producto} — ${formatoCOP((p?.precio ?? 0) * i.cantidad)}`;
  });
  return [
    `*Cotización ${c.id} — ${EMPRESA.nombre}* (demo)`,
    `Cliente: ${cliente(d, c.cliente)?.nombre ?? ""}`,
    `Válida hasta: ${c.vence}`,
    "",
    ...lineas,
    "",
    `Subtotal: ${formatoCOP(t.subtotal)}`,
    `IVA 19 %: ${formatoCOP(t.iva)}`,
    `*Total: ${formatoCOP(t.total)}*`,
  ].join("\n");
}

/* ---------------- Asistente de consulta ----------------
 * Responde con reglas sobre los datos de la demo (no usa un modelo de IA). En un proyecto real,
 * las mismas consultas se resuelven con un modelo conectado a la base de datos del cliente. */

export const SUGERENCIAS = [
  "¿Qué productos están por agotarse?",
  "¿Cuánto vendimos este mes?",
  "¿Qué cotizaciones vencen pronto?",
  "¿Quién es mi mejor cliente?",
  "¿Qué producto se cotiza más?",
] as const;

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export function responder(pregunta: string, d: Datos, hoy: Date): { texto: string } {
  const q = norm(pregunta);
  if (/agot|stock|inventario|minimo|reponer|comprar/.test(q)) {
    const b = bajoMinimo(d.productos);
    if (!b.length) return { texto: "Todo el inventario está por encima del mínimo. 👌" };
    const lista = b.map((p) => `• ${p.nombre}: ${p.stock} ${p.unidad} (mínimo ${p.minimo})`).join("\n");
    return { texto: `${b.length} productos están por debajo del mínimo:\n${lista}\nTe sugiero pedirlos esta semana.` };
  }
  if (/vend|venta|factur|ingres/.test(q)) {
    const k = kpis(d, hoy);
    const serie = ventasPorMes(d, hoy);
    const prev = serie[4].valor;
    return {
      texto: `Este mes llevas ${formatoCOP(k.ventasMes)} en ventas aprobadas (sin IVA). El mes pasado cerraste en ${formatoCOP(prev)}. Hay ${k.abiertas} cotizaciones abiertas por ${formatoCOP(k.valorAbiertas)}.`,
    };
  }
  if (/venc|seguimiento|pendiente|abierta|llamar/.test(q)) {
    const pv = porVencer(d, hoy);
    if (!pv.length) return { texto: "Ninguna cotización enviada vence en los próximos 3 días." };
    const lista = pv
      .map((c) => `• ${c.id} — ${cliente(d, c.cliente)?.nombre} — vence ${c.vence} — ${formatoCOP(totalesCotizacion(c, d).total)}`)
      .join("\n");
    return { texto: `Estas cotizaciones vencen en los próximos 3 días; conviene hacerles seguimiento:\n${lista}` };
  }
  if (/cliente/.test(q)) {
    const totales = new Map<string, number>();
    for (const c of d.cotizaciones.filter((x) => x.estado === "aprobada"))
      totales.set(c.cliente, (totales.get(c.cliente) ?? 0) + totalesCotizacion(c, d).subtotal);
    const top = [...totales.entries()].sort((a, b) => b[1] - a[1])[0];
    if (!top) return { texto: "Aún no hay cotizaciones aprobadas." };
    return { texto: `Tu mejor cliente es ${cliente(d, top[0])?.nombre}, con ${formatoCOP(top[1])} en cotizaciones aprobadas.` };
  }
  if (/producto|cotiza mas|mas cotizado|mas pedido/.test(q)) {
    const cuenta = new Map<string, number>();
    for (const c of d.cotizaciones)
      for (const i of c.items) cuenta.set(i.producto, (cuenta.get(i.producto) ?? 0) + i.cantidad);
    const top = [...cuenta.entries()]
      .filter(([pid]) => producto(d, pid) && !producto(d, pid)!.servicio)
      .sort((a, b) => b[1] - a[1])[0];
    if (!top) return { texto: "Aún no hay productos cotizados." };
    const [id, n] = top;
    const p = producto(d, id)!;
    return { texto: `El producto más cotizado es ${p.nombre}: ${n} ${p.unidad} en ${d.cotizaciones.length} cotizaciones.` };
  }
  return {
    texto: `Puedo responder preguntas sobre inventario, ventas, cotizaciones y clientes. Prueba con:\n${SUGERENCIAS.map((s) => `• ${s}`).join("\n")}`,
  };
}

/** Valida la forma mínima de los datos guardados en el navegador; si no cuadra, se usa la semilla. */
export function esDatosValidos(x: unknown): x is Datos {
  const d = x as Datos;
  return (
    !!d &&
    Array.isArray(d.productos) &&
    Array.isArray(d.clientes) &&
    Array.isArray(d.cotizaciones) &&
    typeof d.consecutivo === "number" &&
    d.cotizaciones.every((c) => typeof c.id === "string" && Array.isArray(c.items))
  );
}
