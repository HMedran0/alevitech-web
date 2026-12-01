/**
 * <alevitech-demo-banner> — aviso de demo con botón de cotización, reutilizable en todas las demos
 * (spec 009 · 2.2). Web component sin dependencias, con estilos aislados en shadow DOM.
 *
 * Atributos: demo="catálogo de comida rápida" slug="catalogo" lang="es|en"
 *            nota="texto opcional" (p. ej. a dónde llegan los pedidos)
 *            posicion="arriba" (franja al inicio, por defecto) | "flotante" (píldora abajo).
 * Uso: import "../../compartido/banner-demo"; y <alevitech-demo-banner …></alevitech-demo-banner>
 */
import { enlaceCotizar, enlaceSitio, TEXTOS, type Idioma } from "./banner-logica";

const CSS = `
:host{all:initial;display:block;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#E6EDF7}
.b{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px;padding:10px 16px;background:#060A13;border-bottom:1px solid #1E2A44;font-size:14px;line-height:1.35;text-align:center}
.b p{margin:0}.b small{color:#94A3B8;font-size:12.5px}
.marca{font-weight:700;letter-spacing:.02em}.marca span{color:#22D3EE}
a{color:inherit}
.cta{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;background:#22D3EE;color:#060A13;font-weight:700;text-decoration:none}
.cta:focus-visible,.sitio:focus-visible,.x:focus-visible{outline:3px solid #FB923C;outline-offset:2px}
.sitio{font-size:13px;color:#94A3B8;min-height:44px;display:inline-flex;align-items:center}
.x{display:none}
:host([posicion="flotante"]){position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000}
:host([posicion="flotante"]) .b{border:1px solid #1E2A44;border-radius:18px;box-shadow:0 12px 32px rgba(0,0,0,.45);padding:10px 12px 10px 16px;justify-content:space-between;text-align:left;max-width:720px;margin:0 auto}
:host([posicion="flotante"]) .x{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:999px;background:transparent;color:#94A3B8;font-size:22px;cursor:pointer}
:host([oculto]){display:none}
`;

export class AlevitechDemoBanner extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const lang: Idioma = this.getAttribute("lang") === "en" ? "en" : "es";
    const slug = this.getAttribute("slug") ?? "demo";
    const demo = this.getAttribute("demo") ?? slug;
    const t = TEXTOS[lang];
    const clave = `alevitech-banner-oculto:${slug}`;
    try {
      if (this.getAttribute("posicion") === "flotante" && sessionStorage.getItem(clave)) {
        this.setAttribute("oculto", "");
      }
    } catch {
      /* almacenamiento no disponible: el banner se muestra */
    }
    const raiz = this.attachShadow({ mode: "open" });
    const estilo = document.createElement("style");
    estilo.textContent = CSS;
    const caja = document.createElement("div");
    caja.className = "b";
    caja.setAttribute("role", "region");
    caja.setAttribute("aria-label", lang === "en" ? "Demo notice" : "Aviso de demo");

    const p = document.createElement("p");
    p.textContent = t.aviso;
    const nota = this.getAttribute("nota");
    if (nota) {
      const n = document.createElement("small");
      n.textContent = ` ${nota}`;
      p.append(n);
    }
    const cta = document.createElement("a");
    cta.className = "cta";
    cta.href = enlaceCotizar(demo, slug, lang);
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.textContent = t.cta;
    const sitio = document.createElement("a");
    sitio.className = "sitio";
    sitio.href = enlaceSitio(slug, lang);
    sitio.textContent = t.sitio;
    const x = document.createElement("button");
    x.className = "x";
    x.type = "button";
    x.setAttribute("aria-label", t.cerrar);
    x.textContent = "×";
    x.addEventListener("click", () => {
      this.setAttribute("oculto", "");
      try {
        sessionStorage.setItem(clave, "1");
      } catch {
        /* sin almacenamiento: solo se oculta en esta vista */
      }
    });
    caja.append(p, cta, sitio, x);
    raiz.append(estilo, caja);
  }
}

if (typeof customElements !== "undefined" && !customElements.get("alevitech-demo-banner")) {
  customElements.define("alevitech-demo-banner", AlevitechDemoBanner);
}
