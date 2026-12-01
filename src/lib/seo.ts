import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";
import { IS_INDEXABLE, SITE_URL } from "@/config/site";
import { LOCALE, RUTAS, type Lang, type RutaId } from "@/lib/i18n";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  lang?: Lang;
  /** Rutas equivalentes por idioma para hreflang (spec 006). */
  alternates?: Partial<Record<Lang, string>>;
  image?: { url: string; alt: string };
};

export function absoluta(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;
}

/** Metadatos obligatorios de cada página: título, descripción, canónica, hreflang y Open Graph. */
export function buildPageMetadata({
  title,
  description,
  path,
  lang = "es",
  alternates,
  image,
}: PageMeta): Metadata {
  const url = absoluta(path);
  const esInicio = path === "/" || path === "/en";
  const tagline = lang === "en" ? BUSINESS.taglineEn : BUSINESS.tagline;
  const fullTitle = esInicio ? `${BUSINESS.name} — ${tagline}` : `${title} | ${BUSINESS.name}`;
  const languages = alternates
    ? {
        ...Object.fromEntries(
          Object.entries(alternates).map(([l, p]) => [LOCALE[l as Lang], absoluta(p!)]),
        ),
        "x-default": absoluta(alternates.es ?? path),
      }
    : undefined;
  return {
    // absoluto: la plantilla "%s | ALEVITECH" del layout no debe repetir el sufijo
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: BUSINESS.name,
      locale: lang === "en" ? "en_US" : "es_CO",
      alternateLocale: lang === "en" ? ["es_CO"] : ["en_US"],
      type: "website",
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: IS_INDEXABLE
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        }
      : { index: false, follow: false },
  };
}

/** Atajo para las páginas fijas: toma título y descripción del diccionario y arma hreflang. */
export function metaRuta(
  id: RutaId,
  lang: Lang,
  textos: { title: string; description: string },
): Metadata {
  return buildPageMetadata({ ...textos, path: RUTAS[id][lang], lang, alternates: RUTAS[id] });
}

/** Datos estructurados de la organización y del sitio (schema.org), en el layout raíz. */
export function jsonLdSitio() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organizacion`,
        name: BUSINESS.name,
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        email: BUSINESS.email,
        telephone: BUSINESS.phoneDisplay.replace(/\s/g, ""),
        description: BUSINESS.description,
        address: { "@type": "PostalAddress", addressCountry: BUSINESS.countryCode },
        areaServed: { "@type": "Country", name: "Colombia" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: BUSINESS.phoneDisplay.replace(/\s/g, ""),
          email: BUSINESS.email,
          availableLanguage: ["es", "en"],
        },
        sameAs: Object.values(BUSINESS.social).filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#sitio`,
        url: SITE_URL,
        name: BUSINESS.name,
        inLanguage: ["es-CO", "en"],
        publisher: { "@id": `${SITE_URL}/#organizacion` },
      },
    ],
  };
}

/** Serializa JSON-LD sin permitir cerrar la etiqueta <script> (evita inyección). */
export function serializarJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
