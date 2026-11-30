import type { Servicio } from "@/content/servicios";

export type DatosContacto = {
  nombre: string;
  correo: string;
  telefono: string;
  empresa: string;
  servicios: Servicio["slug"][];
  presupuesto: string;
  mensaje: string;
  acepta: boolean;
};

export type ErroresContacto = Partial<Record<keyof DatosContacto, string>>;

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validación del formulario de contacto (pura, probada en tests/contacto.test.ts). */
export function validarContacto(d: DatosContacto): ErroresContacto {
  const e: ErroresContacto = {};
  if (d.nombre.trim().length < 2) e.nombre = "Escribe tu nombre.";
  if (!CORREO.test(d.correo.trim()))
    e.correo = "Escribe un correo válido, por ejemplo tu@empresa.com.";
  if (d.telefono.trim() && d.telefono.replace(/\D/g, "").length < 7)
    e.telefono = "Revisa el número: parece incompleto.";
  if (d.servicios.length === 0) e.servicios = "Elige al menos un servicio.";
  if (d.mensaje.trim().length < 10) e.mensaje = "Cuéntanos un poco más (mínimo 10 caracteres).";
  if (!d.acepta) e.acepta = "Necesitamos tu autorización para responderte.";
  return e;
}

/** Resumen en texto plano para enviar por WhatsApp o correo mientras no hay backend (H-012). */
export function resumenContacto(d: DatosContacto, nombresServicio: Record<string, string>): string {
  const lineas = [
    `Nombre: ${d.nombre.trim()}`,
    `Correo: ${d.correo.trim()}`,
    d.telefono.trim() ? `Teléfono: ${d.telefono.trim()}` : "",
    d.empresa.trim() ? `Empresa: ${d.empresa.trim()}` : "",
    `Servicios: ${d.servicios.map((s) => nombresServicio[s] ?? s).join(", ")}`,
    `Presupuesto: ${d.presupuesto}`,
    `Proyecto: ${d.mensaje.trim()}`,
  ];
  return lineas.filter(Boolean).join("\n");
}
