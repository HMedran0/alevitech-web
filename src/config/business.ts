/**
 * ÚNICA fuente de datos de la empresa (spec 004). Datos confirmados por el Director el 2026-11-30.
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
  phoneDisplay: "+57 321 805 0211",
  /** Formato internacional sin "+" ni espacios, para wa.me y tel:. */
  whatsapp: "573218050211",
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

/** Enlace de WhatsApp con mensaje prellenado y un código de origen para medir conversiones. */
export function buildWhatsAppLink(
  origen: string,
  extra?: string,
  lang: "es" | "en" = "es",
): string {
  const code = origen
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  const saludo =
    lang === "en"
      ? "Hi ALEVITECH, I'd like information about a project"
      : "Hola ALEVITECH, quiero información sobre un proyecto";
  const text = `${saludo} [${code}]${extra ? ` ${extra}` : ""}`;
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}
