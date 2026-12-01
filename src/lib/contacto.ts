import type { ServicioSlug } from "@/content/servicios";
import type { Lang } from "@/lib/i18n";

export type DatosContacto = {
  nombre: string;
  correo: string;
  telefono: string;
  empresa: string;
  servicios: ServicioSlug[];
  presupuesto: string;
  mensaje: string;
  acepta: boolean;
};

export type ErroresContacto = Partial<Record<keyof DatosContacto, string>>;

/** Límites de longitud (OWASP ASVS V5: validar tamaño de toda entrada). */
export const LIMITES = {
  nombre: 100,
  correo: 254,
  telefono: 30,
  empresa: 120,
  mensaje: 2000,
} as const;

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MSG = {
  es: {
    nombre: "Escribe tu nombre.",
    correo: "Escribe un correo válido, por ejemplo tu@empresa.com.",
    telefono: "Revisa el número: parece incompleto.",
    servicios: "Elige al menos un servicio.",
    mensaje: "Cuéntanos un poco más (mínimo 10 caracteres).",
    acepta: "Necesitamos tu autorización para responderte.",
    largo: (n: number) => `Es demasiado largo (máximo ${n} caracteres).`,
  },
  en: {
    nombre: "Please enter your name.",
    correo: "Please enter a valid email, for example you@company.com.",
    telefono: "Please check the number: it looks incomplete.",
    servicios: "Choose at least one service.",
    mensaje: "Tell us a bit more (at least 10 characters).",
    acepta: "We need your consent to reply to you.",
    largo: (n: number) => `It's too long (maximum ${n} characters).`,
  },
};

/** Validación del formulario de contacto (pura, probada en tests/contacto.test.ts). */
export function validarContacto(d: DatosContacto, lang: Lang = "es"): ErroresContacto {
  const m = MSG[lang];
  const e: ErroresContacto = {};
  if (d.nombre.trim().length < 2) e.nombre = m.nombre;
  if (!CORREO.test(d.correo.trim())) e.correo = m.correo;
  if (d.telefono.trim() && d.telefono.replace(/\D/g, "").length < 7) e.telefono = m.telefono;
  if (d.servicios.length === 0) e.servicios = m.servicios;
  if (d.mensaje.trim().length < 10) e.mensaje = m.mensaje;
  if (!d.acepta) e.acepta = m.acepta;
  for (const k of Object.keys(LIMITES) as (keyof typeof LIMITES)[]) {
    if (d[k].length > LIMITES[k]) e[k] = m.largo(LIMITES[k]);
  }
  return e;
}

/** Resumen en texto plano para enviar por WhatsApp o correo mientras no hay backend (H-012). */
export function resumenContacto(
  d: DatosContacto,
  nombresServicio: Record<string, string>,
  lang: Lang = "es",
): string {
  const L =
    lang === "en"
      ? {
          n: "Name",
          c: "Email",
          t: "Phone",
          e: "Company",
          s: "Services",
          p: "Budget",
          m: "Project",
        }
      : {
          n: "Nombre",
          c: "Correo",
          t: "Teléfono",
          e: "Empresa",
          s: "Servicios",
          p: "Presupuesto",
          m: "Proyecto",
        };
  const lineas = [
    `${L.n}: ${d.nombre.trim()}`,
    `${L.c}: ${d.correo.trim()}`,
    d.telefono.trim() ? `${L.t}: ${d.telefono.trim()}` : "",
    d.empresa.trim() ? `${L.e}: ${d.empresa.trim()}` : "",
    `${L.s}: ${d.servicios.map((s) => nombresServicio[s] ?? s).join(", ")}`,
    d.presupuesto.trim() ? `${L.p}: ${d.presupuesto}` : "",
    `${L.m}: ${d.mensaje.trim()}`,
  ];
  return lineas.filter(Boolean).join("\n");
}

/**
 * Rangos de presupuesto publicables: descarta los marcadores `[Rango N]` que el Director aún no define.
 * Si solo queda la opción neutra ("Aún no lo sé"), devuelve [] y el formulario oculta el campo.
 */
export function opcionesPresupuesto(texto: string): string[] {
  const reales = texto.split("|").filter((o) => o.trim() && !/^\[.*\]$/.test(o.trim()));
  return reales.length > 1 ? reales : [];
}
