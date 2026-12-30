import "../../../compartido/banner-demo";
import { cambiarCantidad, formatoCOP, mensajeWhatsApp, totales, urlWhatsApp, validarPedido, type DatosPedido, type Linea } from "../lib/pedido";

type Datos = {
  negocio: { nombre: string; whatsapp: string; domicilio: number; minimoDomicilio: number; demo: boolean; abre: number; cierra: number };
  productos: { id: string; nombre: string; precio: number }[];
};

const datos: Datos = JSON.parse(document.getElementById("datos")!.textContent!);
const cfg = datos.negocio;
const porId = new Map(datos.productos.map((p) => [p.id, p]));
const CLAVE = "demo-catalogo:carrito";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const hoja = $<HTMLDialogElement>("#hoja");
const form = $<HTMLFormElement>("#form");

function leerCarrito(): Record<string, number> {
  try {
    const raw = JSON.parse(localStorage.getItem(CLAVE) ?? "{}") as Record<string, unknown>;
    const limpio: Record<string, number> = {};
    for (const [id, n] of Object.entries(raw)) if (porId.has(id) && Number.isInteger(n) && (n as number) > 0) limpio[id] = Math.min(20, n as number);
    return limpio;
  } catch {
    return {};
  }
}
let carrito = leerCarrito();

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(carrito));
  } catch {
    /* sin almacenamiento: el carrito vive solo en esta visita */
  }
}

function lineas(): Linea[] {
  return Object.entries(carrito).map(([id, cantidad]) => ({ ...porId.get(id)!, cantidad }));
}

function entregaActual(): "domicilio" | "recoger" {
  return (form.elements.namedItem("entrega") as RadioNodeList).value === "recoger" ? "recoger" : "domicilio";
}

function stepper(id: string, n: number, nombre: string): HTMLElement {
  const s = document.createElement("span");
  s.className = "stepper";
  const menos = document.createElement("button");
  menos.type = "button";
  menos.dataset.accion = "menos";
  menos.dataset.id = id;
  menos.setAttribute("aria-label", `Quitar una unidad de ${nombre}`);
  menos.textContent = "−";
  const out = document.createElement("output");
  out.textContent = String(n);
  out.setAttribute("aria-label", `${n} en el pedido`);
  const mas = document.createElement("button");
  mas.type = "button";
  mas.dataset.accion = "mas";
  mas.dataset.id = id;
  mas.setAttribute("aria-label", `Agregar otra unidad de ${nombre}`);
  mas.textContent = "+";
  s.append(menos, out, mas);
  return s;
}

function pintar() {
  // Controles en cada tarjeta
  for (const cont of document.querySelectorAll<HTMLElement>("[data-controles]")) {
    const id = cont.dataset.controles!;
    const n = carrito[id] ?? 0;
    const nombre = porId.get(id)!.nombre;
    cont.replaceChildren();
    if (n === 0) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "agregar";
      b.dataset.accion = "mas";
      b.dataset.id = id;
      b.setAttribute("aria-label", `Agregar ${nombre}`);
      b.textContent = "Agregar";
      cont.append(b);
    } else cont.append(stepper(id, n, nombre));
  }
  // Barra inferior
  const ls = lineas();
  const t = totales(ls, entregaActual(), cfg);
  $("#barra").hidden = t.unidades === 0;
  $("#barra-unidades").textContent = String(t.unidades);
  $("#barra-total").textContent = formatoCOP(t.subtotal);
  // Hoja del pedido
  const ul = $("#lineas");
  ul.replaceChildren(
    ...ls.map((l) => {
      const li = document.createElement("li");
      li.className = "linea";
      const info = document.createElement("div");
      const n = document.createElement("div");
      n.className = "n";
      n.textContent = l.nombre;
      const s = document.createElement("div");
      s.className = "s";
      s.textContent = `${formatoCOP(l.precio)} c/u · ${formatoCOP(l.precio * l.cantidad)}`;
      info.append(n, s);
      li.append(info, stepper(l.id, l.cantidad, l.nombre));
      return li;
    }),
  );
  $("#vacio").hidden = ls.length > 0;
  const dom = entregaActual() === "domicilio";
  for (const el of document.querySelectorAll<HTMLElement>(".si-domicilio")) el.hidden = !dom;
  const pago = (form.elements.namedItem("pago") as RadioNodeList).value;
  $(".si-efectivo").hidden = pago !== "Efectivo";
  $("#t-subtotal").textContent = formatoCOP(t.subtotal);
  $("#t-domicilio").textContent = formatoCOP(t.domicilio);
  $("#t-total").textContent = formatoCOP(t.total);
  $("#vista-mensaje").textContent = mensajeWhatsApp(ls, leerFormulario(), cfg);
}

function leerFormulario(): DatosPedido {
  const v = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
  const pago = (form.elements.namedItem("pago") as RadioNodeList).value;
  const pagaCon = Number(v("pagaCon")) || undefined;
  return {
    nombre: v("nombre"),
    telefono: v("telefono"),
    entrega: entregaActual() === "domicilio" ? { tipo: "domicilio", direccion: v("direccion"), barrio: v("barrio") } : { tipo: "recoger" },
    pago,
    pagaCon: pago === "Efectivo" ? pagaCon : undefined,
    notas: v("notas"),
  };
}

document.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-accion]");
  if (!b) return;
  carrito = cambiarCantidad(carrito, b.dataset.id!, b.dataset.accion === "mas" ? 1 : -1);
  guardar();
  pintar();
  if (navigator.vibrate) navigator.vibrate(10);
});

$("#abrir").addEventListener("click", () => {
  pintar();
  hoja.showModal();
});
$("#cerrar").addEventListener("click", () => hoja.close());
hoja.addEventListener("click", (e) => {
  if (e.target === hoja) hoja.close();
});
form.addEventListener("input", pintar);
form.addEventListener("change", pintar);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = leerFormulario();
  const ls = lineas();
  const errores = validarPedido(ls, d, cfg);
  for (const el of form.querySelectorAll<HTMLElement>("[data-error]")) el.textContent = errores[el.dataset.error as keyof typeof errores] ?? "";
  for (const n of ["nombre", "direccion", "barrio", "pagaCon"]) {
    const input = form.elements.namedItem(n) as HTMLInputElement | null;
    input?.setAttribute("aria-invalid", String(Boolean(errores[n as keyof typeof errores])));
  }
  if (Object.keys(errores).length > 0) {
    form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    return;
  }
  window.location.href = urlWhatsApp(cfg.whatsapp, mensajeWhatsApp(ls, d, cfg));
});

// Estado abierto/cerrado con la hora de Colombia
(() => {
  const hora = Number(new Intl.DateTimeFormat("es-CO", { hour: "numeric", hourCycle: "h23", timeZone: "America/Bogota" }).format(new Date()));
  const abierto = hora >= cfg.abre && hora < cfg.cierra;
  const el = $("#estado");
  el.classList.add(abierto ? "abierto" : "cerrado");
  el.textContent = `${abierto ? "● Abierto ahora" : "● Cerrado ahora · recibimos pedidos programados"}`;
})();

// Categoría activa al desplazarse
const enlaces = [...document.querySelectorAll<HTMLAnchorElement>(".cat")];
const franja = $(".cats ul");
// Mueve solo la franja horizontal. scrollIntoView aquí también desplazaba la página: la franja es
// sticky y queda dentro del scroll-padding-top, así que el navegador «corregía» hacia arriba.
const centrarEnFranja = (a: HTMLElement) => {
  const f = franja.getBoundingClientRect();
  const r = a.getBoundingClientRect();
  franja.scrollBy({ left: r.left + r.width / 2 - (f.left + f.width / 2) });
};
const obs = new IntersectionObserver(
  (entradas) => {
    for (const en of entradas) {
      if (!en.isIntersecting) continue;
      for (const a of enlaces) {
        const activa = a.dataset.cat === en.target.id;
        a.classList.toggle("activa", activa);
        if (activa) centrarEnFranja(a);
      }
    }
  },
  { rootMargin: "-40% 0px -55% 0px" },
);
for (const s of document.querySelectorAll("section.categoria")) obs.observe(s);

pintar();
