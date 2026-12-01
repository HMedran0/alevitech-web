import Image from "next/image";
import { ContactForm } from "@/components/contacto/ContactForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { t } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

export function ContactoView({ lang }: { lang: Lang }) {
  const T = t(lang);
  const C = T.contacto;
  const datos: { icon: IconName; label: string; valor: string; href?: string; chispa?: boolean }[] =
    [
      { icon: "correo", label: C.correo, valor: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
      {
        icon: "telefono",
        label: C.telefono,
        valor: BUSINESS.phoneDisplay,
        href: `tel:+${BUSINESS.whatsapp}`,
      },
      {
        icon: "ubicacion",
        label: C.ubicacion,
        valor: lang === "en" ? BUSINESS.addressEn : BUSINESS.address,
        chispa: true,
      },
    ];
  return (
    <>
      <section className="contenedor flex flex-col gap-4 pt-[clamp(2.5rem,6vw,4.5rem)] pb-6">
        <Eyebrow>{C.eyebrow}</Eyebrow>
        <h1 className="font-display text-h1 font-bold tracking-[-0.02em]">
          {C.h1a} <span className="text-cian">{C.h1b}</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[640px]">{C.lead}</p>
      </section>
      <section className="contenedor flex flex-wrap items-start gap-7 pt-8 pb-[clamp(3.5rem,8vw,6rem)]">
        <div className="rounded-bloque border-linea bg-superficie min-w-0 flex-[999_1_560px] border p-[clamp(1.375rem,3vw,2.5rem)]">
          <ContactForm lang={lang} />
        </div>
        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4" aria-label={C.datosAria}>
          <ul className="rounded-tarjeta border-linea bg-superficie flex flex-col gap-5 border p-7">
            {datos.map((d) => (
              <li key={d.label} className="flex items-start gap-4">
                <span
                  className={`flex size-11.5 flex-none items-center justify-center rounded-xl ${d.chispa ? "bg-chispa-oscura text-chispa" : "bg-cian-oscuro text-cian"}`}
                >
                  <Icon name={d.icon} size={22} />
                </span>
                <div>
                  <div className="text-tenue text-[13px]">{d.label}</div>
                  {d.href ? (
                    <a href={d.href} className="text-texto hover:text-cian-claro font-medium">
                      {d.valor}
                    </a>
                  ) : (
                    <div className="font-medium">{d.valor}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="rounded-tarjeta border-linea overflow-hidden border">
            <Image
              src="/images/contacto/mapa.png"
              alt={
                lang === "en"
                  ? "Stylized map with a location pin"
                  : "Mapa estilizado con un marcador de ubicación"
              }
              width={1400}
              height={980}
              sizes="(min-width: 960px) 360px, 100vw"
              className="aspect-10/7 w-full object-cover"
            />
          </div>
          <a
            href={buildWhatsAppLink(lang === "en" ? "CONTACT" : "CONTACTO", undefined, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="border-borde text-texto hover:border-cian flex min-h-13.5 items-center justify-center gap-2.5 rounded-2xl border font-semibold"
          >
            <Icon name="whatsapp" /> {T.comun.whatsapp}
          </a>
        </aside>
      </section>
    </>
  );
}
