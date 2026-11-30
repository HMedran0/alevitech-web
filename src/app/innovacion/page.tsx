import Image from "next/image";
import { ArticuloCard } from "@/components/blog/ArticuloCard";
import { NewsletterForm } from "@/components/contacto/NewsletterForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { AREAS } from "@/content/innovacion";
import { cargarArticulos } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Innovación",
  description:
    "El laboratorio de ALEVITECH: agentes de IA, visión por computador, analítica en tiempo real y experiencias 3D aplicadas a negocios.",
  path: "/innovacion",
});

export default function InnovacionPage() {
  return (
    <>
      <section className="contenedor flex flex-wrap items-center gap-10 pt-[clamp(2.5rem,5vw,4rem)] pb-10">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
          <Eyebrow>Laboratorio ALEVITECH</Eyebrow>
          <h1 className="font-display text-h1 font-bold tracking-[-0.02em]">
            Innovación que llega a tu negocio{" "}
            <span className="text-cian">antes que a la competencia</span>
          </h1>
          <p className="text-lead text-texto-3 max-w-[560px]">
            Dedicamos tiempo a investigar, prototipar y validar nuevas tecnologías. Lo que funciona,
            lo convertimos en soluciones listas para producción.
          </p>
          <ButtonLink href="#areas" className="self-start">
            Explorar áreas de investigación
          </ButtonLink>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <Image
            src="/images/innovacion/red-neuronal.png"
            alt="Esfera de red neuronal con nodos conectados"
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
          Áreas de investigación
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4.5">
          {AREAS.map((a) => (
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

      <section className="contenedor seccion" aria-labelledby="blog-titulo">
        <SectionHeader
          eyebrow="Blog"
          title="A la vanguardia tech"
          link={{ href: "/innovacion/blog", label: "Ver todos los artículos" }}
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          {cargarArticulos()
            .slice(0, 3)
            .map((a) => (
              <li key={a.slug}>
                <ArticuloCard articulo={a} />
              </li>
            ))}
        </ul>
      </section>

      <section className="contenedor pt-[clamp(2.25rem,5vw,3rem)] pb-[clamp(3.5rem,8vw,6rem)]">
        <div className="rounded-bloque flex flex-wrap items-center justify-between gap-7 border border-[#1e3a4f] bg-[#081321] p-[clamp(1.6rem,3.5vw,3rem)]">
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="font-display mb-2.5 text-[clamp(1.5rem,1.25rem+1vw,2rem)] font-bold">
              Recibe lo nuevo del laboratorio
            </h2>
            <p className="text-texto-3">
              Un correo al mes con experimentos, guías y novedades de IA aplicada.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
