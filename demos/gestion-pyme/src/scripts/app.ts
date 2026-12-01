import "../../../compartido/banner-demo";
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
  type Cotizacion,
  type Datos,
  type Item,
} from "../lib/gestion";

const CLAVE = "demo-gestion:datos:v1";
const hoy = () => new Date();
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** Crea un elemento con texto seguro (sin innerHTML con datos). */
function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<Record<string, string>> = {},
  ...hijos: (Node | string | null | false)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v !== undefined) el.setAttribute(k, v);
  for (const c of hijos) if (c) el.append(c);
  return el;
}

function cargar(): Datos {
  try {
    const guardado = localStorage.getItem(CLAVE);
    const d: unknown = guardado ? JSON.parse(guardado) : null;
    if (esDatosValidos(d)) return actualizarVencidas(d, hoy());
  } catch {
    /* datos dañados o almacenamiento bloqueado: se usa la semilla */
  }
  return crearEstadoInicial(hoy());
}

let datos = cargar();
function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch {
    /* sin almacenamiento: la demo sigue funcionando en memoria */
  }
}

let tToast = 0;
function avisar(texto: string) {
  const t = $("toast");
  t.textContent = texto;
  t.classList.add("on");
  clearTimeout(tToast);
  tToast = window.setTimeout(() => t.classList.remove("on"), 3200);
}

const nombreCliente = (id: string) => datos.clientes.find((c) => c.id === id)?.nombre ?? "";
const ESTADOS: Record<Cotizacion["estado"], string> = {
  borrador: "Borrador",
  enviada: "Enviada",
  aprobada: "Aprobada",
  vencida: "Vencida",
};

/* ---------------- Resumen ---------------- */
function renderResumen() {
  const k = kpis(datos, hoy());
  const kpi = (etq: string, valor: string, nota: string, alerta = false) =>
    h("div", { class: `kpi${alerta ? " alerta" : ""}` }, h("span", {}, etq), h("strong", {}, valor), h("small", {}, nota));
  $("kpis").replaceChildren(
    kpi("Ventas del mes", formatoCOP(k.ventasMes), "aprobadas este mes, sin IVA"),
    kpi("Cotizaciones abiertas", String(k.abiertas), formatoCOP(k.valorAbiertas)),
    kpi("Tasa de cierre", `${k.tasaCierre} %`, "de las cotizaciones emitidas"),
    kpi("Alertas de inventario", String(k.alertas), "bajo el mínimo", k.alertas > 0),
  );

  const serie = ventasPorMes(datos, hoy());
  const max = Math.max(...serie.map((s) => s.valor), 1);
  const graf = $("grafica");
  graf.setAttribute(
    "aria-label",
    `Ventas por mes: ${serie.map((s) => `${s.mes} ${formatoCOP(s.valor)}`).join(", ")}`,
  );
  graf.replaceChildren(
    ...serie.map((s, i) => {
      const barra = h("i", { style: `height:${Math.max(4, (s.valor / max) * 100)}%` });
      return h(
        "div",
        { class: `barra${i === serie.length - 1 ? " actual" : ""}` },
        h("b", {}, `${(s.valor / 1e6).toFixed(1)} M`),
        barra,
        s.mes,
      );
    }),
  );

  const items: HTMLElement[] = [];
  for (const c of porVencer(datos, hoy()))
    items.push(
      h(
        "li",
        { class: "item" },
        h("div", { class: "item-top" }, h("span", {}, `⏰ ${c.id} vence el ${c.vence}`), h("strong", {}, formatoCOP(totalesCotizacion(c, datos).total))),
        h("p", { class: "meta" }, `${nombreCliente(c.cliente)} · hazle seguimiento`),
      ),
    );
  for (const p of bajoMinimo(datos.productos))
    items.push(
      h(
        "li",
        { class: "item" },
        h("div", { class: "item-top" }, h("span", {}, `📦 ${p.nombre}`), h("strong", {}, `${p.stock} / ${p.minimo}`)),
        h("p", { class: "meta" }, `Bajo el mínimo · ${p.unidad}`),
      ),
    );
  if (!items.length) items.push(h("li", { class: "item" }, "Todo al día. 👌"));
  $("atencion").replaceChildren(...items);
}

/* ---------------- Cotizaciones ---------------- */
let filtro = "todas";
function renderCotizaciones() {
  const visibles = datos.cotizaciones.filter((c) =>
    filtro === "todas" ? true : filtro === "abiertas" ? c.estado === "enviada" || c.estado === "borrador" : c.estado === filtro,
  );
  $("lista-cot").replaceChildren(
    ...(visibles.length
      ? visibles.map((c) => {
          const t = totalesCotizacion(c, datos);
          const acciones = h("div", { class: "acciones" });
          if (c.estado === "enviada" || c.estado === "borrador") {
            const ok = h("button", { type: "button", class: "btn-ok" }, "Aprobar");
            ok.addEventListener("click", () => {
              const r = aprobarCotizacion(datos, c.id, hoy());
              if ("error" in r) return avisar(r.error);
              datos = r.estado;
              guardar();
              renderTodo();
              avisar(`${c.id} aprobada · inventario actualizado`);
            });
            acciones.append(ok);
          }
          const wa = h(
            "a",
            {
              class: "btn-sec",
              href: `https://wa.me/?text=${encodeURIComponent(mensajeCotizacion(datos, c.id))}`,
              target: "_blank",
              rel: "noopener noreferrer",
              style: "display:inline-flex;align-items:center;text-decoration:none",
            },
            "Compartir por WhatsApp",
          );
          acciones.append(wa);
          const detalle = h(
            "details",
            {},
            h("summary", {}, "Ver detalle"),
            h(
              "ul",
              {},
              ...c.items.map((i) => {
                const p = datos.productos.find((x) => x.id === i.producto);
                return h("li", {}, `${i.cantidad} × ${p?.nombre ?? i.producto} — ${formatoCOP((p?.precio ?? 0) * i.cantidad)}`);
              }),
              h("li", {}, `IVA 19 %: ${formatoCOP(t.iva)}`),
            ),
          );
          return h(
            "li",
            { class: "item" },
            h("div", { class: "item-top" }, h("span", {}, h("b", {}, c.id), " · ", h("span", { class: `estado ${c.estado}` }, ESTADOS[c.estado])), h("strong", {}, formatoCOP(t.total))),
            h("p", { class: "meta" }, `${nombreCliente(c.cliente)} · ${c.fecha} · vence ${c.vence}`),
            detalle,
            acciones,
          );
        })
      : [h("li", { class: "item" }, "No hay cotizaciones con este filtro.")]),
  );
}

$("filtros").addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest("button");
  if (!b) return;
  filtro = b.dataset.f ?? "todas";
  for (const x of $("filtros").querySelectorAll("button")) x.setAttribute("aria-pressed", String(x === b));
  renderCotizaciones();
});

/* Nueva cotización */
const dlg = $<HTMLDialogElement>("dlg-nueva");
let lineas: Item[] = [];
function opcionesProductos(sel: string) {
  return datos.productos.map((p) => {
    const o = h("option", { value: p.id }, `${p.nombre} — ${formatoCOP(p.precio)}/${p.unidad}`);
    if (p.id === sel) o.selected = true;
    return o;
  });
}
function renderLineas() {
  $("lineas").replaceChildren(
    ...lineas.map((l, i) => {
      const s = h("select", { "aria-label": `Producto ${i + 1}` }, ...opcionesProductos(l.producto));
      s.addEventListener("change", () => {
        lineas[i].producto = s.value;
        renderTotalesNueva();
      });
      const n = h("input", { type: "number", inputmode: "numeric", min: "1", max: "9999", value: String(l.cantidad), "aria-label": `Cantidad ${i + 1}` });
      n.addEventListener("input", () => {
        lineas[i].cantidad = Math.min(9999, Math.max(0, Math.floor(Number(n.value) || 0)));
        renderTotalesNueva();
      });
      const x = h("button", { type: "button", class: "paso", "aria-label": `Quitar producto ${i + 1}` }, "×");
      x.addEventListener("click", () => {
        lineas.splice(i, 1);
        renderLineas();
      });
      return h("li", {}, s, n, x);
    }),
  );
  renderTotalesNueva();
}
function renderTotalesNueva() {
  const t = totalesCotizacion({ items: lineas }, datos);
  $("totales-nueva").replaceChildren(
    h("dt", {}, "Subtotal"), h("dd", {}, formatoCOP(t.subtotal)),
    h("dt", {}, "IVA 19 %"), h("dd", {}, formatoCOP(t.iva)),
    h("dt", { class: "total" }, "Total"), h("dd", { class: "total" }, formatoCOP(t.total)),
  );
}
$("nueva").addEventListener("click", () => {
  const sel = $<HTMLSelectElement>("cliente");
  sel.replaceChildren(h("option", { value: "" }, "Elige un cliente"), ...datos.clientes.map((c) => h("option", { value: c.id }, `${c.nombre} · ${c.ciudad}`)));
  lineas = [{ producto: datos.productos[0].id, cantidad: 1 }];
  $("err-cliente").textContent = "";
  $("err-items").textContent = "";
  renderLineas();
  dlg.showModal();
});
$("cliente").addEventListener("change", () => ($("err-cliente").textContent = ""));
$("agregar").addEventListener("click", () => {
  lineas.push({ producto: datos.productos[0].id, cantidad: 1 });
  renderLineas();
});
$("cerrar-nueva").addEventListener("click", () => dlg.close());
$("form-nueva").addEventListener("submit", (e) => {
  e.preventDefault();
  const borrador = { cliente: $<HTMLSelectElement>("cliente").value, items: lineas };
  const err = validarCotizacion(borrador);
  $("err-cliente").textContent = err.cliente ?? "";
  $("err-items").textContent = err.items ?? "";
  if (err.cliente || err.items) return;
  const r = crearCotizacion(datos, borrador, hoy());
  datos = r.estado;
  guardar();
  dlg.close();
  filtro = "todas";
  for (const x of $("filtros").querySelectorAll("button")) x.setAttribute("aria-pressed", String(x.getAttribute("data-f") === "todas"));
  renderTodo();
  avisar(`${r.id} creada por ${formatoCOP(totalesCotizacion(r.estado.cotizaciones[0], datos).total)}`);
});

/* ---------------- Inventario ---------------- */
function renderInventario() {
  const solo = $<HTMLInputElement>("solo-bajo").checked;
  const bajos = new Set(bajoMinimo(datos.productos).map((p) => p.id));
  const lista = datos.productos.filter((p) => !p.servicio && (!solo || bajos.has(p.id)));
  $("lista-inv").replaceChildren(
    ...lista.map((p) => {
      const bajo = bajos.has(p.id);
      const out = h("output", { "aria-live": "polite" }, String(p.stock));
      const paso = (delta: number, etq: string) => {
        const b = h("button", { type: "button", class: "paso", "aria-label": `${etq} 1 ${p.unidad} de ${p.nombre}` }, delta > 0 ? "+" : "−");
        b.addEventListener("click", () => {
          datos = ajustarStock(datos, p.id, delta);
          guardar();
          renderTodo();
        });
        return b;
      };
      const pct = Math.min(100, (p.stock / Math.max(1, p.minimo * 2)) * 100);
      return h(
        "li",
        { class: "item" },
        h("div", { class: "item-top" }, h("span", {}, h("b", {}, p.nombre)), h("div", { class: "pasos" }, paso(-1, "Restar"), out, paso(1, "Sumar"))),
        h("p", { class: "meta" }, `${p.unidad} · mínimo ${p.minimo} · ${formatoCOP(p.precio)}${bajo ? " · ⚠️ bajo el mínimo" : ""}`),
        h("div", { class: `stock${bajo ? " bajo" : ""}` }, h("i", { style: `width:${pct}%` })),
      );
    }),
  );
}
$("solo-bajo").addEventListener("change", renderInventario);

/* ---------------- Asistente ---------------- */
function preguntar(texto: string) {
  const q = texto.trim().slice(0, 200);
  if (!q) return;
  const chat = $("chat");
  chat.append(h("p", { class: "msg yo" }, q));
  chat.append(h("p", { class: "msg bot" }, responder(q, datos, hoy()).texto));
  chat.lastElementChild?.scrollIntoView({ block: "nearest" });
}
$("sugerencias").addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest("button");
  if (b) preguntar(b.textContent ?? "");
});
$("preguntar").addEventListener("submit", (e) => {
  e.preventDefault();
  const i = $<HTMLInputElement>("pregunta");
  preguntar(i.value);
  i.value = "";
});

/* ---------------- Navegación y reinicio ---------------- */
const PANELES = ["resumen", "cotizaciones", "inventario", "asistente"];
function mostrar() {
  const id = PANELES.includes(location.hash.slice(1)) ? location.hash.slice(1) : "resumen";
  for (const p of PANELES) $(p).hidden = p !== id;
  for (const a of document.querySelectorAll<HTMLAnchorElement>(".tabs a")) {
    if (a.dataset.tab === id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
}
window.addEventListener("hashchange", () => {
  mostrar();
  window.scrollTo({ top: 0 });
});

$("reiniciar").addEventListener("click", () => {
  datos = crearEstadoInicial(hoy());
  guardar();
  $("chat").replaceChildren();
  renderTodo();
  avisar("Datos de ejemplo restablecidos");
});

function renderTodo() {
  renderResumen();
  renderCotizaciones();
  renderInventario();
}
renderTodo();
mostrar();
