import { PortfolioGrid } from "@/components/portafolio/PortfolioGrid";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { t } from "@/content/ui";
import { ruta, type Lang } from "@/lib/i18n";
import { conOrigen } from "@/lib/origen";

export function PortafolioView({ lang }: { lang: Lang }) {
  const P = t(lang).portafolio;
  return (
    <>
      <section className="contenedor flex flex-col gap-4.5 pt-[clamp(2.5rem,6vw,5rem)] pb-8">
        <Eyebrow>{P.eyebrow}</Eyebrow>
        <h1 className="font-display text-h1 max-w-[900px] font-bold tracking-[-0.02em]">
          {P.h1a} <span className="text-cian">{P.h1b}</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[680px]">{P.lead}</p>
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
