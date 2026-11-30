import Image from "next/image";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { SERVICIOS } from "@/content/servicios";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Servicios",
  description:
    "Backend, frontend, automatización con IA, software a la medida y motion graphics 3D: todo lo que tu producto digital necesita.",
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <>
      <section className="contenedor flex flex-col items-start gap-4.5 pt-[clamp(2.5rem,6vw,5rem)] pb-10">
        <Eyebrow>Servicios</Eyebrow>
        <h1 className="font-display text-h1 max-w-[860px] font-bold tracking-[-0.02em]">
          Todo lo que tu producto digital necesita,{" "}
          <span className="text-cian">bajo un mismo techo</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[720px]">
          Cinco líneas de servicio que se combinan entre sí: desde la base de datos hasta la
          animación 3D que presenta tu producto al mundo.
        </p>
        <nav aria-label="Servicios" className="mt-3">
          <ul className="flex flex-wrap gap-2.5">
            {SERVICIOS.map((s) => (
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

      {SERVICIOS.map((s, i) => {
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
                <ul className="mt-1.5 flex flex-wrap gap-2" aria-label="Tecnologías">
                  {s.tecnologias.map((t) => (
                    <li
                      key={t}
                      className="bg-superficie-2 text-apagado rounded-lg px-3 py-1.5 text-[13px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        );
      })}

      <CtaBanda
        titulo="¿No sabes qué servicio necesitas?"
        texto="Agenda una sesión de diagnóstico y te recomendamos la combinación correcta para tu proyecto."
      >
        <ButtonLink href="/contacto">Agendar diagnóstico</ButtonLink>
      </CtaBanda>
    </>
  );
}
