"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { NAV } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Menú hamburguesa para pantallas menores a `lg`. Se cierra al navegar y con la tecla Escape. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const pathname = usePathname();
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
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((v) => !v)}
        className="border-borde text-texto flex size-12 items-center justify-center rounded-[14px] border"
      >
        <Icon name={open ? "cerrar" : "menu"} size={24} strokeWidth={2} />
      </button>
      <nav
        id={panelId}
        aria-label="Menú móvil"
        hidden={!open}
        className="border-linea bg-noche absolute inset-x-0 top-full border-b px-[clamp(1.125rem,3vw,2rem)] pt-2 pb-6 shadow-[0_24px_40px_rgba(0,0,0,.5)]"
      >
        <ul className="flex flex-col">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-linea-suave flex min-h-12 items-center border-b text-[17px] ${active ? "text-cian" : "text-texto"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/contacto"
          className="bg-cian text-tinta mt-4.5 flex min-h-13 items-center justify-center rounded-full font-semibold"
        >
          Cotiza tu proyecto
        </Link>
      </nav>
    </div>
  );
}
