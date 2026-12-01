import { cargarArticulos } from "@/lib/blog";
import type { Lang } from "@/lib/i18n";

export type AreaIcono = "agente" | "vision" | "analitica" | "tresd";

export const AREAS: readonly {
  icono: AreaIcono;
  titulo: string;
  texto: string;
  acento: "cian" | "chispa";
}[] = [
  {
    icono: "agente",
    titulo: "Agentes de IA",
    texto:
      "Agentes que razonan, usan herramientas y completan tareas de varios pasos dentro de tus sistemas.",
    acento: "cian",
  },
  {
    icono: "vision",
    titulo: "Visión por computador",
    texto:
      "Reconocimiento de objetos, lectura de documentos e inspección visual con modelos entrenados a tu medida.",
    acento: "cian",
  },
  {
    icono: "analitica",
    titulo: "Analítica en tiempo real",
    texto:
      "Tableros vivos y alertas automáticas para decidir con datos del momento, no del mes pasado.",
    acento: "cian",
  },
  {
    icono: "tresd",
    titulo: "Experiencias 3D",
    texto:
      "Visualizadores 3D interactivos en la web y animación programática para contenido a escala.",
    acento: "chispa",
  },
];

export const AREAS_EN: typeof AREAS = [
  {
    icono: "agente",
    titulo: "AI agents",
    texto: "Agents that reason, use tools and complete multi-step tasks inside your systems.",
    acento: "cian",
  },
  {
    icono: "vision",
    titulo: "Computer vision",
    texto:
      "Object recognition, document reading and visual inspection with models trained for you.",
    acento: "cian",
  },
  {
    icono: "analitica",
    titulo: "Real-time analytics",
    texto: "Live dashboards and automatic alerts to decide with today's data, not last month's.",
    acento: "cian",
  },
  {
    icono: "tresd",
    titulo: "3D experiences",
    texto: "Interactive 3D viewers on the web and programmatic animation for content at scale.",
    acento: "chispa",
  },
];

export function areas(lang: Lang) {
  return lang === "en" ? AREAS_EN : AREAS;
}

/**
 * Artículos del blog para la sección de Innovación. Se leen de content/blog/*.md (spec 002);
 * este export se mantiene para las invariantes protegidas (cada portada existe en /public).
 * Solo para Server Components: usa el sistema de archivos.
 */
export const ARTICULOS = cargarArticulos().map((a) => ({
  slug: a.slug,
  categoria: a.categoria,
  lectura: `${a.minutos} min`,
  titulo: a.titulo,
  resumen: a.resumen,
  imagen: a.portada,
  acento: a.acento,
}));
