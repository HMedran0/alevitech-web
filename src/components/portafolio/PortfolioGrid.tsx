"use client";

import Image from "next/image";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { FILTROS, PROYECTOS, filtrarProyectos, type Categoria } from "@/content/portafolio";

/** Rejilla del portafolio con filtro por servicio (estado local, sin recargar). */
export function PortfolioGrid() {
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const visibles = filtrarProyectos(PROYECTOS, filtro);

  return (
    <>
      <div
        role="group"
        aria-label="Filtrar proyectos por servicio"
        className="border-linea flex flex-wrap gap-2.5 border-b pb-7"
      >
        {FILTROS.map((f) => {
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
        {visibles.length} {visibles.length === 1 ? "proyecto" : "proyectos"}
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
                  className={`text-[13px] font-semibold tracking-[0.08em] uppercase ${p.categoria === "motion" ? "text-chispa" : "text-cian"}`}
                >
                  {p.etiqueta}
                </span>
                <h2 className="font-display text-[23px] leading-tight font-semibold">{p.titulo}</h2>
                <p className="text-apagado text-[15px] leading-relaxed">{p.descripcion}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Tecnologías">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="bg-superficie-2 text-apagado rounded-lg px-3 py-1.5 text-[13px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
