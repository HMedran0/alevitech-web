import type { Lang, RutaId } from "@/lib/i18n";

/**
 * Textos de interfaz y de las páginas en ambos idiomas (spec 007).
 * Ambas ramas deben tener exactamente las mismas claves (tests/i18n.test.ts).
 */
const es = {
  nav: {
    inicio: "Inicio",
    servicios: "Servicios",
    portafolio: "Portafolio",
    innovacion: "Innovación",
    blog: "Blog",
    contacto: "Contáctanos",
  },
  meta: {
    inicio: {
      title: "Inicio",
      description:
        "ALEVITECH diseña y construye software a la medida, tiendas en línea e inteligencia artificial, posiciona negocios en Google, protege sus sistemas y crea motion graphics 3D.",
    },
    servicios: {
      title: "Servicios",
      description:
        "Software a la medida, IA y automatización, tiendas en línea, SEO local, SaaS, ciberseguridad, consultoría TI y motion graphics 3D.",
    },
    portafolio: {
      title: "Portafolio",
      description:
        "Proyectos y demos de ALEVITECH: plataformas, apps, automatizaciones, tiendas en línea y piezas 3D.",
    },
    innovacion: {
      title: "Innovación",
      description:
        "El laboratorio de ALEVITECH: agentes de IA, visión por computador, analítica en tiempo real y experiencias 3D aplicadas a negocios.",
    },
    blog: {
      title: "Blog",
      description:
        "Artículos de ALEVITECH sobre inteligencia artificial aplicada, datos en tiempo real y motion graphics 3D.",
    },
    contacto: {
      title: "Contáctanos",
      description:
        "Cuéntanos tu proyecto y recibe una propuesta de ALEVITECH. Escríbenos por WhatsApp o correo.",
    },
  },
  header: {
    cta: "Cotiza tu proyecto",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    menuMovil: "Menú móvil",
    principal: "Principal",
    inicioAria: "ALEVITECH, inicio",
    idioma: "Idioma",
    cambiarIdioma: "Read in English",
  },
  footer: {
    descripcion:
      "Software a la medida, inteligencia artificial, tiendas en línea, ciberseguridad y contenido 3D para empresas que quieren crecer con tecnología.",
    navegacion: "Navegación",
    servicios: "Servicios",
    contacto: "Contacto",
    pie: "Pie de página",
    derechos: "Todos los derechos reservados.",
    lema: "Hecho con código, datos y creatividad.",
  },
  comun: {
    saltar: "Saltar al contenido",
    cargando: "Cargando la página…",
    whatsapp: "Escríbenos por WhatsApp",
    conversemos: "Conversemos",
    minLectura: "min de lectura",
  },
  inicio: {
    badge: "Software · Inteligencia artificial · Motion 3D",
    h1a: "Soluciones tech integrales para",
    h1b: "tu negocio",
    lead: "Diseñamos y construimos software a la medida, tiendas en línea y soluciones con IA, posicionamos tu negocio en Google y creamos motion graphics 3D. Un solo equipo, de la idea al lanzamiento.",
    empieza: "Empieza ahora",
    verPortafolio: "Ver portafolio",
    check1: "Desarrollo full-stack",
    check2: "IA aplicada a procesos reales",
    check3: "Seguridad desde el diseño",
    heroAlt: "Isotipo 3D de ALEVITECH con órbitas y partículas",
    servEyebrow: "Lo que hacemos",
    servTitulo: "Nuestros servicios",
    servLink: "Ver todos los servicios",
    portEyebrow: "Portafolio",
    portTitulo: "Proyectos destacados",
    portLink: "Explorar portafolio",
    procEyebrow: "Cómo trabajamos",
    procTitulo: "De la idea al producto, sin vueltas",
    innoEyebrow: "Innovación",
    innoTitulo: "A la vanguardia de la IA aplicada a negocios",
    innoTexto:
      "Investigamos y probamos las tecnologías que llegan para que tú las uses cuando ya aportan valor real: agentes de IA, visión por computador, analítica en tiempo real y experiencias 3D.",
    innoBoton: "Conoce nuestro laboratorio",
    innoAlt: "Esfera de red neuronal con nodos conectados",
    ctaTitulo: "¿Tienes un proyecto en mente?",
    ctaTexto: "Cuéntanos tu idea y te enviamos una propuesta con alcance, tiempos y costos.",
  },
  servicios: {
    eyebrow: "Servicios",
    h1a: "Todo lo que tu negocio digital necesita,",
    h1b: "bajo un mismo techo",
    lead: "Ocho líneas de servicio que se combinan entre sí: desde la estrategia y la seguridad hasta la tienda en línea y la animación 3D que presenta tu producto.",
    navAria: "Servicios",
    tecnologias: "Tecnologías",
    ctaTitulo: "¿No sabes qué servicio necesitas?",
    ctaTexto:
      "Agenda una sesión de diagnóstico y te recomendamos la combinación correcta para tu proyecto.",
    ctaBoton: "Agendar diagnóstico",
  },
  portafolio: {
    eyebrow: "Portafolio",
    h1a: "Casos de éxito y productos que",
    h1b: "ya están funcionando",
    lead: "Una muestra de lo que construimos: plataformas, apps, automatizaciones, tiendas en línea y piezas 3D. Filtra por tipo de servicio.",
    filtroAria: "Filtrar proyectos por servicio",
    proyecto: "proyecto",
    proyectos: "proyectos",
    tecnologias: "Tecnologías",
    ctaTitulo: "Tu proyecto puede ser el siguiente",
    ctaTexto: "Te mostramos casos similares al tuyo en una llamada de 30 minutos.",
    ctaBoton: "Agendar llamada",
  },
  innovacion: {
    eyebrow: "Laboratorio ALEVITECH",
    h1a: "Innovación que llega a tu negocio",
    h1b: "antes que a la competencia",
    lead: "Dedicamos tiempo a investigar, prototipar y validar nuevas tecnologías. Lo que funciona, lo convertimos en soluciones listas para producción.",
    explorar: "Explorar áreas de investigación",
    areasTitulo: "Áreas de investigación",
    blogEyebrow: "Blog",
    blogTitulo: "A la vanguardia tech",
    blogLink: "Ver todos los artículos",
    nlTitulo: "Recibe lo nuevo del laboratorio",
    nlTexto: "Un correo al mes con experimentos, guías y novedades de IA aplicada.",
  },
  blog: {
    migas: "Migas de pan",
    h1a: "A la vanguardia",
    h1b: "tech",
    lead: "Ideas prácticas sobre inteligencia artificial, datos y contenido 3D para empresas que quieren crecer con tecnología.",
    articulos: "Artículos",
    ctaTitulo: "¿Quieres aplicar esto en tu empresa?",
    ctaTexto: "Agenda una sesión de diagnóstico y revisamos juntos por dónde empezar.",
    ctaArtTitulo: "¿Te gustaría aplicarlo en tu empresa?",
    ctaArtTexto: "Cuéntanos tu caso y te proponemos un primer paso concreto y medible.",
    mas: "Más artículos",
    sigue: "Sigue leyendo",
  },
  contacto: {
    eyebrow: "Contáctanos",
    h1a: "Conversemos sobre",
    h1b: "tu proyecto",
    lead: "Cuéntanos qué necesitas. Respondemos con una propuesta inicial y agendamos una llamada para afinar detalles.",
    datosAria: "Datos de contacto",
    correo: "Correo",
    telefono: "Teléfono / WhatsApp",
    ubicacion: "Ubicación",
  },
  form: {
    titulo: "Solicita tu propuesta",
    nombre: "Nombre completo",
    nombrePh: "Tu nombre",
    correo: "Correo electrónico",
    telefono: "Teléfono / WhatsApp (opcional)",
    empresa: "Empresa (opcional)",
    empresaPh: "Nombre de tu empresa",
    servicios: "¿Qué servicio te interesa? (puedes elegir varios)",
    presupuesto: "Presupuesto estimado",
    presupuestos:
      "Aún no lo sé|Menos de 3 millones COP|De 3 a 10 millones COP|Más de 10 millones COP",
    mensaje: "Cuéntanos tu proyecto",
    mensajePh: "¿Qué problema quieres resolver? ¿Para cuándo lo necesitas?",
    acepta:
      "Acepto el tratamiento de mis datos personales para que ALEVITECH responda a esta solicitud.",
    enviar: "Enviar mensaje",
    listoTitulo: "¡Tu mensaje está listo!",
    listoTexto: "Envíalo por el canal que prefieras y te respondemos en menos de un día hábil.",
    porWhatsapp: "Enviar por WhatsApp",
    porCorreo: "Enviar por correo",
    editar: "Volver y editar",
    asunto: "Solicitud de propuesta",
    nlCorreo: "Correo electrónico",
    nlBoton: "Suscribirme",
    nlAviso: "La suscripción estará disponible muy pronto. ¡Gracias por tu interés!",
  },
  noEncontrada: {
    titulo: "Esta página no existe",
    texto: "Puede que el enlace esté roto o que la página se haya movido.",
    volver: "Volver al inicio",
  },
};

type Dicc = typeof es;

const en: Dicc = {
  nav: {
    inicio: "Home",
    servicios: "Services",
    portafolio: "Portfolio",
    innovacion: "Innovation",
    blog: "Blog",
    contacto: "Contact us",
  },
  meta: {
    inicio: {
      title: "Home",
      description:
        "ALEVITECH designs and builds custom software, online stores and AI solutions, helps businesses rank on Google, secures their systems and creates 3D motion graphics.",
    },
    servicios: {
      title: "Services",
      description:
        "Custom software, AI and automation, online stores, local SEO, SaaS, cybersecurity, IT consulting and 3D motion graphics.",
    },
    portafolio: {
      title: "Portfolio",
      description:
        "ALEVITECH projects and demos: platforms, apps, automations, online stores and 3D pieces.",
    },
    innovacion: {
      title: "Innovation",
      description:
        "The ALEVITECH lab: AI agents, computer vision, real-time analytics and 3D experiences applied to business.",
    },
    blog: {
      title: "Blog",
      description:
        "ALEVITECH articles on applied artificial intelligence, real-time data and 3D motion graphics.",
    },
    contacto: {
      title: "Contact us",
      description:
        "Tell us about your project and get a proposal from ALEVITECH. Reach us on WhatsApp or by email.",
    },
  },
  header: {
    cta: "Get a quote",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    menuMovil: "Mobile menu",
    principal: "Main",
    inicioAria: "ALEVITECH, home",
    idioma: "Language",
    cambiarIdioma: "Leer en español",
  },
  footer: {
    descripcion:
      "Custom software, artificial intelligence, online stores, cybersecurity and 3D content for companies that want to grow with technology.",
    navegacion: "Navigation",
    servicios: "Services",
    contacto: "Contact",
    pie: "Footer",
    derechos: "All rights reserved.",
    lema: "Made with code, data and creativity.",
  },
  comun: {
    saltar: "Skip to content",
    cargando: "Loading the page…",
    whatsapp: "Message us on WhatsApp",
    conversemos: "Let's talk",
    minLectura: "min read",
  },
  inicio: {
    badge: "Software · Artificial intelligence · 3D motion",
    h1a: "End-to-end tech solutions for",
    h1b: "your business",
    lead: "We design and build custom software, online stores and AI solutions, help your business rank on Google and create 3D motion graphics. One team, from idea to launch.",
    empieza: "Get started",
    verPortafolio: "View portfolio",
    check1: "Full-stack development",
    check2: "AI applied to real processes",
    check3: "Security by design",
    heroAlt: "ALEVITECH 3D mark with orbits and particles",
    servEyebrow: "What we do",
    servTitulo: "Our services",
    servLink: "See all services",
    portEyebrow: "Portfolio",
    portTitulo: "Featured projects",
    portLink: "Explore the portfolio",
    procEyebrow: "How we work",
    procTitulo: "From idea to product, without detours",
    innoEyebrow: "Innovation",
    innoTitulo: "At the forefront of AI applied to business",
    innoTexto:
      "We research and test emerging technologies so you can use them once they deliver real value: AI agents, computer vision, real-time analytics and 3D experiences.",
    innoBoton: "Visit our lab",
    innoAlt: "Neural network sphere with connected nodes",
    ctaTitulo: "Have a project in mind?",
    ctaTexto: "Tell us your idea and we'll send you a proposal with scope, timeline and cost.",
  },
  servicios: {
    eyebrow: "Services",
    h1a: "Everything your digital business needs,",
    h1b: "under one roof",
    lead: "Eight service lines that work together: from strategy and security to your online store and the 3D animation that showcases your product.",
    navAria: "Services",
    tecnologias: "Technologies",
    ctaTitulo: "Not sure which service you need?",
    ctaTexto:
      "Book an assessment session and we'll recommend the right combination for your project.",
    ctaBoton: "Book an assessment",
  },
  portafolio: {
    eyebrow: "Portfolio",
    h1a: "Success stories and products that",
    h1b: "are already working",
    lead: "A sample of what we build: platforms, apps, automations, online stores and 3D pieces. Filter by service.",
    filtroAria: "Filter projects by service",
    proyecto: "project",
    proyectos: "projects",
    tecnologias: "Technologies",
    ctaTitulo: "Your project could be next",
    ctaTexto: "We'll show you cases similar to yours in a 30-minute call.",
    ctaBoton: "Book a call",
  },
  innovacion: {
    eyebrow: "ALEVITECH Lab",
    h1a: "Innovation that reaches your business",
    h1b: "before your competitors",
    lead: "We spend time researching, prototyping and validating new technologies. What works, we turn into production-ready solutions.",
    explorar: "Explore research areas",
    areasTitulo: "Research areas",
    blogEyebrow: "Blog",
    blogTitulo: "At the tech forefront",
    blogLink: "See all articles",
    nlTitulo: "Get the latest from the lab",
    nlTexto: "One email a month with experiments, guides and applied AI news.",
  },
  blog: {
    migas: "Breadcrumb",
    h1a: "At the tech",
    h1b: "forefront",
    lead: "Practical ideas on artificial intelligence, data and 3D content for companies that want to grow with technology.",
    articulos: "Articles",
    ctaTitulo: "Want to apply this in your company?",
    ctaTexto: "Book an assessment session and we'll work out together where to start.",
    ctaArtTitulo: "Would you like to apply this in your company?",
    ctaArtTexto: "Tell us about your case and we'll suggest a concrete, measurable first step.",
    mas: "More articles",
    sigue: "Keep reading",
  },
  contacto: {
    eyebrow: "Contact us",
    h1a: "Let's talk about",
    h1b: "your project",
    lead: "Tell us what you need. We'll reply with an initial proposal and set up a call to fine-tune the details.",
    datosAria: "Contact details",
    correo: "Email",
    telefono: "Phone / WhatsApp",
    ubicacion: "Location",
  },
  form: {
    titulo: "Request a proposal",
    nombre: "Full name",
    nombrePh: "Your name",
    correo: "Email",
    telefono: "Phone / WhatsApp (optional)",
    empresa: "Company (optional)",
    empresaPh: "Your company name",
    servicios: "Which service are you interested in? (choose any)",
    presupuesto: "Estimated budget",
    presupuestos: "Not sure yet|Under COP 3 million|COP 3 to 10 million|Over COP 10 million",
    mensaje: "Tell us about your project",
    mensajePh: "What problem do you want to solve? When do you need it?",
    acepta:
      "I agree to the processing of my personal data so ALEVITECH can respond to this request.",
    enviar: "Send message",
    listoTitulo: "Your message is ready!",
    listoTexto: "Send it through the channel you prefer and we'll reply within one business day.",
    porWhatsapp: "Send via WhatsApp",
    porCorreo: "Send by email",
    editar: "Go back and edit",
    asunto: "Proposal request",
    nlCorreo: "Email",
    nlBoton: "Subscribe",
    nlAviso: "Subscriptions will be available very soon. Thanks for your interest!",
  },
  noEncontrada: {
    titulo: "This page doesn't exist",
    texto: "The link may be broken or the page may have moved.",
    volver: "Back to home",
  },
};

export const UI: Record<Lang, Dicc> = { es, en };

export function t(lang: Lang): Dicc {
  return UI[lang];
}

export const NAV_IDS: readonly RutaId[] = [
  "inicio",
  "servicios",
  "portafolio",
  "innovacion",
  "contacto",
];
