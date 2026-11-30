import type { Servicio } from "./servicios";

export type Categoria = Servicio["slug"];

export type Proyecto = {
  slug: string;
  categoria: Categoria;
  etiqueta: string;
  titulo: string;
  /** "[Cliente]" es un marcador: reemplazar por el cliente real con su autorización (H-011). */
  descripcion: string;
  tags: readonly string[];
  imagen: { src: string; alt: string };
  destacado?: boolean;
};

export const PROYECTOS: readonly Proyecto[] = [
  {
    slug: "plataforma-gestion",
    categoria: "medida",
    etiqueta: "Software a la medida · IA",
    titulo: "Plataforma de gestión empresarial",
    descripcion:
      "[Cliente] — cotizaciones, inventario, clientes y reportes en un solo sistema con asistente de IA.",
    tags: ["React", "Node.js", "PostgreSQL"],
    imagen: {
      src: "/images/portafolio/plataforma-gestion.png",
      alt: "Dashboard de gestión empresarial",
    },
    destacado: true,
  },
  {
    slug: "app-movil",
    categoria: "frontend",
    etiqueta: "Frontend · App móvil",
    titulo: "App móvil de operaciones en campo",
    descripcion:
      "[Cliente] — registro de trabajos y fotos sin conexión, sincroniza al volver la señal.",
    tags: ["Flutter", "Offline-first"],
    imagen: { src: "/images/portafolio/app-movil.png", alt: "Dos pantallas de una app móvil" },
  },
  {
    slug: "automatizacion-ia",
    categoria: "ia",
    etiqueta: "Automatización con IA",
    titulo: "Asistente inteligente de atención",
    descripcion:
      "[Cliente] — clasifica solicitudes, responde preguntas frecuentes y escala casos al equipo.",
    tags: ["LLM", "WhatsApp", "n8n"],
    imagen: {
      src: "/images/portafolio/automatizacion-ia.png",
      alt: "Diagrama de un flujo automatizado con IA",
    },
    destacado: true,
  },
  {
    slug: "api-backend",
    categoria: "backend",
    etiqueta: "Backend",
    titulo: "API de integración y pagos",
    descripcion: "[Cliente] — API central que conecta tienda, facturación y pasarela de pagos.",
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
    descripcion: "[Cliente] — pieza 3D de producto en 4K con versiones para redes sociales.",
    tags: ["Blender", "Remotion"],
    imagen: {
      src: "/images/portafolio/motion-3d.png",
      alt: "Escena 3D con cubo y línea de tiempo de animación",
    },
    destacado: true,
  },
  {
    slug: "sitio-web",
    categoria: "frontend",
    etiqueta: "Frontend · Sitio web",
    titulo: "Sitio web corporativo",
    descripcion:
      "[Cliente] — sitio rápido, optimizado para buscadores y con formulario de cotización.",
    tags: ["Next.js", "SEO"],
    imagen: { src: "/images/portafolio/sitio-web.png", alt: "Maqueta de un sitio web corporativo" },
  },
] as const;

export const FILTROS: readonly { valor: Categoria | "todos"; label: string }[] = [
  { valor: "todos", label: "Todos" },
  { valor: "backend", label: "Backend" },
  { valor: "frontend", label: "Frontend" },
  { valor: "ia", label: "Automatización con IA" },
  { valor: "medida", label: "Software a la medida" },
  { valor: "motion", label: "Motion 3D" },
];

/** Lógica pura del filtro (probada en tests/portafolio.test.ts). */
export function filtrarProyectos(
  proyectos: readonly Proyecto[],
  filtro: Categoria | "todos",
): readonly Proyecto[] {
  return filtro === "todos" ? proyectos : proyectos.filter((p) => p.categoria === filtro);
}
