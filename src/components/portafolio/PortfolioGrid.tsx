"use client";

import Image from "next/image";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { TipoProyecto } from "./TipoProyecto";
import { Icon } from "@/components/ui/Icon";
import { filtrarProyectos, filtros, proyectos, type Categoria } from "@/content/portafolio";
import { t } from "@/content/ui";
import { buildWhatsAppLink } from "@/config/business";
import type { Lang } from "@/lib/i18n";
import { conUtm } from "@/lib/origen";

/** Rejilla del portafolio con filtro por servicio (estado local, sin recargar). */
export function PortfolioGrid({ lang = "es" }: { lang?: Lang }) {
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const P = t(lang).portafolio;
  const visibles = filtrarProyectos(proyectos(lang), filtro);

  return (
    <>
      <div
        role="group"
        aria-label={P.filtroAria}
        className="border-linea flex flex-wrap gap-2.5 border-b pb-7"
      >
        {filtros(lang).map((f) => {
          const on = f.valor === filtro;
          return (
            <button
              key={f.valor}
              type="button"
              aria-pressed={on}
              onClick={() => setFiltro(f.valor)}
              className={`min-h-11 rounded-full border px-5 text-[15px] font-medium transition-colors ${
                on
                  ? "border-cian bg-cian text-tinta"
                  : "border-borde text-texto-2 hover:border-cian hover:text-white"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? P.proyecto : P.proyectos}
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-6 pt-9">
        {visibles.map((p) => (
          <li key={p.slug}>
            <Card interactiva className="flex h-full flex-col overflow-hidden">
              <Image
                src={p.imagen.src}
                alt={p.imagen.alt}
                width={1500}
                height={1000}
                sizes="(min-width: 1240px) 390px, (min-width: 760px) 50vw, 100vw"
                className="aspect-3/2 w-full object-cover"
              />
              <article className="flex flex-1 flex-col gap-3 p-6">
                <span
                  className={`text-[13px] font-semibold tracking-[0.08em] uppercase ${p.categoria === "motion" || p.categoria === "tiendas" ? "text-chispa" : "text-cian"}`}
                >
                  {p.etiqueta}
                </span>
                <TipoProyecto tipo={p.tipo} lang={lang} />
                <h2 className="font-display text-[23px] leading-tight font-semibold">{p.titulo}</h2>
                <p className="text-apagado text-[15px] leading-relaxed">{p.descripcion}</p>
                <ul className="flex flex-wrap gap-2 pt-1" aria-label={P.tecnologias}>
                  {p.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-superficie-2 text-apagado rounded-lg px-3 py-1.5 text-[13px]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {p.enlace ? (
                  <a
                    href={conUtm(p.enlace.href, "portafolio")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cian text-tinta hover:bg-cian-claro mt-auto inline-flex min-h-12 items-center gap-2 self-start rounded-full px-5 pt-0 font-semibold"
                  >
                    {p.enlace.label} <Icon name="flecha" size={16} strokeWidth={2.2} />
                  </a>
                ) : (
                  <a
                    href={buildWhatsAppLink(`portafolio-${p.slug}`, { tema: p.titulo, lang })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cian-claro hover:text-cian mt-auto inline-flex min-h-11 items-center gap-2 self-start font-semibold"
                  >
                    <Icon name="whatsapp" size={18} /> {P.cotizarSimilar}
                  </a>
                )}
              </article>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
