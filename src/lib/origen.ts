/**
 * Contexto de origen de los botones de conversión (spec 009 · 3.3): los enlaces internos a Contacto
 * llevan `?origen=…&tema=…` y la página de Contacto los pasa al mensaje de WhatsApp. Los enlaces a
 * demos llevan parámetros UTM para medirlos en la analítica.
 */
const MAX = 60;

function limpiar(valor: string | null): string | undefined {
  if (!valor) return undefined;
  const v = valor
    .replace(/[^\p{L}\p{N} ()\-·.,/]/gu, "")
    .trim()
    .slice(0, MAX);
  return v || undefined;
}

export function conOrigen(href: string, origen: string, tema?: string): string {
  const q = new URLSearchParams({ origen });
  if (tema) q.set("tema", tema);
  return `${href}?${q.toString()}`;
}

export function leerOrigen(search: string): { origen?: string; tema?: string } {
  const q = new URLSearchParams(search);
  return { origen: limpiar(q.get("origen")), tema: limpiar(q.get("tema")) };
}

export function conUtm(url: string, medio: string, campana = "demos"): string {
  const u = new URL(url);
  u.searchParams.set("utm_source", "alevitech.com");
  u.searchParams.set("utm_medium", medio);
  u.searchParams.set("utm_campaign", campana);
  return u.toString();
}
