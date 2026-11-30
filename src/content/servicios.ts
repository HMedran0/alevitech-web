export type Servicio = {
  slug: "backend" | "frontend" | "ia" | "medida" | "motion";
  numero: string;
  nombre: string;
  titulo: string;
  resumen: string;
  descripcion: string;
  entregables: readonly string[];
  tecnologias: readonly string[];
  imagen: { src: string; alt: string };
  acento: "cian" | "chispa";
};

export const SERVICIOS: readonly Servicio[] = [
  {
    slug: "backend",
    numero: "01",
    nombre: "Backend robusto",
    titulo: "Backend robusto y escalable",
    resumen: "APIs, bases de datos y arquitectura escalable para sistemas exigentes.",
    descripcion:
      "Construimos el motor de tu sistema: APIs seguras, bases de datos bien modeladas e integraciones con los servicios que ya usas.",
    entregables: [
      "APIs REST y GraphQL",
      "Modelado de bases de datos",
      "Autenticación y roles",
      "Integraciones y pasarelas de pago",
      "Despliegue en la nube",
      "Monitoreo y pruebas automáticas",
    ],
    tecnologias: ["Node.js", "Python", "PostgreSQL", "Docker"],
    imagen: {
      src: "/images/servicios/backend.png",
      alt: "Servidores y base de datos en vista isométrica",
    },
    acento: "cian",
  },
  {
    slug: "frontend",
    numero: "02",
    nombre: "Frontend intuitivo",
    titulo: "Frontend intuitivo y moderno",
    resumen: "Interfaces web y móviles rápidas, accesibles y fáciles de usar.",
    descripcion:
      "Interfaces que se entienden a la primera, cargan rápido y funcionan en cualquier pantalla, del celular al monitor de la oficina.",
    entregables: [
      "Diseño UX/UI y prototipos",
      "Sitios web y landing pages",
      "Aplicaciones web (PWA)",
      "Apps móviles",
      "Accesibilidad y rendimiento",
      "SEO técnico",
    ],
    tecnologias: ["React", "Next.js", "Flutter", "Tailwind"],
    imagen: {
      src: "/images/servicios/frontend.png",
      alt: "Capas de interfaz de usuario en vista isométrica",
    },
    acento: "cian",
  },
  {
    slug: "ia",
    numero: "03",
    nombre: "Automatización con IA",
    titulo: "IA que trabaja por tu equipo",
    resumen: "Agentes, asistentes y flujos inteligentes que ahorran horas de trabajo.",
    descripcion:
      "Identificamos las tareas repetitivas de tu operación y las automatizamos con modelos de lenguaje, agentes y flujos conectados a tus datos.",
    entregables: [
      "Asistentes y chatbots",
      "Agentes de IA para procesos",
      "Extracción de datos de documentos",
      "Clasificación y visión por computador",
      "Reportes generados automáticamente",
      "Integración con WhatsApp y correo",
    ],
    tecnologias: ["LLMs", "RAG", "MCP", "n8n"],
    imagen: { src: "/images/servicios/ia.png", alt: "Chip de IA conectado a una red neuronal" },
    acento: "cian",
  },
  {
    slug: "medida",
    numero: "04",
    nombre: "Software a la medida",
    titulo: "Software hecho para tu forma de trabajar",
    resumen: "Soluciones diseñadas para tus procesos, no al revés.",
    descripcion:
      "Cuando ninguna herramienta del mercado encaja, construimos la tuya: CRM, ERP, cotizadores o plataformas verticales pensadas para tu industria.",
    entregables: [
      "Levantamiento de requisitos",
      "Arquitectura modular",
      "CRM y gestión comercial",
      "Inventarios y cotizaciones",
      "Modo sin conexión",
      "Capacitación y soporte",
    ],
    tecnologias: [],
    imagen: {
      src: "/images/servicios/software-medida.png",
      alt: "Bloques modulares ensamblándose",
    },
    acento: "cian",
  },
  {
    slug: "motion",
    numero: "05",
    nombre: "Motion graphics 3D",
    titulo: "Motion graphics personalizados en 3D",
    resumen: "Animaciones personalizadas de alta calidad para marca y producto.",
    descripcion:
      "Animaciones de alta calidad que explican, venden y emocionan: presentaciones de producto, explicativos, intros de marca y contenido para redes.",
    entregables: [
      "Guion y storyboard",
      "Modelado y render 3D",
      "Animación de logotipos",
      "Videos explicativos",
      "Formatos para redes sociales",
      "Entrega en 4K",
    ],
    tecnologias: ["Blender", "Remotion", "After Effects"],
    imagen: {
      src: "/images/servicios/motion-3d.png",
      alt: "Cubo 3D con línea de tiempo de animación",
    },
    acento: "chispa",
  },
] as const;

export const PROCESO = [
  {
    n: "01",
    titulo: "Descubrimiento",
    texto: "Entendemos tu negocio, tus usuarios y el problema a resolver.",
  },
  {
    n: "02",
    titulo: "Diseño y arquitectura",
    texto: "Prototipos navegables y una arquitectura técnica clara antes de construir.",
  },
  {
    n: "03",
    titulo: "Desarrollo iterativo",
    texto: "Entregas cortas y demostrables, con pruebas desde el primer día.",
  },
  {
    n: "04",
    titulo: "Lanzamiento y soporte",
    texto: "Publicamos, medimos y seguimos mejorando contigo.",
  },
] as const;
