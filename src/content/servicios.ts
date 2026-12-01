import type { Lang } from "@/lib/i18n";

export type ServicioSlug =
  "medida" | "ia" | "tiendas" | "seo" | "saas" | "ciberseguridad" | "consultoria" | "motion";

export type Servicio = {
  slug: ServicioSlug;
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

const IMG = {
  medida: "/images/servicios/software-medida.png",
  ia: "/images/servicios/ia.png",
  tiendas: "/images/servicios/tiendas-en-linea.png",
  seo: "/images/servicios/seo-local.png",
  saas: "/images/servicios/saas.png",
  ciberseguridad: "/images/servicios/ciberseguridad.png",
  consultoria: "/images/servicios/consultoria.png",
  motion: "/images/servicios/motion-3d.png",
} as const;

/** Las 8 líneas de servicio (spec 003). El orden es el de la web. */
export const SERVICIOS: readonly Servicio[] = [
  {
    slug: "medida",
    numero: "01",
    nombre: "Software a la medida",
    titulo: "Software hecho para tu forma de trabajar",
    resumen: "Aplicaciones web, móviles y sistemas de gestión adaptados a cada negocio.",
    descripcion:
      "Creamos aplicaciones web, móviles y sistemas de gestión pensados para tus procesos, no al revés: desde la base de datos y las APIs hasta interfaces que tu equipo entiende a la primera.",
    entregables: [
      "Aplicaciones web y móviles",
      "Sistemas de gestión: CRM, ERP, inventarios y cotizaciones",
      "APIs, bases de datos e integraciones",
      "Funcionamiento sin conexión cuando hace falta",
      "Diseño UX/UI y prototipos",
      "Despliegue, capacitación y soporte",
    ],
    tecnologias: ["Next.js", "React", "Node.js", "NestJS", "PostgreSQL", "Flutter"],
    imagen: { src: IMG.medida, alt: "Bloques modulares ensamblándose en vista isométrica" },
    acento: "cian",
  },
  {
    slug: "ia",
    numero: "02",
    nombre: "IA y automatización",
    titulo: "Inteligencia artificial que trabaja por tu equipo",
    resumen: "Agentes, asistentes y flujos automáticos que ahorran horas de trabajo repetitivo.",
    descripcion:
      "Construimos e implementamos soluciones de IA conectadas a tus datos: asistentes que responden con la información real de tu negocio, agentes que ejecutan tareas y automatizaciones que eliminan la digitación manual.",
    entregables: [
      "Asistentes y chatbots con tus datos",
      "Agentes de IA para procesos",
      "Automatización de tareas repetitivas (RPA)",
      "Extracción de datos de documentos",
      "Clasificación y visión por computador",
      "Integración con WhatsApp y correo",
    ],
    tecnologias: ["LLMs", "RAG", "MCP", "n8n"],
    imagen: { src: IMG.ia, alt: "Chip de IA conectado a una red neuronal" },
    acento: "cian",
  },
  {
    slug: "tiendas",
    numero: "03",
    nombre: "Tiendas en línea",
    titulo: "Vende en línea, también desde el celular",
    resumen: "Diseño e integración de plataformas de venta digital y pasarelas de pago.",
    descripcion:
      "Diseñamos e integramos tu tienda en línea: catálogo, carrito, pagos y pedidos. Desde un catálogo con pedidos por WhatsApp hasta una tienda completa con pasarela de pago.",
    entregables: [
      "Catálogos digitales con pedido por WhatsApp",
      "Tiendas en línea con carrito y checkout",
      "Integración de pasarelas de pago",
      "Gestión de productos, inventario y pedidos",
      "Diseño pensado primero para el celular",
      "Medición de visitas y ventas",
    ],
    tecnologias: ["Next.js", "Astro", "Shopify", "Pasarelas de pago"],
    imagen: { src: IMG.tiendas, alt: "Tienda con toldo, bolsa de compras y tarjeta de pago" },
    acento: "chispa",
  },
  {
    slug: "seo",
    numero: "04",
    nombre: "Posicionamiento local (SEO)",
    titulo: "Que te encuentren en Google sin pagar por cada clic",
    resumen: "Más visibilidad en Google, visitas calificadas y un sitio que mejora con el tiempo.",
    descripcion:
      "Aumentamos tu visibilidad en Google sin pagar por cada clic: atraemos visitas calificadas de tu zona y mejoramos la experiencia de tu sitio web a largo plazo.",
    entregables: [
      "Auditoría técnica del sitio",
      "Perfil de empresa en Google",
      "Contenido optimizado para búsquedas locales",
      "Velocidad y experiencia en celular",
      "Datos estructurados para buscadores",
      "Informe mensual de posiciones y visitas",
    ],
    tecnologias: ["Google Search Console", "Perfil de empresa de Google", "Schema.org"],
    imagen: { src: IMG.seo, alt: "Mapa con un marcador, una lupa y barras de crecimiento" },
    acento: "chispa",
  },
  {
    slug: "saas",
    numero: "05",
    nombre: "SaaS y productos propios",
    titulo: "Productos digitales por suscripción",
    resumen: "Herramientas por suscripción que resuelven un problema recurrente.",
    descripcion:
      "Diseñamos, construimos y operamos productos digitales por suscripción que resuelven un problema que se repite en muchas empresas: desde la idea y el plan gratuito hasta la operación en la nube.",
    entregables: [
      "Validación de la idea y del modelo de suscripción",
      "Producto multiusuario en la nube",
      "Registro, planes y control de acceso",
      "Panel de administración",
      "Métricas de uso",
      "Operación y mejora continua",
    ],
    tecnologias: ["Next.js", "Supabase", "PostgreSQL", "Railway", "Vercel"],
    imagen: {
      src: IMG.saas,
      alt: "Capas de una aplicación en la nube con flecha de ciclo de suscripción",
    },
    acento: "cian",
  },
  {
    slug: "ciberseguridad",
    numero: "06",
    nombre: "Ciberseguridad",
    titulo: "Protege tus datos, accesos y redes",
    resumen: "Protección de redes, datos y accesos, y prevención de ataques digitales.",
    descripcion:
      "Revisamos y fortalecemos la seguridad de tus sistemas, redes, datos y accesos con base en estándares como OWASP e ISO/IEC 27001, para prevenir ataques antes de que ocurran.",
    entregables: [
      "Auditoría de seguridad de sitios y aplicaciones",
      "Configuración segura de servidores y nube",
      "Gestión de accesos y verificación en dos pasos",
      "Copias de seguridad y plan de recuperación",
      "Protección de datos personales",
      "Capacitación del equipo",
    ],
    tecnologias: ["OWASP", "ISO/IEC 27001", "Cloudflare"],
    imagen: { src: IMG.ciberseguridad, alt: "Escudo con candado protegiendo un servidor" },
    acento: "cian",
  },
  {
    slug: "consultoria",
    numero: "07",
    nombre: "Consultoría TI y transformación digital",
    titulo: "Decide bien antes de invertir en tecnología",
    resumen:
      "Asesoría para elegir herramientas, modernizar procesos e implementar IA o automatización.",
    descripcion:
      "Te asesoramos para elegir herramientas, modernizar procesos e implementar inteligencia artificial o automatización (RPA) donde de verdad aporta, con un plan claro por etapas.",
    entregables: [
      "Diagnóstico de procesos y herramientas",
      "Hoja de ruta de transformación digital",
      "Selección de software y proveedores",
      "Plan de implementación de IA y automatización",
      "Acompañamiento en la adopción",
      "Indicadores para medir resultados",
    ],
    tecnologias: [],
    imagen: {
      src: IMG.consultoria,
      alt: "Escalera de bloques con una bandera en la cima y un bombillo",
    },
    acento: "cian",
  },
  {
    slug: "motion",
    numero: "08",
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
    imagen: { src: IMG.motion, alt: "Cubo 3D con línea de tiempo de animación" },
    acento: "chispa",
  },
] as const;

export const SERVICIOS_EN: readonly Servicio[] = [
  {
    slug: "medida",
    numero: "01",
    nombre: "Custom software",
    titulo: "Software built around the way you work",
    resumen: "Web and mobile apps and management systems tailored to each business.",
    descripcion:
      "We build web and mobile apps and management systems designed for your processes, not the other way around: from databases and APIs to interfaces your team understands right away.",
    entregables: [
      "Web and mobile apps",
      "Management systems: CRM, ERP, inventory and quotes",
      "APIs, databases and integrations",
      "Offline support when needed",
      "UX/UI design and prototypes",
      "Deployment, training and support",
    ],
    tecnologias: ["Next.js", "React", "Node.js", "NestJS", "PostgreSQL", "Flutter"],
    imagen: { src: IMG.medida, alt: "Modular blocks being assembled, isometric view" },
    acento: "cian",
  },
  {
    slug: "ia",
    numero: "02",
    nombre: "AI and automation",
    titulo: "Artificial intelligence that works for your team",
    resumen: "Agents, assistants and automated workflows that save hours of repetitive work.",
    descripcion:
      "We build and deploy AI solutions connected to your data: assistants that answer with your real business information, agents that carry out tasks and automations that remove manual data entry.",
    entregables: [
      "Assistants and chatbots grounded in your data",
      "AI agents for business processes",
      "Automation of repetitive tasks (RPA)",
      "Data extraction from documents",
      "Classification and computer vision",
      "WhatsApp and email integration",
    ],
    tecnologias: ["LLMs", "RAG", "MCP", "n8n"],
    imagen: { src: IMG.ia, alt: "AI chip connected to a neural network" },
    acento: "cian",
  },
  {
    slug: "tiendas",
    numero: "03",
    nombre: "Online stores",
    titulo: "Sell online, including from a phone",
    resumen: "Design and integration of online sales platforms and payment gateways.",
    descripcion:
      "We design and integrate your online store: catalog, cart, payments and orders. From a catalog with WhatsApp ordering to a full store with a payment gateway.",
    entregables: [
      "Digital catalogs with WhatsApp ordering",
      "Online stores with cart and checkout",
      "Payment gateway integration",
      "Product, inventory and order management",
      "Mobile-first design",
      "Traffic and sales tracking",
    ],
    tecnologias: ["Next.js", "Astro", "Shopify", "Payment gateways"],
    imagen: {
      src: IMG.tiendas,
      alt: "Storefront with an awning, a shopping bag and a payment card",
    },
    acento: "chispa",
  },
  {
    slug: "seo",
    numero: "04",
    nombre: "Local search (SEO)",
    titulo: "Get found on Google without paying per click",
    resumen: "More visibility on Google, qualified visits and a website that improves over time.",
    descripcion:
      "We increase your visibility on Google without paying for each click: we attract qualified local visitors and improve your website experience over the long term.",
    entregables: [
      "Technical website audit",
      "Google Business Profile",
      "Content optimized for local searches",
      "Mobile speed and experience",
      "Structured data for search engines",
      "Monthly ranking and traffic report",
    ],
    tecnologias: ["Google Search Console", "Google Business Profile", "Schema.org"],
    imagen: { src: IMG.seo, alt: "Map with a pin, a magnifying glass and growth bars" },
    acento: "chispa",
  },
  {
    slug: "saas",
    numero: "05",
    nombre: "SaaS and in-house products",
    titulo: "Subscription-based digital products",
    resumen: "Subscription tools that solve a recurring problem.",
    descripcion:
      "We design, build and run subscription digital products that solve a problem many companies share: from the idea and the free plan to cloud operations.",
    entregables: [
      "Idea and subscription model validation",
      "Multi-tenant cloud product",
      "Sign-up, plans and access control",
      "Admin dashboard",
      "Usage metrics",
      "Operations and continuous improvement",
    ],
    tecnologias: ["Next.js", "Supabase", "PostgreSQL", "Railway", "Vercel"],
    imagen: { src: IMG.saas, alt: "Cloud application layers with a subscription cycle arrow" },
    acento: "cian",
  },
  {
    slug: "ciberseguridad",
    numero: "06",
    nombre: "Cybersecurity",
    titulo: "Protect your data, access and networks",
    resumen: "Protection of networks, data and access, and prevention of digital attacks.",
    descripcion:
      "We review and strengthen the security of your systems, networks, data and access based on standards such as OWASP and ISO/IEC 27001, to prevent attacks before they happen.",
    entregables: [
      "Security audits for websites and apps",
      "Secure server and cloud configuration",
      "Access management and two-step verification",
      "Backups and recovery plan",
      "Personal data protection",
      "Team training",
    ],
    tecnologias: ["OWASP", "ISO/IEC 27001", "Cloudflare"],
    imagen: { src: IMG.ciberseguridad, alt: "Shield with a padlock protecting a server" },
    acento: "cian",
  },
  {
    slug: "consultoria",
    numero: "07",
    nombre: "IT consulting and digital transformation",
    titulo: "Make the right call before investing in technology",
    resumen: "Advice on choosing tools, modernizing processes and adopting AI or automation.",
    descripcion:
      "We help you choose tools, modernize processes and adopt artificial intelligence or automation (RPA) where it really pays off, with a clear step-by-step plan.",
    entregables: [
      "Process and tooling assessment",
      "Digital transformation roadmap",
      "Software and vendor selection",
      "AI and automation implementation plan",
      "Adoption support",
      "KPIs to measure results",
    ],
    tecnologias: [],
    imagen: {
      src: IMG.consultoria,
      alt: "Stair of blocks with a flag at the top and a light bulb",
    },
    acento: "cian",
  },
  {
    slug: "motion",
    numero: "08",
    nombre: "3D motion graphics",
    titulo: "Custom 3D motion graphics",
    resumen: "High-quality custom animation for brands and products.",
    descripcion:
      "High-quality animations that explain, sell and move people: product presentations, explainers, brand intros and social content.",
    entregables: [
      "Script and storyboard",
      "3D modeling and rendering",
      "Logo animation",
      "Explainer videos",
      "Social media formats",
      "4K delivery",
    ],
    tecnologias: ["Blender", "Remotion", "After Effects"],
    imagen: { src: IMG.motion, alt: "3D cube with an animation timeline" },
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

export const PROCESO_EN = [
  {
    n: "01",
    titulo: "Discovery",
    texto: "We learn about your business, your users and the problem to solve.",
  },
  {
    n: "02",
    titulo: "Design and architecture",
    texto: "Clickable prototypes and a clear technical architecture before we build.",
  },
  {
    n: "03",
    titulo: "Iterative development",
    texto: "Short, demoable releases, tested from day one.",
  },
  {
    n: "04",
    titulo: "Launch and support",
    texto: "We go live, measure and keep improving with you.",
  },
] as const;

export function servicios(lang: Lang): readonly Servicio[] {
  return lang === "en" ? SERVICIOS_EN : SERVICIOS;
}

export function proceso(lang: Lang) {
  return lang === "en" ? PROCESO_EN : PROCESO;
}
