/**
 * ÚNICA fuente de datos de la empresa (spec 004). Datos confirmados por el Director el 2026-11-30;
 * teléfono y WhatsApp corporativos desde el 2026-12-30.
 * No inventar datos: si falta uno, se deja vacío y la interfaz lo oculta.
 */
export const BUSINESS = {
  name: "ALEVITECH",
  legalName: "ALEVITECH",
  domain: "alevitech.com",
  tagline: "Soluciones tech integrales para tu negocio",
  taglineEn: "End-to-end tech solutions for your business",
  description:
    "Desarrollo de software, inteligencia artificial y contenido digital 3D para empresas que quieren crecer con tecnología.",
  /** Reenvío gratuito a la bandeja del Director con Cloudflare Email Routing (docs/specs/004-datos-dominio). */
  email: "contacto@alevitech.com",
  phoneDisplay: "+57 310 670 5599",
  /** Formato internacional sin "+" ni espacios, para wa.me y tel:. */
  whatsapp: "573106705599",
  /** Sin oficina física por ahora: solo el país (decisión del Director). */
  address: "Colombia",
  addressEn: "Colombia",
  city: "Colombia",
  countryCode: "CO",
  /** Sin horario publicado todavía; vacío = no se muestra. */
  hours: "",
  social: {
    linkedin: "",
    instagram: "",
    youtube: "",
    github: "",
  },
} as const;

type OpcionesWhatsApp = {
  /** Qué quiere cotizar el visitante: un servicio, una demo o un proyecto del portafolio. */
  tema?: string;
  /** Texto adicional en una línea aparte (p. ej. el resumen del formulario). */
  extra?: string;
  /** Reemplaza la frase de apertura (p. ej. el mensaje del diagnóstico). */
  frase?: string;
  lang?: "es" | "en";
};

/**
 * Enlace de WhatsApp con mensaje prellenado según el botón pulsado y un código de origen
 * (ref.) para medir de dónde llegan las conversaciones (spec 009 · 3.3).
 */
export function buildWhatsAppLink(origen: string, opciones: OpcionesWhatsApp = {}): string {
  const { tema, extra, frase: propia, lang = "es" } = opciones;
  const code = origen
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  const frase =
    propia ??
    (lang === "en"
      ? tema
        ? `Hi ALEVITECH, I'd like a quote for a project: ${tema}.`
        : "Hi ALEVITECH, I'd like a quote for a project."
      : tema
        ? `Hola ALEVITECH, me interesa cotizar un proyecto de ${tema}.`
        : "Hola ALEVITECH, me interesa cotizar un proyecto.");
  const text = `${frase} (ref. ${code})${extra ? `\n${extra}` : ""}`;
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}
