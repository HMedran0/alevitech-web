import Image from "next/image";
import { Diagnostico } from "@/components/secciones/Diagnostico";
import { TipoProyecto } from "@/components/portafolio/TipoProyecto";
import Link from "next/link";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { buildWhatsAppLink } from "@/config/business";
import { proyectos } from "@/content/portafolio";
import { proceso, servicios } from "@/content/servicios";
import { t } from "@/content/ui";
import { ruta, type Lang } from "@/lib/i18n";
import { conOrigen, conUtm } from "@/lib/origen";

export function InicioView({ lang }: { lang: Lang }) {
  const T = t(lang);
  const I = T.inicio;
  const destacados = proyectos(lang).filter((p) => p.destacado);
  const pasos = proceso(lang);
  return (
    <>
      <section className="contenedor flex flex-wrap items-center gap-10 pt-[clamp(2.5rem,6vw,4.5rem)] pb-[clamp(2rem,5vw,3.5rem)]">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
          <span className="text-cian-claro inline-flex items-center gap-2.5 self-start rounded-full border border-[#1e3a4f] bg-[#0b1624] px-3.5 py-2 text-sm font-medium">
            <span className="bg-chispa size-2 rounded-full" aria-hidden="true" />
            {I.badge}
          </span>
          <h1 className="font-display text-h1 font-bold tracking-[-0.02em]">
            {I.h1a} <span className="text-cian">{I.h1b}</span>
          </h1>
          <p className="text-lead text-texto-3 max-w-[560px]">{I.lead}</p>
          <div className="mt-2 flex flex-wrap gap-3.5">
            <ButtonLink href={conOrigen(ruta("contacto", lang), "inicio")}>
              {I.empieza} <Icon name="flecha" size={18} strokeWidth={2.2} />
            </ButtonLink>
            <ButtonLink href={ruta("portafolio", lang)} variant="secundario">
              {I.verPortafolio}
            </ButtonLink>
          </div>
          <ul className="text-tenue mt-5 flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {[I.check1, I.check2, I.check3].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Icon name="check" size={18} className="text-cian" strokeWidth={2} />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <Image
            src="/images/hero/hero-a-3d.png"
            alt={I.heroAlt}
            width={1800}
            height={1350}
            priority
            sizes="(min-width: 1240px) 600px, (min-width: 960px) 50vw, 100vw"
            className="hero-img h-auto w-full"
          />
        </div>
      </section>

      <Diagnostico lang={lang} />

      <section className="contenedor seccion">
        <SectionHeader
          eyebrow={I.servEyebrow}
          title={I.servTitulo}
          link={{ href: ruta("servicios", lang), label: I.servLink }}
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-4.5">
          {servicios(lang).map((s) => (
            <li key={s.slug}>
              <Link href={`${ruta("servicios", lang)}#${s.slug}`} className="block h-full">
                <Card
                  interactiva
                  acento={s.acento}
                  className="flex h-full flex-col overflow-hidden"
                >
                  <Image
                    src={s.imagen.src}
                    alt=""
                    width={1200}
                    height={900}
                    sizes="(min-width: 1240px) 290px, (min-width: 640px) 45vw, 100vw"
                    className="aspect-4/3 w-full bg-[#0a1020] object-cover"
                  />
                  <div className="flex flex-col gap-2 p-5 pb-6">
                    <h3 className="font-display text-[19px] font-semibold">{s.nombre}</h3>
                    <p className="text-apagado text-sm leading-relaxed">{s.resumen}</p>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor seccion">
        <SectionHeader
          eyebrow={I.portEyebrow}
          title={I.portTitulo}
          link={{ href: ruta("portafolio", lang), label: I.portLink }}
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {destacados.map((p) => (
            <li key={p.slug}>
              {p.enlace ? (
                <a
                  href={conUtm(p.enlace.href, "inicio")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                  aria-label={`${p.titulo} — ${p.enlace.label} (${lang === "en" ? "opens in a new tab" : "abre en una pestaña nueva"})`}
                >
                  <Card interactiva className="h-full overflow-hidden">
                    <Image
                      src={p.imagen.src}
                      alt={p.imagen.alt}
                      width={1500}
                      height={1000}
                      sizes="(min-width: 1240px) 390px, (min-width: 700px) 50vw, 100vw"
                      className="aspect-3/2 w-full object-cover"
                    />
                    <div className="flex flex-col gap-2.5 p-6">
                      <span
                        className={`text-[13px] font-semibold tracking-[0.08em] uppercase ${p.categoria === "motion" || p.categoria === "tiendas" ? "text-chispa" : "text-cian"}`}
                      >
                        {p.etiqueta}
                      </span>
                      <TipoProyecto tipo={p.tipo} lang={lang} />
                      <h3 className="font-display text-[21px] font-semibold">{p.titulo}</h3>
                      <p className="text-apagado text-[15px] leading-relaxed">{p.descripcion}</p>
                    </div>
                  </Card>
                </a>
              ) : (
                <Link href={ruta("portafolio", lang)} className="block h-full">
                  <Card interactiva className="h-full overflow-hidden">
                    <Image
                      src={p.imagen.src}
                      alt={p.imagen.alt}
                      width={1500}
                      height={1000}
                      sizes="(min-width: 1240px) 390px, (min-width: 700px) 50vw, 100vw"
                      className="aspect-3/2 w-full object-cover"
                    />
                    <div className="flex flex-col gap-2.5 p-6">
                      <span
                        className={`text-[13px] font-semibold tracking-[0.08em] uppercase ${p.categoria === "motion" || p.categoria === "tiendas" ? "text-chispa" : "text-cian"}`}
                      >
                        {p.etiqueta}
                      </span>
                      <TipoProyecto tipo={p.tipo} lang={lang} />
                      <h3 className="font-display text-[21px] font-semibold">{p.titulo}</h3>
                      <p className="text-apagado text-[15px] leading-relaxed">{p.descripcion}</p>
                    </div>
                  </Card>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor seccion">
        <Eyebrow>{I.procEyebrow}</Eyebrow>
        <h2 className="font-display text-h2 mt-2.5 mb-9 font-bold">{I.procTitulo}</h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4.5">
          {pasos.map((p, i) => (
            <li key={p.n}>
              <Card className="flex h-full flex-col gap-3 p-7">
                <span
                  className={`font-display text-[40px] font-bold ${i === pasos.length - 1 ? "text-chispa" : "text-cian"}`}
                >
                  {p.n}
                </span>
                <h3 className="font-display text-xl font-semibold">{p.titulo}</h3>
                <p className="text-apagado text-[15px] leading-relaxed">{p.texto}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className="contenedor seccion">
        <div className="rounded-bloque flex flex-wrap items-center overflow-hidden border border-[#1e3a4f] bg-[#081321]">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4.5 p-[clamp(1.6rem,4vw,3.5rem)]">
            <Eyebrow>{I.innoEyebrow}</Eyebrow>
            <h2 className="font-display text-h2 font-bold">{I.innoTitulo}</h2>
            <p className="text-lead text-texto-3">{I.innoTexto}</p>
            <ButtonLink
              href={ruta("innovacion", lang)}
              variant="secundario"
              className="mt-1.5 self-start"
            >
              {I.innoBoton}
            </ButtonLink>
          </div>
          <div className="min-w-0 flex-[1_1_380px] p-[clamp(0.5rem,1.7vw,1.5rem)]">
            <Image
              src="/images/innovacion/red-neuronal.png"
              alt={I.innoAlt}
              width={1200}
              height={1200}
              sizes="(min-width: 960px) 460px, 90vw"
              className="mx-auto h-auto w-full max-w-[460px]"
            />
          </div>
        </div>
      </section>

      <CtaBanda titulo={I.ctaTitulo} texto={I.ctaTexto}>
        <ButtonLink href={conOrigen(ruta("contacto", lang), "inicio-final")}>
          {T.comun.conversemos}
        </ButtonLink>
        <ButtonLink
          href={buildWhatsAppLink(lang === "en" ? "HOME" : "INICIO", { lang })}
          variant="secundario"
        >
          {T.comun.whatsapp}
        </ButtonLink>
      </CtaBanda>
    </>
  );
}
