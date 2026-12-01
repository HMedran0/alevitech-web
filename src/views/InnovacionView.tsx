import Image from "next/image";
import { ArticuloCard } from "@/components/blog/ArticuloCard";
import { NewsletterForm } from "@/components/contacto/NewsletterForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { areas } from "@/content/innovacion";
import { t } from "@/content/ui";
import { cargarArticulos } from "@/lib/blog";
import { ruta, type Lang } from "@/lib/i18n";

export function InnovacionView({ lang }: { lang: Lang }) {
  const T = t(lang);
  const N = T.innovacion;
  return (
    <>
      <section className="contenedor flex flex-wrap items-center gap-10 pt-[clamp(2.5rem,5vw,4rem)] pb-10">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
          <Eyebrow>{N.eyebrow}</Eyebrow>
          <h1 className="font-display text-h1 font-bold tracking-[-0.02em]">
            {N.h1a} <span className="text-cian">{N.h1b}</span>
          </h1>
          <p className="text-lead text-texto-3 max-w-[560px]">{N.lead}</p>
          <ButtonLink href="#areas" className="self-start">
            {N.explorar}
          </ButtonLink>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <Image
            src="/images/innovacion/red-neuronal.png"
            alt={T.inicio.innoAlt}
            width={1200}
            height={1200}
            priority
            sizes="(min-width: 960px) 560px, 100vw"
            className="hero-img mx-auto h-auto w-full max-w-[560px]"
          />
        </div>
      </section>

      <section id="areas" className="contenedor seccion" aria-labelledby="areas-titulo">
        <h2 id="areas-titulo" className="font-display text-h2 mb-8 font-bold">
          {N.areasTitulo}
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4.5">
          {areas(lang).map((a) => (
            <li key={a.titulo}>
              <Card acento={a.acento} className="flex h-full flex-col gap-3.5 p-7">
                <span
                  className={`flex size-13 items-center justify-center rounded-[14px] ${a.acento === "chispa" ? "bg-chispa-oscura text-chispa" : "bg-cian-oscuro text-cian"}`}
                >
                  <Icon name={a.icono} size={26} />
                </span>
                <h3 className="font-display text-[21px] font-semibold">{a.titulo}</h3>
                <p className="text-apagado text-[15px] leading-relaxed">{a.texto}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor seccion">
        <SectionHeader
          eyebrow={N.blogEyebrow}
          title={N.blogTitulo}
          link={{ href: ruta("blog", lang), label: N.blogLink }}
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          {cargarArticulos({ lang })
            .slice(0, 3)
            .map((a) => (
              <li key={a.slug}>
                <ArticuloCard articulo={a} lang={lang} />
              </li>
            ))}
        </ul>
      </section>

      <section className="contenedor pt-[clamp(2.25rem,5vw,3rem)] pb-[clamp(3.5rem,8vw,6rem)]">
        <div className="rounded-bloque flex flex-wrap items-center justify-between gap-7 border border-[#1e3a4f] bg-[#081321] p-[clamp(1.6rem,3.5vw,3rem)]">
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="font-display mb-2.5 text-[clamp(1.5rem,1.25rem+1vw,2rem)] font-bold">
              {N.nlTitulo}
            </h2>
            <p className="text-texto-3">{N.nlTexto}</p>
          </div>
          <NewsletterForm lang={lang} />
        </div>
      </section>
    </>
  );
}
