"use client";

import { usePathname } from "next/navigation";
import { langDePath, type Lang } from "@/lib/i18n";

/** Idioma de la página actual, a partir de la ruta (/en/... = inglés). */
export function useLang(): { lang: Lang; pathname: string } {
  const pathname = usePathname() ?? "/";
  return { lang: langDePath(pathname), pathname };
}

export function esActiva(pathname: string, href: string, inicio: string): boolean {
  return href === inicio
    ? pathname === inicio
    : pathname === href || pathname.startsWith(`${href}/`);
}
