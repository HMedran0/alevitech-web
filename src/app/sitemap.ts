import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/config/site";
import { cargarArticulos } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: MetadataRoute.Sitemap = NAV.map((n) => ({
    url: `${SITE_URL}${n.href === "/" ? "" : n.href}`,
    changeFrequency: "monthly",
    priority: n.href === "/" ? 1 : 0.8,
  }));
  const articulos = cargarArticulos();
  return [
    ...paginas,
    {
      url: `${SITE_URL}/innovacion/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
      lastModified: articulos[0]?.fecha,
    },
    ...articulos.map((a) => ({
      url: `${SITE_URL}/innovacion/blog/${a.slug}`,
      lastModified: a.fecha,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
