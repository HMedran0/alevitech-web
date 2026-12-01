"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { NAV_IDS, t } from "@/content/ui";
import { ruta } from "@/lib/i18n";
import { conOrigen } from "@/lib/origen";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { esActiva, useLang } from "./useLang";

/** Menú hamburguesa para pantallas menores a `lg`. Se cierra al navegar y con la tecla Escape. */
export function MobileMenu() {
  const { lang, pathname } = useLang();
  const T = t(lang);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const panelId = useId();

  // Cerrar al cambiar de ruta (patrón de estado derivado, sin efecto).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <LanguageSwitcher />
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? T.header.cerrarMenu : T.header.abrirMenu}
        onClick={() => setOpen((v) => !v)}
        className="border-borde text-texto flex size-12 items-center justify-center rounded-[14px] border"
      >
        <Icon name={open ? "cerrar" : "menu"} size={24} strokeWidth={2} />
      </button>
      <nav
        id={panelId}
        aria-label={T.header.menuMovil}
        hidden={!open}
        className="border-linea bg-noche absolute inset-x-0 top-full border-b px-[clamp(1.125rem,3vw,2rem)] pt-2 pb-6 shadow-[0_24px_40px_rgba(0,0,0,.5)]"
      >
        <ul className="flex flex-col">
          {NAV_IDS.map((id) => {
            const href = ruta(id, lang);
            const active = esActiva(pathname, href, ruta("inicio", lang));
            return (
              <li key={id}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`border-linea-suave flex min-h-12 items-center border-b text-[17px] ${active ? "text-cian" : "text-texto"}`}
                >
                  {T.nav[id]}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={conOrigen(ruta("contacto", lang), "cabecera")}
          className="bg-cian text-tinta mt-4.5 flex min-h-13 items-center justify-center rounded-full font-semibold"
        >
          {T.header.cta}
        </Link>
      </nav>
    </div>
  );
}
