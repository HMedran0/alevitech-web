/** URL pública del sitio. En producción: https://alevitech.com (variable de entorno del build en Cloudflare). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alevitech.com").replace(
  /\/$/,
  "",
);

/** Solo se indexa en buscadores en el dominio final (NEXT_PUBLIC_INDEXABLE=true). */
export const IS_INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export type NavItem = { href: string; label: string };

/** Menú principal en español (el inglés sale de src/lib/i18n.ts + src/content/ui.ts). */
export const NAV: readonly NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/innovacion", label: "Innovación" },
  { href: "/contacto", label: "Contáctanos" },
] as const;
