"use client";

import Image from "next/image";
import Link from "next/link";
import { NAV_IDS, t } from "@/content/ui";
import { ruta } from "@/lib/i18n";
import { conOrigen } from "@/lib/origen";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { esActiva, useLang } from "./useLang";

export function SiteHeader() {
  const { lang, pathname } = useLang();
  const T = t(lang);
  const inicio = ruta("inicio", lang);
  return (
    <header className="cabecera border-linea bg-noche/90 sticky top-0 z-20 border-b pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="contenedor relative flex items-center justify-between gap-4 py-3">
        <Link href={inicio} aria-label={T.header.inicioAria} className="flex min-h-11 items-center">
          <Image
            src="/images/marca/alevitech-logo-horizontal-oscuro.svg"
            alt="ALEVITECH"
            width={207}
            height={36}
            priority
            className="h-[clamp(28px,2.6vw,36px)] w-auto"
          />
        </Link>
        <nav aria-label={T.header.principal} className="hidden items-center gap-7 lg:flex">
          {NAV_IDS.map((id) => {
            const href = ruta(id, lang);
            const active = esActiva(pathname, href, inicio);
            return (
              <Link
                key={id}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 px-1 py-2.5 text-[15px] font-medium ${active ? "border-cian text-cian" : "text-texto-2 border-transparent hover:text-white"}`}
              >
                {T.nav[id]}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link
            href={conOrigen(ruta("contacto", lang), "cabecera")}
            className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-11 items-center rounded-full px-5.5 text-[15px] font-semibold"
          >
            {T.header.cta}
          </Link>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
