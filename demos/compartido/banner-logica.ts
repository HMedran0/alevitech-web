/**
 * Lógica pura del banner de conversión de las demos (spec 009 · 2.2). Sin DOM, con pruebas.
 */
export const WHATSAPP_ALEVITECH = "573218050211";

export type Idioma = "es" | "en";

export const TEXTOS = {
  es: {
    aviso: "Estás viendo una demo interactiva de ALEVITECH.",
    cta: "Cotizar una solución similar",
    sitio: "Ver ALEVITECH",
    cerrar: "Ocultar aviso",
  },
  en: {
    aviso: "You're viewing an interactive ALEVITECH demo.",
    cta: "Get a quote for something similar",
    sitio: "Visit ALEVITECH",
    cerrar: "Hide notice",
  },
} as const;

function codigo(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

/** Enlace de WhatsApp con el mismo formato que el sitio (src/config/business.ts). */
export function enlaceCotizar(demo: string, slug: string, lang: Idioma = "es"): string {
  const frase =
    lang === "en"
      ? `Hi ALEVITECH, I'd like a quote for a project: a solution like the ${demo} demo.`
      : `Hola ALEVITECH, me interesa cotizar un proyecto de una solución como la demo de ${demo}.`;
  const texto = `${frase} (ref. DEMO${codigo(slug)})`;
  return `https://wa.me/${WHATSAPP_ALEVITECH}?text=${encodeURIComponent(texto)}`;
}

export function enlaceSitio(slug: string, lang: Idioma = "es"): string {
  const ruta = lang === "en" ? "/en/portfolio" : "/portafolio";
  const q = new URLSearchParams({
    utm_source: `demo-${slug}`,
    utm_medium: "banner",
    utm_campaign: "demos",
  });
  return `https://alevitech.com${ruta}?${q.toString()}`;
}
