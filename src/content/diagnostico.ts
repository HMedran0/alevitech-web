import type { Lang } from "@/lib/i18n";

/** Textos del diagnóstico en 30 segundos (spec 010). La lógica vive en src/lib/diagnostico.ts. */
export type Sector = "comercio" | "restaurante" | "salud" | "manufactura" | "servicios" | "otro";
export type Necesidad =
  "vender" | "cotizar" | "atender" | "google" | "procesos" | "seguridad" | "presentar";
export type Situacion = "nada" | "excel" | "sistema" | "integrar";

type Opcion<T extends string> = { valor: T; texto: string };

export type TextosDiagnostico = {
  eyebrow: string;
  titulo: string;
  lead: string;
  empezar: string;
  paso: string;
  de: string;
  atras: string;
  reiniciar: string;
  p1: string;
  p2: string;
  p3: string;
  sectores: Opcion<Sector>[];
  necesidades: Opcion<Necesidad>[];
  situaciones: Opcion<Situacion>[];
  resultado: string;
  complemento: string;
  whatsapp: string;
  verServicio: string;
  probarDemo: string;
  aviso: string;
  /** Mensaje de WhatsApp: {servicio} se reemplaza por el nombre del servicio recomendado. */
  mensaje: string;
  lineaSector: string;
  lineaNecesidad: string;
  lineaHoy: string;
};

const ES: TextosDiagnostico = {
  eyebrow: "Diagnóstico en 30 segundos",
  titulo: "¿Qué solución necesita tu negocio?",
  lead: "Responde tres preguntas y te decimos por dónde empezar. Sin registro.",
  empezar: "Empezar diagnóstico",
  paso: "Pregunta",
  de: "de",
  atras: "Atrás",
  reiniciar: "Volver a empezar",
  p1: "¿A qué se dedica tu negocio?",
  p2: "¿Qué te quita más tiempo o dinero hoy?",
  p3: "¿Cómo lo manejas ahora?",
  sectores: [
    { valor: "comercio", texto: "Comercio o tienda" },
    { valor: "restaurante", texto: "Restaurante o comidas" },
    { valor: "salud", texto: "Salud, belleza o servicios profesionales" },
    { valor: "manufactura", texto: "Manufactura o construcción" },
    { valor: "servicios", texto: "Servicio técnico o logística" },
    { valor: "otro", texto: "Otro" },
  ],
  necesidades: [
    { valor: "vender", texto: "Vender en línea y recibir pedidos" },
    { valor: "cotizar", texto: "Cotizar y controlar el inventario" },
    { valor: "atender", texto: "Atender clientes y agendar citas" },
    { valor: "google", texto: "Que me encuentren en Google" },
    { valor: "procesos", texto: "Tareas repetitivas y reportes a mano" },
    { valor: "seguridad", texto: "Proteger mis datos y sistemas" },
    { valor: "presentar", texto: "Presentar mi producto con impacto" },
  ],
  situaciones: [
    { valor: "nada", texto: "Todavía no uso herramientas digitales" },
    { valor: "excel", texto: "Con Excel, cuadernos y WhatsApp" },
    { valor: "sistema", texto: "Tengo un sistema, pero no me sirve" },
    { valor: "integrar", texto: "Tengo software y quiero conectarlo o sumarle IA" },
  ],
  resultado: "Te recomendamos empezar por",
  complemento: "Y para sacarle más provecho",
  whatsapp: "Hablar por WhatsApp",
  verServicio: "Ver el servicio",
  probarDemo: "Probar la demo",
  aviso: "Recomendación orientativa con reglas simples; en la conversación la ajustamos a tu caso.",
  mensaje:
    "Hola ALEVITECH, hice el diagnóstico en su web y me interesa {servicio} para mi negocio.",
  lineaSector: "Sector",
  lineaNecesidad: "Necesidad",
  lineaHoy: "Hoy",
};

const EN: TextosDiagnostico = {
  eyebrow: "30-second assessment",
  titulo: "What does your business need?",
  lead: "Answer three questions and we'll tell you where to start. No sign-up.",
  empezar: "Start the assessment",
  paso: "Question",
  de: "of",
  atras: "Back",
  reiniciar: "Start over",
  p1: "What does your business do?",
  p2: "What costs you the most time or money today?",
  p3: "How do you handle it now?",
  sectores: [
    { valor: "comercio", texto: "Retail or shop" },
    { valor: "restaurante", texto: "Restaurant or food" },
    { valor: "salud", texto: "Health, beauty or professional services" },
    { valor: "manufactura", texto: "Manufacturing or construction" },
    { valor: "servicios", texto: "Repair services or logistics" },
    { valor: "otro", texto: "Other" },
  ],
  necesidades: [
    { valor: "vender", texto: "Selling online and taking orders" },
    { valor: "cotizar", texto: "Quoting and tracking inventory" },
    { valor: "atender", texto: "Serving customers and booking appointments" },
    { valor: "google", texto: "Being found on Google" },
    { valor: "procesos", texto: "Repetitive tasks and manual reports" },
    { valor: "seguridad", texto: "Protecting my data and systems" },
    { valor: "presentar", texto: "Presenting my product with impact" },
  ],
  situaciones: [
    { valor: "nada", texto: "I don't use digital tools yet" },
    { valor: "excel", texto: "With Excel, notebooks and WhatsApp" },
    { valor: "sistema", texto: "I have a system, but it doesn't work for me" },
    { valor: "integrar", texto: "I have software and want to connect it or add AI" },
  ],
  resultado: "We recommend starting with",
  complemento: "And to get more out of it",
  whatsapp: "Chat on WhatsApp",
  verServicio: "See the service",
  probarDemo: "Try the demo",
  aviso: "A guideline based on simple rules; we'll tailor it to your case in the conversation.",
  mensaje:
    "Hi ALEVITECH, I took the assessment on your website and I'm interested in {servicio} for my business.",
  lineaSector: "Industry",
  lineaNecesidad: "Need",
  lineaHoy: "Today",
};

export function textosDiagnostico(lang: Lang): TextosDiagnostico {
  return lang === "en" ? EN : ES;
}
