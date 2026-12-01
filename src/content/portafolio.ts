import type { Lang } from "@/lib/i18n";
import { servicios, type ServicioSlug } from "./servicios";

export type Categoria = ServicioSlug;

export type Proyecto = {
  slug: string;
  categoria: Categoria;
  etiqueta: string;
  titulo: string;
  /** Sin nombre del cliente: solo sector y país, salvo autorización expresa (H-011). */
  descripcion: string;
  /** cliente = entregado a un cliente real · demo = demo en vivo · conceptual = propuesta de referencia. */
  tipo: "cliente" | "demo" | "conceptual";
  tags: readonly string[];
  imagen: { src: string; alt: string };
  destacado?: boolean;
  /** Demo o sitio en vivo que el visitante puede abrir. */
  enlace?: { href: string; label: string };
};

/** URL pública de la demo de catálogo (spec 008). */
export const DEMO_CATALOGO_URL = "https://demo-catalogo.alevitech.com";
/** URL pública de la demo de gestión para pymes (spec 009 · 2.1). */
export const DEMO_GESTION_URL = "https://demo-gestion.alevitech.com";

export const PROYECTOS: readonly Proyecto[] = [
  {
    slug: "plataforma-gestion",
    categoria: "medida",
    etiqueta: "Software a la medida · IA",
    titulo: "Plataforma de gestión empresarial",
    descripcion:
      "Empresa de manufactura (Colombia) — Sistema centralizado de cotizaciones, inventario, CRM y reportes automatizados con asistente de IA.",
    tipo: "cliente",
    tags: ["React", "Node.js", "PostgreSQL"],
    imagen: {
      src: "/images/portafolio/plataforma-gestion.png",
      alt: "Dashboard de gestión empresarial",
    },
    destacado: true,
  },
  {
    slug: "demo-catalogo",
    categoria: "tiendas",
    etiqueta: "Tiendas en línea · Demo en vivo",
    titulo: "Catálogo con pedidos por WhatsApp",
    descripcion:
      "Demo de un negocio de comida rápida: el cliente elige productos, ajusta cantidades, escribe su dirección y envía el pedido armado por WhatsApp. Sin registro.",
    tipo: "demo",
    tags: ["Astro", "WebP", "WhatsApp"],
    imagen: {
      src: "/images/portafolio/demo-catalogo.png",
      alt: "Catálogo de comida rápida en un celular",
    },
    destacado: true,
    enlace: { href: DEMO_CATALOGO_URL, label: "Abrir la demo" },
  },
  {
    slug: "demo-gestion",
    categoria: "medida",
    etiqueta: "Software a la medida · Demo en vivo",
    titulo: "Panel de gestión para pymes",
    descripcion:
      "Demo de una metalúrgica: cotizaciones con IVA que descuentan inventario al aprobarse, alertas de stock, indicadores del mes y un asistente que responde preguntas sobre el negocio.",
    tipo: "demo",
    tags: ["Astro", "TypeScript", "Datos simulados"],
    imagen: {
      src: "/images/portafolio/demo-gestion.png",
      alt: "Panel de gestión con indicadores y cotizaciones en un celular",
    },
    enlace: { href: DEMO_GESTION_URL, label: "Abrir la demo" },
  },
  {
    slug: "app-movil",
    categoria: "medida",
    etiqueta: "Software a la medida · App móvil",
    titulo: "App móvil de operaciones en campo",
    descripcion:
      "Para empresas de servicios técnicos — registro de trabajos y fotos sin conexión que se sincroniza al volver la señal.",
    tipo: "conceptual",
    tags: ["Flutter", "Offline-first"],
    imagen: { src: "/images/portafolio/app-movil.png", alt: "Dos pantallas de una app móvil" },
  },
  {
    slug: "automatizacion-ia",
    categoria: "ia",
    etiqueta: "IA y automatización",
    titulo: "Asistente inteligente de atención",
    descripcion:
      "Para equipos de atención al cliente — clasifica solicitudes, responde preguntas frecuentes y escala los casos al equipo.",
    tipo: "conceptual",
    tags: ["LLM", "WhatsApp", "n8n"],
    imagen: {
      src: "/images/portafolio/automatizacion-ia.png",
      alt: "Diagrama de un flujo automatizado con IA",
    },
  },
  {
    slug: "api-backend",
    categoria: "medida",
    etiqueta: "Software a la medida · Integraciones",
    titulo: "API de integración y pagos",
    descripcion:
      "Para tiendas en línea — API central que conecta la tienda, la facturación y la pasarela de pagos.",
    tipo: "conceptual",
    tags: ["Python", "REST", "Docker"],
    imagen: {
      src: "/images/portafolio/api-backend.png",
      alt: "Editor de código y endpoints de una API",
    },
  },
  {
    slug: "motion-3d",
    categoria: "motion",
    etiqueta: "Motion graphics 3D",
    titulo: "Animación 3D de lanzamiento",
    descripcion:
      "Para marcas de consumo masivo — pieza de producto en 4K con render fotorrealista y versiones verticales para campañas en redes sociales.",
    tipo: "conceptual",
    tags: ["Blender", "Remotion"],
    imagen: {
      src: "/images/portafolio/motion-3d.png",
      alt: "Escena 3D con cubo y línea de tiempo de animación",
    },
    destacado: true,
  },
  {
    slug: "sitio-web",
    categoria: "seo",
    etiqueta: "Posicionamiento local (SEO) · Sitio web",
    titulo: "Sitio web corporativo",
    descripcion:
      "Para pymes de servicios — sitio rápido, optimizado para buscadores y con formulario de cotización.",
    tipo: "conceptual",
    tags: ["Next.js", "SEO"],
    imagen: { src: "/images/portafolio/sitio-web.png", alt: "Maqueta de un sitio web corporativo" },
  },
] as const;

const EN: Record<
  string,
  Pick<Proyecto, "etiqueta" | "titulo" | "descripcion"> & { alt: string; label?: string }
> = {
  "plataforma-gestion": {
    etiqueta: "Custom software · AI",
    titulo: "Business management platform",
    descripcion:
      "Manufacturing company (Colombia) — Centralized system for quotes, inventory, CRM and automated reports with an AI assistant.",
    alt: "Business management dashboard",
  },
  "demo-catalogo": {
    etiqueta: "Online stores · Live demo",
    titulo: "Catalog with WhatsApp ordering",
    descripcion:
      "Demo for a fast-food business: customers pick products, adjust quantities, enter their address and send the ready-made order on WhatsApp. No sign-up.",
    alt: "Fast-food catalog on a phone",
    label: "Open the demo",
  },
  "demo-gestion": {
    etiqueta: "Custom software · Live demo",
    titulo: "Management dashboard for SMBs",
    descripcion:
      "Demo for a metalworking shop: quotes with VAT that deduct inventory when approved, stock alerts, monthly KPIs and an assistant that answers questions about the business.",
    alt: "Management dashboard with KPIs and quotes on a phone",
    label: "Open the demo",
  },
  "app-movil": {
    etiqueta: "Custom software · Mobile app",
    titulo: "Field operations mobile app",
    descripcion:
      "For field service companies — logs jobs and photos offline and syncs when the signal returns.",
    alt: "Two screens of a mobile app",
  },
  "automatizacion-ia": {
    etiqueta: "AI and automation",
    titulo: "Smart customer service assistant",
    descripcion:
      "For customer service teams — sorts requests, answers frequent questions and escalates cases to the team.",
    alt: "Diagram of an AI-automated workflow",
  },
  "api-backend": {
    etiqueta: "Custom software · Integrations",
    titulo: "Integration and payments API",
    descripcion:
      "For online stores — a central API connecting the store, invoicing and the payment gateway.",
    alt: "Code editor and API endpoints",
  },
  "motion-3d": {
    etiqueta: "3D motion graphics",
    titulo: "3D launch animation",
    descripcion:
      "For consumer brands — a 4K photorealistic product piece with vertical versions for social media campaigns.",
    alt: "3D scene with a cube and an animation timeline",
  },
  "sitio-web": {
    etiqueta: "Local search (SEO) · Website",
    titulo: "Corporate website",
    descripcion: "For service SMBs — a fast, search-optimized site with a quote request form.",
    alt: "Mockup of a corporate website",
  },
};

export const PROYECTOS_EN: readonly Proyecto[] = PROYECTOS.map((p) => {
  const t = EN[p.slug];
  return {
    ...p,
    etiqueta: t.etiqueta,
    titulo: t.titulo,
    descripcion: t.descripcion,
    imagen: { ...p.imagen, alt: t.alt },
    enlace: p.enlace ? { ...p.enlace, label: t.label ?? p.enlace.label } : undefined,
  };
});

export function proyectos(lang: Lang): readonly Proyecto[] {
  return lang === "en" ? PROYECTOS_EN : PROYECTOS;
}

/** Filtros: "Todos" + solo las líneas que tienen proyectos, en el orden del catálogo (spec 003 · R2.1). */
export function filtros(lang: Lang): readonly { valor: Categoria | "todos"; label: string }[] {
  const usadas = new Set(PROYECTOS.map((p) => p.categoria));
  return [
    { valor: "todos", label: lang === "en" ? "All" : "Todos" },
    ...servicios(lang)
      .filter((s) => usadas.has(s.slug))
      .map((s) => ({ valor: s.slug, label: s.nombre })),
  ];
}

/** Compatibilidad: filtros en español. */
export const FILTROS = filtros("es");

/** Lógica pura del filtro (probada en tests/portafolio.test.ts). */
export function filtrarProyectos(
  lista: readonly Proyecto[],
  filtro: Categoria | "todos",
): readonly Proyecto[] {
  return filtro === "todos" ? lista : lista.filter((p) => p.categoria === filtro);
}
