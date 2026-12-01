/**
 * Configuración del negocio. Para un cliente real se cambia este archivo y catalogo.ts.
 * DEMO: negocio ficticio. El WhatsApp es el de ALEVITECH para ver el pedido en vivo.
 */
export const NEGOCIO = {
  nombre: "Brasa Norte",
  tipo: "Comidas rápidas",
  lema: "Hamburguesas, perros y salchipapas hechos al momento",
  demo: true,
  whatsapp: "573218050211",
  /** Valor del domicilio en pesos; 0 si es gratis. */
  domicilio: 3000,
  /** Pedido mínimo para domicilio, en pesos. */
  minimoDomicilio: 15000,
  tiempoEntrega: "30–45 min",
  horario: { texto: "Todos los días · 4:00 p. m. – 11:00 p. m.", abre: 16, cierra: 23 },
  zona: "Domicilios en el casco urbano",
  pagos: ["Efectivo", "Nequi", "Daviplata", "Datáfono al recibir"],
  colores: { primario: "#E2453A", oscuro: "#1C1310", crema: "#FFF7EE" },
} as const;
