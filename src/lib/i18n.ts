/**
 * Idiomas y rutas equivalentes (spec 007, ADR-006).
 * Español en la raíz (/servicios) e inglés bajo /en (/en/services).
 */
export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

export type RutaId = "inicio" | "servicios" | "portafolio" | "innovacion" | "blog" | "contacto";

export const RUTAS: Record<RutaId, Record<Lang, string>> = {
  inicio: { es: "/", en: "/en" },
  servicios: { es: "/servicios", en: "/en/services" },
  portafolio: { es: "/portafolio", en: "/en/portfolio" },
  innovacion: { es: "/innovacion", en: "/en/innovation" },
  blog: { es: "/innovacion/blog", en: "/en/innovation/blog" },
  contacto: { es: "/contacto", en: "/en/contact" },
};

export function ruta(id: RutaId, lang: Lang): string {
  return RUTAS[id][lang];
}

export function rutaArticulo(slug: string, lang: Lang): string {
  return `${RUTAS.blog[lang]}/${slug}`;
}

export function langDePath(pathname: string | null | undefined): Lang {
  return pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "es";
}

/** Locale para Open Graph, Intl y hreflang. */
export const LOCALE: Record<Lang, string> = { es: "es-CO", en: "en" };

/**
 * Ruta equivalente en el otro idioma. `articulos` traduce slugs del blog (es → en).
 * Si no hay equivalente exacto (p. ej. un artículo sin traducción), devuelve el índice del blog.
 */
export function rutaEquivalente(
  pathname: string,
  destino: Lang,
  articulos: Record<string, string>,
): string {
  const limpio = pathname.replace(/\/$/, "") || "/";
  const origen = langDePath(limpio);
  if (origen === destino) return limpio;
  for (const id of Object.keys(RUTAS) as RutaId[]) {
    if (RUTAS[id][origen] === limpio) return RUTAS[id][destino];
  }
  const prefijo = `${RUTAS.blog[origen]}/`;
  if (limpio.startsWith(prefijo)) {
    const slug = limpio.slice(prefijo.length);
    const mapa =
      origen === "es"
        ? articulos
        : Object.fromEntries(Object.entries(articulos).map(([a, b]) => [b, a]));
    return mapa[slug] ? rutaArticulo(mapa[slug], destino) : RUTAS.blog[destino];
  }
  return RUTAS.inicio[destino];
}
