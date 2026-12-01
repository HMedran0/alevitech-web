/**
 * Datos de ejemplo de la demo (negocio ficticio). Las fechas se calculan desde "hoy" para que la
 * demo nunca se vea desactualizada. Precios en COP sin IVA.
 */
import type { Estado } from "../lib/gestion";

export const EMPRESA = {
  nombre: "Metalúrgica Andina",
  sector: "Estructuras metálicas, puertas y rejas",
  iva: 0.19,
  /** Días de vigencia de una cotización. */
  vigencia: 15,
} as const;

export const PRODUCTOS_SEMILLA = [
  { id: "lam-18", nombre: "Lámina cold rolled cal. 18", unidad: "lámina", precio: 186_000, stock: 42, minimo: 20 },
  { id: "tub-2", nombre: 'Tubo cuadrado 2" cal. 16', unidad: "tubo 6 m", precio: 98_000, stock: 18, minimo: 25 },
  { id: "ang-1", nombre: 'Ángulo 1" x 1/8"', unidad: "barra 6 m", precio: 54_000, stock: 63, minimo: 30 },
  { id: "pin-anti", nombre: "Pintura anticorrosiva gris", unidad: "galón", precio: 72_000, stock: 9, minimo: 12 },
  { id: "pin-esm", nombre: "Esmalte negro mate", unidad: "galón", precio: 89_000, stock: 14, minimo: 10 },
  { id: "bis-3", nombre: 'Bisagra de cañón 3/4"', unidad: "unidad", precio: 6_500, stock: 240, minimo: 100 },
  { id: "cer-seg", nombre: "Cerradura de seguridad", unidad: "unidad", precio: 145_000, stock: 7, minimo: 8 },
  { id: "sol-6013", nombre: "Soldadura 6013 1/8", unidad: "kg", precio: 21_000, stock: 55, minimo: 25 },
  { id: "mo-inst", nombre: "Instalación en sitio", unidad: "jornada", precio: 320_000, stock: 999, minimo: 0, servicio: true },
] as const;

export const CLIENTES_SEMILLA = [
  { id: "c1", nombre: "Constructora Ejemplo S.A.S.", ciudad: "Cartagena" },
  { id: "c2", nombre: "Colegio Demo", ciudad: "Turbaco" },
  { id: "c3", nombre: "Bodegas Muestra", ciudad: "Barranquilla" },
  { id: "c4", nombre: "Cliente de ejemplo (persona)", ciudad: "Cartagena" },
  { id: "c5", nombre: "Ferretería Prueba", ciudad: "Sincelejo" },
  { id: "c6", nombre: "Hotel Ejemplo", ciudad: "Santa Marta" },
] as const;

type CotSemilla = {
  id: string;
  cliente: string;
  hace: number;
  estado: Estado;
  items: [string, number][];
};

/** `hace` = días atrás desde hoy. */
export const COTIZACIONES_SEMILLA: CotSemilla[] = [
  { id: "COT-0149", cliente: "c5", hace: 0, estado: "aprobada", items: [["ang-1", 10], ["pin-esm", 2], ["mo-inst", 1]] },
  { id: "COT-0148", cliente: "c1", hace: 2, estado: "enviada", items: [["lam-18", 12], ["tub-2", 12], ["mo-inst", 3]] },
  { id: "COT-0147", cliente: "c3", hace: 4, estado: "enviada", items: [["tub-2", 30], ["ang-1", 40], ["pin-anti", 6]] },
  { id: "COT-0146", cliente: "c2", hace: 6, estado: "aprobada", items: [["lam-18", 8], ["bis-3", 24], ["cer-seg", 4], ["mo-inst", 2]] },
  { id: "COT-0145", cliente: "c4", hace: 9, estado: "aprobada", items: [["tub-2", 6], ["pin-esm", 2], ["cer-seg", 1], ["mo-inst", 1]] },
  { id: "COT-0144", cliente: "c6", hace: 12, estado: "enviada", items: [["ang-1", 25], ["pin-anti", 4], ["sol-6013", 10]] },
  { id: "COT-0143", cliente: "c5", hace: 13, estado: "borrador", items: [["bis-3", 120], ["cer-seg", 6]] },
  { id: "COT-0142", cliente: "c1", hace: 18, estado: "aprobada", items: [["lam-18", 20], ["tub-2", 15], ["mo-inst", 4]] },
  { id: "COT-0141", cliente: "c3", hace: 25, estado: "vencida", items: [["tub-2", 40], ["pin-anti", 10]] },
];

/** Ventas aprobadas de los 5 meses anteriores (COP), para la gráfica. El mes actual se calcula. */
export const VENTAS_MESES_ANTERIORES = [18_400_000, 21_900_000, 19_600_000, 24_300_000, 26_800_000];
