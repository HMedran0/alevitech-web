import Image from "next/image";
import { PortfolioGrid } from "@/components/portafolio/PortfolioGrid";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { proyectos } from "@/content/portafolio";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { t } from "@/content/ui";
import { ruta, type Lang } from "@/lib/i18n";
import { conOrigen, conUtm } from "@/lib/origen";

export function PortafolioView({ lang }: { lang: Lang }) {
  const P = t(lang).portafolio;
  const demos = proyectos(lang).filter((p) => p.tipo === "demo");
  return (
    <>
      <section className="contenedor flex flex-col gap-4.5 pt-[clamp(2.5rem,6vw,5rem)] pb-8">
        <Eyebrow>{P.eyebrow}</Eyebrow>
        <h1 className="font-display text-h1 max-w-[900px] font-bold tracking-[-0.02em]">
          {P.h1a} <span className="text-cian">{P.h1b}</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[680px]">{P.lead}</p>
      </section>
      <section className="contenedor pb-10" aria-labelledby="demos-titulo">
        <Eyebrow>{P.demosEyebrow}</Eyebrow>
        <h2 id="demos-titulo" className="font-display text-h3 mt-2 font-bold">
          {P.demosTitulo}
        </h2>
        <p className="text-texto-3 mt-1.5 mb-6">{P.demosTexto}</p>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
          {demos.map((d) => (
            <li key={d.slug}>
              <Card className="flex h-full flex-col gap-3 overflow-hidden sm:flex-row sm:items-center">
                <Image
                  src={d.imagen.src}
                  alt={d.imagen.alt}
                  width={1500}
                  height={1000}
                  sizes="(min-width: 640px) 200px, 100vw"
                  className="aspect-3/2 w-full object-cover sm:w-[200px] sm:flex-none"
                />
                <div className="flex flex-col gap-2 p-5 sm:pl-1">
                  <h3 className="font-display text-[19px] font-semibold">{d.titulo}</h3>
                  {d.enlace ? (
                    <a
                      href={conUtm(d.enlace.href, "portafolio-demos")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-12 items-center gap-2 self-start rounded-full px-5 font-semibold"
                    >
                      {d.enlace.label} <Icon name="flecha" size={16} strokeWidth={2.2} />
                    </a>
                  ) : null}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      <section className="contenedor pb-[clamp(2.5rem,6vw,4rem)]">
        <PortfolioGrid lang={lang} />
      </section>
      <CtaBanda tono="cian" titulo={P.ctaTitulo} texto={P.ctaTexto}>
        <ButtonLink href={conOrigen(ruta("contacto", lang), "portafolio")}>{P.ctaBoton}</ButtonLink>
      </CtaBanda>
    </>
  );
}
