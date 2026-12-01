import Image from "next/image";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { servicios } from "@/content/servicios";
import { t } from "@/content/ui";
import { Icon } from "@/components/ui/Icon";
import { buildWhatsAppLink } from "@/config/business";
import { ruta, type Lang } from "@/lib/i18n";
import { conOrigen } from "@/lib/origen";

export function ServiciosView({ lang }: { lang: Lang }) {
  const S = t(lang).servicios;
  const lista = servicios(lang);
  return (
    <>
      <section className="contenedor flex flex-col items-start gap-4.5 pt-[clamp(2.5rem,6vw,5rem)] pb-10">
        <Eyebrow>{S.eyebrow}</Eyebrow>
        <h1 className="font-display text-h1 max-w-[880px] font-bold tracking-[-0.02em]">
          {S.h1a} <span className="text-cian">{S.h1b}</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[720px]">{S.lead}</p>
        <nav aria-label={S.navAria} className="mt-3">
          <ul className="flex flex-wrap gap-2.5">
            {lista.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="border-borde text-texto hover:border-cian inline-flex min-h-11 items-center rounded-full border px-4.5 text-sm font-medium"
                >
                  {s.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {lista.map((s, i) => {
        const invertido = i % 2 === 1;
        const acento = s.acento === "chispa" ? "text-chispa" : "text-cian";
        return (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-titulo`}
            className="contenedor flex flex-wrap items-center gap-[clamp(1.75rem,4vw,3rem)] py-[clamp(1.75rem,4vw,2.5rem)]"
          >
            <div
              className={`rounded-bloque min-w-0 flex-[1_1_440px] overflow-hidden border bg-[#0a1020] ${s.acento === "chispa" ? "border-[#3b2414]" : "border-linea"} ${invertido ? "lg:order-2" : ""}`}
            >
              <Image
                src={s.imagen.src}
                alt={s.imagen.alt}
                width={1200}
                height={900}
                sizes="(min-width: 1240px) 590px, (min-width: 960px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
              <span
                className={`font-display text-[15px] font-bold tracking-[0.1em] uppercase ${acento}`}
              >
                {s.numero} · {s.nombre}
              </span>
              <h2 id={`${s.slug}-titulo`} className="font-display text-h3 font-bold">
                {s.titulo}
              </h2>
              <p className="text-lead text-texto-3">{s.descripcion}</p>
              <ul className="text-texto-2 mt-1 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-2.5 text-[15px]">
                {s.entregables.map((e) => (
                  <li key={e}>
                    <span aria-hidden="true" className={acento}>
                      ▸{" "}
                    </span>
                    {e}
                  </li>
                ))}
              </ul>
              {s.tecnologias.length > 0 ? (
                <ul className="mt-1.5 flex flex-wrap gap-2" aria-label={S.tecnologias}>
                  {s.tecnologias.map((x) => (
                    <li
                      key={x}
                      className="bg-superficie-2 text-apagado rounded-lg px-3 py-1.5 text-[13px]"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              ) : null}
              <a
                href={buildWhatsAppLink(`servicios-${s.slug}`, { tema: s.nombre, lang })}
                target="_blank"
                rel="noopener noreferrer"
                className="border-borde text-texto hover:border-cian mt-2 inline-flex min-h-12 items-center gap-2.5 self-start rounded-full border px-5 font-semibold"
              >
                <Icon name="whatsapp" /> {S.cotizar}
              </a>
            </div>
          </section>
        );
      })}

      <CtaBanda titulo={S.ctaTitulo} texto={S.ctaTexto}>
        <ButtonLink href={conOrigen(ruta("contacto", lang), "servicios")}>{S.ctaBoton}</ButtonLink>
      </CtaBanda>
    </>
  );
}
