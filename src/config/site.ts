export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

/** Solo se indexa en buscadores en el dominio final (NEXT_PUBLIC_INDEXABLE=true). */
export const IS_INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export type NavItem = { href: string; label: string };

/** Menú principal: el orden aquí es el orden en la cabecera, el menú móvil y el pie. */
export const NAV: readonly NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/innovacion", label: "Innovación" },
  { href: "/contacto", label: "Contáctanos" },
] as const;
