/**
 * Diagnóstico en 30 segundos (spec 010 · AI 1): reglas transparentes, sin servidor ni modelo.
 * La necesidad decide el servicio principal; la situación actual decide el complemento; el sector
 * (y la necesidad) deciden qué demo sugerir.
 */
import type { Necesidad, Sector, Situacion } from "@/content/diagnostico";
import { DEMO_CATALOGO_URL, DEMO_GESTION_URL } from "@/content/portafolio";
import type { ServicioSlug } from "@/content/servicios";

export type Respuestas = { sector: Sector; necesidad: Necesidad; situacion: Situacion };
export type Diagnostico = {
  principal: ServicioSlug;
  complemento: ServicioSlug;
  demo?: { url: string; nombre: "catalogo" | "gestion" };
};

const PRINCIPAL: Record<Necesidad, ServicioSlug> = {
  vender: "tiendas",
  cotizar: "medida",
  atender: "ia",
  google: "seo",
  procesos: "ia",
  seguridad: "ciberseguridad",
  presentar: "motion",
};

const COMPLEMENTO: Record<Situacion, ServicioSlug> = {
  nada: "consultoria",
  excel: "medida",
  sistema: "medida",
  integrar: "ia",
};

/** Si el complemento coincide con el principal, se usa esta alternativa. */
const ALTERNATIVA: Partial<Record<ServicioSlug, ServicioSlug>> = {
  medida: "ia",
  ia: "medida",
  consultoria: "seo",
};

export function diagnosticar({ sector, necesidad, situacion }: Respuestas): Diagnostico {
  const principal = PRINCIPAL[necesidad];
  let complemento = COMPLEMENTO[situacion];
  if (complemento === principal) complemento = ALTERNATIVA[principal] ?? "consultoria";

  let demo: Diagnostico["demo"];
  if (
    necesidad === "vender" ||
    sector === "restaurante" ||
    (sector === "comercio" && necesidad !== "cotizar")
  )
    demo = { url: DEMO_CATALOGO_URL, nombre: "catalogo" };
  else if (necesidad === "cotizar" || necesidad === "procesos" || sector === "manufactura")
    demo = { url: DEMO_GESTION_URL, nombre: "gestion" };

  return { principal, complemento, demo };
}
