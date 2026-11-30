import { PortfolioGrid } from "@/components/portafolio/PortfolioGrid";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portafolio",
  description:
    "Casos de éxito de ALEVITECH: plataformas, apps, automatizaciones con IA y piezas de motion graphics 3D.",
  path: "/portafolio",
});

export default function PortafolioPage() {
  return (
    <>
      <section className="contenedor flex flex-col gap-4.5 pt-[clamp(2.5rem,6vw,5rem)] pb-8">
        <Eyebrow>Portafolio</Eyebrow>
        <h1 className="font-display text-h1 max-w-[900px] font-bold tracking-[-0.02em]">
          Casos de éxito y productos que <span className="text-cian">ya están funcionando</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[680px]">
          Una muestra de lo que construimos: plataformas, apps, automatizaciones y piezas 3D. Filtra
          por tipo de servicio.
        </p>
      </section>
      <section className="contenedor pb-[clamp(2.5rem,6vw,4rem)]">
        <PortfolioGrid />
      </section>
      <CtaBanda
        tono="cian"
        titulo="Tu proyecto puede ser el siguiente"
        texto="Te mostramos casos similares al tuyo en una llamada de 30 minutos."
      >
        <ButtonLink href="/contacto">Agendar llamada</ButtonLink>
      </CtaBanda>
    </>
  );
}
