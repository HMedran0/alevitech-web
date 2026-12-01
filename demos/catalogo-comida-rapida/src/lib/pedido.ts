/** Lógica pura del pedido (sin DOM), probada en tests/pedido.test.ts. */

export type Linea = { id: string; nombre: string; precio: number; cantidad: number };
export type Entrega = { tipo: "domicilio"; direccion: string; barrio: string } | { tipo: "recoger" };
export type DatosPedido = {
  nombre: string;
  telefono?: string;
  entrega: Entrega;
  pago: string;
  pagaCon?: number;
  notas?: string;
};
export type ConfigNegocio = { nombre: string; whatsapp: string; domicilio: number; minimoDomicilio: number; demo?: boolean };

export const MAX_CANTIDAD = 20;

const COP = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
export function formatoCOP(n: number): string {
  return COP.format(n).replace(/ /g, " ");
}

/** Suma o resta unidades de un producto, sin bajar de 0 ni pasar del máximo. Devuelve un carrito nuevo. */
export function cambiarCantidad(carrito: Record<string, number>, id: string, delta: number): Record<string, number> {
  const n = Math.min(MAX_CANTIDAD, Math.max(0, (carrito[id] ?? 0) + delta));
  const nuevo = { ...carrito };
  if (n === 0) delete nuevo[id];
  else nuevo[id] = n;
  return nuevo;
}

export function totales(lineas: Linea[], entrega: Entrega["tipo"], cfg: ConfigNegocio) {
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  const subtotal = lineas.reduce((s, l) => s + l.precio * l.cantidad, 0);
  const domicilio = entrega === "domicilio" && unidades > 0 ? cfg.domicilio : 0;
  const faltaMinimo = entrega === "domicilio" ? Math.max(0, cfg.minimoDomicilio - subtotal) : 0;
  return { unidades, subtotal, domicilio, total: subtotal + domicilio, faltaMinimo };
}

export type ErroresPedido = Partial<Record<"lineas" | "nombre" | "direccion" | "barrio" | "minimo" | "pagaCon", string>>;

export function validarPedido(lineas: Linea[], d: DatosPedido, cfg: ConfigNegocio): ErroresPedido {
  const e: ErroresPedido = {};
  const t = totales(lineas, d.entrega.tipo, cfg);
  if (t.unidades === 0) e.lineas = "Agrega al menos un producto.";
  if (d.nombre.trim().length < 2) e.nombre = "Escribe tu nombre.";
  if (d.entrega.tipo === "domicilio") {
    if (d.entrega.direccion.trim().length < 5) e.direccion = "Escribe la dirección completa.";
    if (d.entrega.barrio.trim().length < 2) e.barrio = "Escribe el barrio.";
    if (t.faltaMinimo > 0) e.minimo = `El domicilio aplica desde ${formatoCOP(cfg.minimoDomicilio)}. Te faltan ${formatoCOP(t.faltaMinimo)}.`;
  }
  if (d.pagaCon !== undefined && d.pagaCon > 0 && d.pagaCon < t.total) e.pagaCon = `Debe ser igual o mayor al total (${formatoCOP(t.total)}).`;
  return e;
}

/** Texto del pedido en formato de WhatsApp (*negrita*). */
export function mensajeWhatsApp(lineas: Linea[], d: DatosPedido, cfg: ConfigNegocio): string {
  const t = totales(lineas, d.entrega.tipo, cfg);
  const limpio = (s: string) => s.replace(/[*_~`]/g, "").trim();
  const filas = lineas.map((l) => `• ${l.cantidad} × ${l.nombre} — ${formatoCOP(l.precio * l.cantidad)}`);
  const entrega =
    d.entrega.tipo === "domicilio"
      ? `🛵 *Domicilio:* ${limpio(d.entrega.direccion)}, barrio ${limpio(d.entrega.barrio)}`
      : "🏪 *Recoge en el local*";
  const partes = [
    `*Nuevo pedido — ${cfg.nombre}*${cfg.demo ? " (demo)" : ""}`,
    "",
    `👤 *Nombre:* ${limpio(d.nombre)}`,
    d.telefono?.trim() ? `📞 *Teléfono:* ${limpio(d.telefono)}` : null,
    entrega,
    "",
    "🧾 *Pedido:*",
    ...filas,
    "",
    `Subtotal: ${formatoCOP(t.subtotal)}`,
    d.entrega.tipo === "domicilio" ? `Domicilio: ${formatoCOP(t.domicilio)}` : null,
    `*Total: ${formatoCOP(t.total)}*`,
    "",
    `💵 *Pago:* ${limpio(d.pago)}${d.pagaCon ? ` · paga con ${formatoCOP(d.pagaCon)} (cambio ${formatoCOP(d.pagaCon - t.total)})` : ""}`,
    d.notas?.trim() ? `📝 *Notas:* ${limpio(d.notas)}` : null,
  ];
  // null = línea omitida; "" = separador intencional
  return partes
    .filter((p): p is string => p !== null)
    .join("\n")
    .trim();
}

export function urlWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;
}
