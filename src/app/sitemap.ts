import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { TRADUCCIONES_BLOG } from "@/content/blog-traducciones";
import { cargarArticulos } from "@/lib/blog";
import { LOCALE, RUTAS, rutaArticulo, type RutaId } from "@/lib/i18n";

const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;

/** Sitemap con ambos idiomas y alternativas hreflang (spec 006). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const prioridad: Record<RutaId, number> = {
    inicio: 1,
    servicios: 0.9,
    portafolio: 0.8,
    contacto: 0.8,
    innovacion: 0.6,
    blog: 0.6,
  };
  const fijas = (Object.keys(RUTAS) as RutaId[]).flatMap((id) =>
    (["es", "en"] as const).map((lang) => ({
      url: abs(RUTAS[id][lang]),
      changeFrequency: "monthly" as const,
      priority: prioridad[id],
      alternates: {
        languages: {
          [LOCALE.es]: abs(RUTAS[id].es),
          [LOCALE.en]: abs(RUTAS[id].en),
          "x-default": abs(RUTAS[id].es),
        },
      },
    })),
  );
  const inverso = Object.fromEntries(Object.entries(TRADUCCIONES_BLOG).map(([es, en]) => [en, es]));
  const articulos = (["es", "en"] as const).flatMap((lang) =>
    cargarArticulos({ lang }).map((a) => {
      const otro = lang === "es" ? TRADUCCIONES_BLOG[a.slug] : inverso[a.slug];
      const languages: Record<string, string> = { [LOCALE[lang]]: abs(rutaArticulo(a.slug, lang)) };
      if (otro)
        languages[LOCALE[lang === "es" ? "en" : "es"]] = abs(
          rutaArticulo(otro, lang === "es" ? "en" : "es"),
        );
      return {
        url: abs(rutaArticulo(a.slug, lang)),
        lastModified: a.fecha,
        changeFrequency: "yearly" as const,
        priority: 0.5,
        alternates: { languages },
      };
    }),
  );
  return [...fijas, ...articulos];
}
