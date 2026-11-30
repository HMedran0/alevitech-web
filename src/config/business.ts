/**
 * ÚNICA fuente de datos de la empresa. Los valores entre corchetes son pendientes del Director
 * (ver docs/BACKLOG.md, H-010). No inventar datos: si falta uno, se deja el marcador.
 */
export const BUSINESS = {
  name: "ALEVITECH",
  tagline: "Soluciones tech integrales para tu negocio",
  description:
    "Desarrollo de software, inteligencia artificial y contenido digital 3D para empresas que quieren crecer con tecnología.",
  email: "[correo@alevitech.com]",
  phoneDisplay: "[+57 300 000 0000]",
  /** Número en formato internacional sin "+" ni espacios, para wa.me. Vacío = pendiente. */
  whatsapp: "",
  address: "[Dirección, ciudad, Colombia]",
  city: "[Ciudad, Colombia]",
  hours: "[Lunes a viernes, 8:00 a. m. – 6:00 p. m.]",
  social: {
    linkedin: "",
    instagram: "",
    youtube: "",
    github: "",
  },
} as const;

/** Enlace de WhatsApp con mensaje prellenado y un código de origen para medir conversiones. */
export function buildWhatsAppLink(origen: string, extra?: string): string {
  const code = origen
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  const text = `Hola ALEVITECH, quiero información sobre un proyecto [${code}]${extra ? ` ${extra}` : ""}`;
  const base = BUSINESS.whatsapp ? `https://wa.me/${BUSINESS.whatsapp}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
