import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";
import { IS_INDEXABLE, SITE_URL } from "@/config/site";

type PageMeta = { title: string; description: string; path: string };

/** Metadatos obligatorios de cada página: título, descripción, canónica y Open Graph. */
export function buildPageMetadata({ title, description, path }: PageMeta): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle =
    path === "/" ? `${BUSINESS.name} — ${BUSINESS.tagline}` : `${title} | ${BUSINESS.name}`;
  return {
    // absoluto: la plantilla "%s | ALEVITECH" del layout no debe repetir el sufijo
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url || "/" },
    openGraph: {
      title: fullTitle,
      description,
      url: url || "/",
      siteName: BUSINESS.name,
      locale: "es_CO",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: IS_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  };
}
