"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { buildWhatsAppLink } from "@/config/business";
import {
  textosDiagnostico,
  type Necesidad,
  type Sector,
  type Situacion,
} from "@/content/diagnostico";
import { servicios } from "@/content/servicios";
import { diagnosticar } from "@/lib/diagnostico";
import { ruta, type Lang } from "@/lib/i18n";
import { conUtm } from "@/lib/origen";

type Paso = 0 | 1 | 2 | 3 | 4; // 0 inicio · 1-3 preguntas · 4 resultado

const OPCION =
  "border-borde hover:border-cian bg-superficie flex min-h-13 w-full items-center gap-3 rounded-2xl border px-4.5 py-3 text-left text-[15px] font-medium transition-colors aria-pressed:border-cian aria-pressed:bg-cian-oscuro";

/**
 * Diagnóstico en 30 segundos (spec 010 · AI 1): tres preguntas tocables y una recomendación con
 * WhatsApp prellenado. Reglas en src/lib/diagnostico.ts; sin servidor ni datos guardados.
 */
export function Diagnostico({ lang }: { lang: Lang }) {
  const T = textosDiagnostico(lang);
  const [paso, setPaso] = useState<Paso>(0);
  const [sector, setSector] = useState<Sector>();
  const [necesidad, setNecesidad] = useState<Necesidad>();
  const [situacion, setSituacion] = useState<Situacion>();

  const ir = (p: Paso) => setPaso(p);
  // Tras cada paso, el foco va al nuevo enunciado (lectores de pantalla y teclado).
  useEffect(() => {
    if (paso > 0) document.getElementById("diagnostico-enunciado")?.focus();
  }, [paso]);

  const lista = servicios(lang);
  const nombre = (slug: string) => lista.find((s) => s.slug === slug);

  const pregunta = <T extends string>(
    enunciado: string,
    opciones: { valor: T; texto: string }[],
    actual: T | undefined,
    elegir: (v: T) => void,
    siguiente: Paso,
  ) => (
    <fieldset className="flex flex-col gap-4">
      <legend className="contents">
        <span className="text-tenue text-sm">
          {T.paso} {paso} {T.de} 3
        </span>
        <h3
          id="diagnostico-enunciado"
          tabIndex={-1}
          className="font-display mt-1 mb-2 text-[22px] font-semibold outline-none"
        >
          {enunciado}
        </h3>
      </legend>
      <div className="bg-superficie-2 h-1.5 overflow-hidden rounded-full" aria-hidden="true">
        <div
          className="bg-cian h-full transition-[width]"
          style={{ width: `${(paso / 3) * 100}%` }}
        />
      </div>
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {opciones.map((o) => (
          <li key={o.valor}>
            <button
              type="button"
              className={OPCION}
              aria-pressed={actual === o.valor}
              onClick={() => {
                elegir(o.valor);
                ir(siguiente);
              }}
            >
              {o.texto}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => ir((paso - 1) as Paso)}
        className="text-cian-claro inline-flex min-h-11 items-center self-start text-sm font-semibold underline underline-offset-4"
      >
        {T.atras}
      </button>
    </fieldset>
  );

  let contenido;
  if (paso === 0) {
    contenido = (
      <button
        type="button"
        onClick={() => ir(1)}
        className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-13 items-center gap-2.5 self-start rounded-full px-6.5 font-semibold"
      >
        {T.empezar} <Icon name="flecha" size={18} strokeWidth={2.2} />
      </button>
    );
  } else if (paso === 1) {
    contenido = pregunta(T.p1, T.sectores, sector, setSector, 2);
  } else if (paso === 2) {
    contenido = pregunta(T.p2, T.necesidades, necesidad, setNecesidad, 3);
  } else if (paso === 3) {
    contenido = pregunta(T.p3, T.situaciones, situacion, setSituacion, 4);
  } else if (sector && necesidad && situacion) {
    const d = diagnosticar({ sector, necesidad, situacion });
    const principal = nombre(d.principal)!;
    const complemento = nombre(d.complemento)!;
    const texto = (lista: { valor: string; texto: string }[], v: string) =>
      lista.find((o) => o.valor === v)?.texto ?? v;
    const wa = buildWhatsAppLink(lang === "en" ? "assessment" : "diagnostico", {
      lang,
      frase: T.mensaje.replace("{servicio}", principal.nombre),
      extra: [
        `${T.lineaSector}: ${texto(T.sectores, sector)}`,
        `${T.lineaNecesidad}: ${texto(T.necesidades, necesidad)}`,
        `${T.lineaHoy}: ${texto(T.situaciones, situacion)}`,
      ].join("\n"),
    });
    contenido = (
      <div className="flex flex-col gap-4" aria-live="polite">
        <span className="text-tenue text-sm">{T.resultado}</span>
        <h3
          id="diagnostico-enunciado"
          tabIndex={-1}
          className="font-display text-cian -mt-2 text-[26px] font-bold outline-none"
        >
          {principal.nombre}
        </h3>
        <p className="text-texto-3 max-w-[560px]">{principal.resumen}</p>
        <p className="text-texto-2 text-[15px]">
          {T.complemento}: <strong>{complemento.nombre}</strong>
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-semibold"
          >
            <Icon name="whatsapp" /> {T.whatsapp}
          </a>
          <a
            href={`${ruta("servicios", lang)}#${principal.slug}`}
            className="border-borde text-texto hover:border-cian inline-flex min-h-12 items-center rounded-full border px-6 font-semibold"
          >
            {T.verServicio}
          </a>
          {d.demo ? (
            <a
              href={conUtm(d.demo.url, "diagnostico")}
              target="_blank"
              rel="noopener noreferrer"
              className="border-borde text-texto hover:border-chispa inline-flex min-h-12 items-center rounded-full border px-6 font-semibold"
            >
              {T.probarDemo}
            </a>
          ) : null}
        </div>
        <p className="text-tenue text-[13px]">{T.aviso}</p>
        <button
          type="button"
          onClick={() => {
            setSector(undefined);
            setNecesidad(undefined);
            setSituacion(undefined);
            ir(1);
          }}
          className="text-cian-claro inline-flex min-h-11 items-center self-start text-sm font-semibold underline underline-offset-4"
        >
          {T.reiniciar}
        </button>
      </div>
    );
  }

  return (
    <section id="diagnostico" className="contenedor seccion" aria-labelledby="diagnostico-titulo">
      <div className="rounded-bloque border-linea bg-superficie flex flex-col gap-5 border p-[clamp(1.25rem,4vw,2.5rem)]">
        <div>
          <span className="text-chispa text-[13px] font-semibold tracking-[0.12em] uppercase">
            {T.eyebrow}
          </span>
          <h2 id="diagnostico-titulo" className="font-display text-h2 mt-2 font-bold">
            {T.titulo}
          </h2>
          {paso === 0 ? <p className="text-texto-3 text-lead mt-2">{T.lead}</p> : null}
        </div>
        {contenido}
      </div>
    </section>
  );
}
