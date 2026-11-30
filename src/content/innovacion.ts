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

/** Artículos del blog. Sin fecha ni enlace hasta que existan (H-014). */
export const ARTICULOS: readonly {
  categoria: string;
  lectura: string;
  titulo: string;
  resumen: string;
  imagen: string;
  acento: "cian" | "chispa";
}[] = [
  {
    categoria: "Inteligencia artificial",
    lectura: "6 min",
    titulo: "El futuro de la IA en los negocios: de chatbots a agentes",
    resumen: "Qué cambia cuando la IA deja de responder y empieza a ejecutar tareas.",
    imagen: "/images/innovacion/red-neuronal.png",
    acento: "cian",
  },
  {
    categoria: "Datos",
    lectura: "5 min",
    titulo: "Herramientas en tiempo real para pymes",
    resumen: "Cómo un tablero bien diseñado reemplaza diez hojas de cálculo.",
    imagen: "/images/portafolio/plataforma-gestion.png",
    acento: "cian",
  },
  {
    categoria: "Motion 3D",
    lectura: "4 min",
    titulo: "Video 3D programático: animación a escala",
    resumen: "Plantillas 3D que generan cientos de versiones de un mismo video.",
    imagen: "/images/portafolio/motion-3d.png",
    acento: "chispa",
  },
];
