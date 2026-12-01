"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { BUSINESS } from "@/config/business";
import { servicios } from "@/content/servicios";
import { NAV_IDS, t } from "@/content/ui";
import { ruta } from "@/lib/i18n";
import { useLang } from "./useLang";

const REDES: { key: keyof typeof BUSINESS.social; label: string; icon: IconName }[] = [
  { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "youtube", label: "YouTube", icon: "youtube" },
  { key: "github", label: "GitHub", icon: "github" },
];

const H = "font-display mb-1.5 text-[15px] font-semibold tracking-[0.08em] text-texto uppercase";

export function SiteFooter() {
  const { lang } = useLang();
  const T = t(lang);
  const redes = REDES.filter((r) => BUSINESS.social[r.key]);
  return (
    <footer className="border-linea bg-pie border-t pb-[env(safe-area-inset-bottom)]">
      <div className="contenedor grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-[clamp(1.75rem,3vw,2.5rem)] pt-[clamp(2.5rem,4.5vw,4rem)] pb-8">
        <div className="flex flex-col gap-4.5">
          <Image
            src="/images/marca/alevitech-logo-horizontal-oscuro.svg"
            alt="ALEVITECH"
            width={195}
            height={34}
            className="h-8.5 w-auto self-start"
          />
          <p className="text-apagado text-[15px] leading-relaxed">{T.footer.descripcion}</p>
          {redes.length > 0 ? (
            <ul className="flex flex-wrap gap-2.5">
              {redes.map((r) => (
                <li key={r.key}>
                  <a
                    href={BUSINESS.social[r.key]}
                    aria-label={r.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-borde text-texto hover:border-cian flex size-11 items-center justify-center rounded-xl border"
                  >
                    <Icon name={r.icon} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <nav aria-label={T.footer.pie} className="flex flex-col gap-2">
          <h2 className={H}>{T.footer.navegacion}</h2>
          {NAV_IDS.map((id) => (
            <Link
              key={id}
              href={ruta(id, lang)}
              className="text-apagado hover:text-chispa-clara py-1 text-[15px]"
            >
              {T.nav[id]}
            </Link>
          ))}
          <Link
            href={ruta("blog", lang)}
            className="text-apagado hover:text-chispa-clara py-1 text-[15px]"
          >
            {T.nav.blog}
          </Link>
        </nav>
        <div className="flex flex-col gap-2">
          <h2 className={H}>{T.footer.servicios}</h2>
          {servicios(lang).map((s) => (
            <Link
              key={s.slug}
              href={`${ruta("servicios", lang)}#${s.slug}`}
              className="text-apagado hover:text-chispa-clara py-0.5 text-[15px]"
            >
              {s.nombre}
            </Link>
          ))}
        </div>
        <div className="text-apagado flex flex-col gap-3 text-[15px]">
          <h2 className={H}>{T.footer.contacto}</h2>
          <a href={`mailto:${BUSINESS.email}`} className="hover:text-chispa-clara">
            {BUSINESS.email}
          </a>
          <a href={`tel:+${BUSINESS.whatsapp}`} className="hover:text-chispa-clara">
            {BUSINESS.phoneDisplay}
          </a>
          <span>{lang === "en" ? BUSINESS.addressEn : BUSINESS.address}</span>
        </div>
      </div>
      <div className="contenedor border-linea-suave text-tenue flex flex-wrap justify-between gap-3 border-t pt-5 pb-8 text-sm">
        <span>
          © {new Date().getFullYear()} ALEVITECH. {T.footer.derechos}
        </span>
        <span>{T.footer.lema}</span>
      </div>
    </footer>
  );
}
