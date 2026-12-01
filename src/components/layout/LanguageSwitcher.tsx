"use client";

import Link from "next/link";
import { TRADUCCIONES_BLOG } from "@/content/blog-traducciones";
import { t } from "@/content/ui";
import { rutaEquivalente } from "@/lib/i18n";
import { useLang } from "./useLang";

/** Cambia al mismo contenido en el otro idioma (ES ↔ EN). */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, pathname } = useLang();
  const destino = lang === "es" ? "en" : "es";
  const href = rutaEquivalente(pathname, destino, TRADUCCIONES_BLOG);
  return (
    <Link
      href={href}
      hrefLang={destino === "en" ? "en" : "es-CO"}
      lang={destino}
      aria-label={t(lang).header.cambiarIdioma}
      title={t(lang).header.cambiarIdioma}
      className={`border-borde text-texto hover:border-cian inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-semibold ${className}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
      {destino.toUpperCase()}
    </Link>
  );
}
