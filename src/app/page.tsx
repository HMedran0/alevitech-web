import Image from "next/image";
import Link from "next/link";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { buildWhatsAppLink } from "@/config/business";
import { PROYECTOS } from "@/content/portafolio";
import { PROCESO, SERVICIOS } from "@/content/servicios";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Inicio",
  description:
    "ALEVITECH diseña y construye software a la medida, automatiza procesos con IA y crea motion graphics 3D de alta calidad.",
  path: "/",
});

const DESTACADOS = PROYECTOS.filter((p) => p.destacado);

export default function InicioPage() {
  return (
    <>
      <section className="contenedor flex flex-wrap items-center gap-10 pt-[clamp(2.5rem,6vw,4.5rem)] pb-[clamp(2rem,5vw,3.5rem)]">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
          <span className="text-cian-claro inline-flex items-center gap-2.5 self-start rounded-full border border-[#1e3a4f] bg-[#0b1624] px-3.5 py-2 text-sm font-medium">
            <span className="bg-chispa size-2 rounded-full" aria-hidden="true" />
            Software · Inteligencia artificial · Motion 3D
          </span>
          <h1 className="font-display text-h1 font-bold tracking-[-0.02em]">
            Soluciones tech integrales para <span className="text-cian">tu negocio</span>
          </h1>
          <p className="text-lead text-texto-3 max-w-[540px]">
            Diseñamos y construimos software a la medida, automatizamos procesos con IA y creamos
            motion graphics 3D de alta calidad. Un solo equipo, de la idea al lanzamiento.
          </p>
          <div className="mt-2 flex flex-wrap gap-3.5">
            <ButtonLink href="/contacto">
              Empieza ahora <Icon name="flecha" size={18} strokeWidth={2.2} />
            </ButtonLink>
            <ButtonLink href="/portafolio" variant="secundario">
              Ver portafolio
            </ButtonLink>
          </div>
          <ul className="text-tenue mt-5 flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {[
              "Desarrollo full-stack",
              "IA aplicada a procesos reales",
              "Contenido 3D a medida",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" size={18} className="text-cian" strokeWidth={2} />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <Image
            src="/images/hero/hero-a-3d.png"
            alt="Isotipo 3D de ALEVITECH con órbitas y partículas"
            width={1800}
            height={1350}
            priority
            sizes="(min-width: 1240px) 600px, (min-width: 960px) 50vw, 100vw"
            className="hero-img h-auto w-full"
          />
        </div>
      </section>

      <section className="contenedor seccion" aria-labelledby="servicios-titulo">
        <SectionHeader
          eyebrow="Lo que hacemos"
          title="Nuestros servicios"
          link={{ href: "/servicios", label: "Ver todos los servicios" }}
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-4.5">
          {SERVICIOS.map((s) => (
            <li key={s.slug}>
              <Link href={`/servicios#${s.slug}`} className="block h-full">
                <Card interactiva className="flex h-full flex-col overflow-hidden">
                  <Image
                    src={s.imagen.src}
                    alt=""
                    width={1200}
                    height={900}
                    sizes="(min-width: 1240px) 230px, (min-width: 640px) 33vw, 100vw"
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
          eyebrow="Portafolio"
          title="Proyectos destacados"
          link={{ href: "/portafolio", label: "Explorar portafolio" }}
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {DESTACADOS.map((p) => (
            <li key={p.slug}>
              <Link href="/portafolio" className="block h-full">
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
                      className={`text-[13px] font-semibold tracking-[0.08em] uppercase ${p.categoria === "motion" ? "text-chispa" : "text-cian"}`}
                    >
                      {p.etiqueta}
                    </span>
                    <h3 className="font-display text-[21px] font-semibold">{p.titulo}</h3>
                    <p className="text-apagado text-[15px] leading-relaxed">{p.descripcion}</p>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor seccion">
        <Eyebrow>Cómo trabajamos</Eyebrow>
        <h2 className="font-display text-h2 mt-2.5 mb-9 font-bold">
          De la idea al producto, sin vueltas
        </h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4.5">
          {PROCESO.map((p, i) => (
            <li key={p.n}>
              <Card className="flex h-full flex-col gap-3 p-7">
                <span
                  className={`font-display text-[40px] font-bold ${i === PROCESO.length - 1 ? "text-chispa" : "text-cian"}`}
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
            <Eyebrow>Innovación</Eyebrow>
            <h2 className="font-display text-h2 font-bold">
              A la vanguardia de la IA aplicada a negocios
            </h2>
            <p className="text-lead text-texto-3">
              Investigamos y probamos las tecnologías que llegan para que tú las uses cuando ya
              aportan valor real: agentes de IA, visión por computador, analítica en tiempo real y
              experiencias 3D.
            </p>
            <ButtonLink href="/innovacion" variant="secundario" className="mt-1.5 self-start">
              Conoce nuestro laboratorio
            </ButtonLink>
          </div>
          <div className="min-w-0 flex-[1_1_380px] p-[clamp(0.5rem,1.7vw,1.5rem)]">
            <Image
              src="/images/innovacion/red-neuronal.png"
              alt="Esfera de red neuronal con nodos conectados"
              width={1200}
              height={1200}
              sizes="(min-width: 960px) 460px, 90vw"
              className="mx-auto h-auto w-full max-w-[460px]"
            />
          </div>
        </div>
      </section>

      <CtaBanda
        titulo="¿Tienes un proyecto en mente?"
        texto="Cuéntanos tu idea y te enviamos una propuesta con alcance, tiempos y costos."
      >
        <ButtonLink href="/contacto">Conversemos</ButtonLink>
        <ButtonLink href={buildWhatsAppLink("INICIO")} variant="secundario">
          Escríbenos por WhatsApp
        </ButtonLink>
      </CtaBanda>
    </>
  );
}
