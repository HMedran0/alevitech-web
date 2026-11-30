import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/config/business";
import { NAV } from "@/config/site";
import { SERVICIOS } from "@/content/servicios";
import { Icon, type IconName } from "@/components/ui/Icon";

const REDES: { key: keyof typeof BUSINESS.social; label: string; icon: IconName }[] = [
  { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "youtube", label: "YouTube", icon: "youtube" },
  { key: "github", label: "GitHub", icon: "github" },
];

const H = "font-display mb-1.5 text-[15px] font-semibold tracking-[0.08em] text-texto uppercase";

export function SiteFooter() {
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
          <p className="text-apagado text-[15px] leading-relaxed">{BUSINESS.description}</p>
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
        <nav aria-label="Pie de página" className="flex flex-col gap-2">
          <h2 className={H}>Navegación</h2>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-apagado hover:text-chispa-clara py-1 text-[15px]"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3">
          <h2 className={H}>Servicios</h2>
          {SERVICIOS.map((s) => (
            <Link
              key={s.slug}
              href={`/servicios#${s.slug}`}
              className="text-apagado hover:text-chispa-clara text-[15px]"
            >
              {s.nombre}
            </Link>
          ))}
        </div>
        <div className="text-apagado flex flex-col gap-3 text-[15px]">
          <h2 className={H}>Contacto</h2>
          <span>{BUSINESS.email}</span>
          <span>{BUSINESS.phoneDisplay}</span>
          <span>{BUSINESS.city}</span>
        </div>
      </div>
      <div className="contenedor border-linea-suave text-tenue flex flex-wrap justify-between gap-3 border-t pt-5 pb-8 text-sm">
        <span>© {new Date().getFullYear()} ALEVITECH. Todos los derechos reservados.</span>
        <span>Hecho con código, datos y creatividad.</span>
      </div>
    </footer>
  );
}
