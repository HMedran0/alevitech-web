"use client";

import { useState, type FormEvent } from "react";
import { useOrigen } from "./useOrigen";
import { Icon } from "@/components/ui/Icon";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { servicios, type ServicioSlug } from "@/content/servicios";
import { t } from "@/content/ui";
import {
  opcionesPresupuesto,
  LIMITES,
  resumenContacto,
  validarContacto,
  type DatosContacto,
  type ErroresContacto,
} from "@/lib/contacto";
import type { Lang } from "@/lib/i18n";

const CAMPO =
  "min-h-13 rounded-xl border border-borde bg-noche px-4 text-base text-texto placeholder:text-tenue aria-[invalid=true]:border-chispa";
const ETIQUETA = "flex flex-col gap-2 text-sm font-medium text-texto-2";

/**
 * Formulario de propuesta. Valida en el cliente y, mientras no exista backend de envío (H-012),
 * entrega el mensaje armado para enviarlo por WhatsApp o correo. No envía datos a ningún servidor.
 */
export function ContactForm({ lang = "es" }: { lang?: Lang }) {
  const F = t(lang).form;
  const presupuestos = opcionesPresupuesto(F.presupuestos);
  const lista = servicios(lang);
  const nombres = Object.fromEntries(lista.map((s) => [s.slug, s.nombre]));
  const [datos, setDatos] = useState<DatosContacto>({
    nombre: "",
    correo: "",
    telefono: "",
    empresa: "",
    servicios: [],
    presupuesto: presupuestos[0] ?? "",
    mensaje: "",
    acepta: false,
  });
  const [errores, setErrores] = useState<ErroresContacto>({});
  const [listo, setListo] = useState(false);
  // Contexto del botón que trajo al visitante (spec 009 · 3.3).
  const origen = useOrigen();

  const set = <K extends keyof DatosContacto>(k: K, v: DatosContacto[K]) =>
    setDatos((d) => ({ ...d, [k]: v }));
  const toggle = (slug: ServicioSlug) =>
    set(
      "servicios",
      datos.servicios.includes(slug)
        ? datos.servicios.filter((s) => s !== slug)
        : [...datos.servicios, slug],
    );

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validarContacto(datos, lang);
    setErrores(errs);
    if (Object.keys(errs).length === 0) setListo(true);
    else e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }

  if (listo) {
    const resumen = resumenContacto(datos, nombres, lang);
    const mailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(F.asunto)}&body=${encodeURIComponent(resumen)}`;
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <span className="bg-cian-oscuro text-cian flex size-16 items-center justify-center rounded-full">
          <Icon name="check" size={32} strokeWidth={2.2} />
        </span>
        <h2 className="font-display text-[32px] font-bold">{F.listoTitulo}</h2>
        <p className="text-lead text-texto-3 max-w-[480px]">{F.listoTexto}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(
              `${lang === "en" ? "contactform" : "formulario"}-${origen.origen ?? ""}`,
              {
                tema: datos.servicios.map((x) => nombres[x] ?? x).join(", ") || origen.tema,
                extra: resumen,
                lang,
              },
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-semibold"
          >
            <Icon name="whatsapp" /> {F.porWhatsapp}
          </a>
          <a
            href={mailto}
            className="border-borde text-texto hover:border-cian inline-flex min-h-12 items-center gap-2.5 rounded-full border px-6 font-semibold"
          >
            <Icon name="correo" /> {F.porCorreo}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setListo(false)}
          className="text-cian-claro min-h-11 text-sm underline underline-offset-4"
        >
          {F.editar}
        </button>
      </div>
    );
  }

  const err = (k: keyof DatosContacto) =>
    errores[k] ? (
      <span id={`err-${k}`} className="text-chispa-clara text-sm font-normal">
        {errores[k]}
      </span>
    ) : null;
  const aria = (k: keyof DatosContacto) => ({
    "aria-invalid": Boolean(errores[k]),
    "aria-describedby": errores[k] ? `err-${k}` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5.5">
      <h2 className="font-display text-[26px] font-bold">{F.titulo}</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4.5">
        <label className={ETIQUETA}>
          {F.nombre}
          <input
            className={CAMPO}
            type="text"
            autoComplete="name"
            maxLength={LIMITES.nombre}
            placeholder={F.nombrePh}
            value={datos.nombre}
            onChange={(e) => set("nombre", e.target.value)}
            {...aria("nombre")}
          />
          {err("nombre")}
        </label>
        <label className={ETIQUETA}>
          {F.correo}
          <input
            className={CAMPO}
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={LIMITES.correo}
            placeholder={lang === "en" ? "you@company.com" : "tu@empresa.com"}
            value={datos.correo}
            onChange={(e) => set("correo", e.target.value)}
            {...aria("correo")}
          />
          {err("correo")}
        </label>
        <label className={ETIQUETA}>
          {F.telefono}
          <input
            className={CAMPO}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={LIMITES.telefono}
            placeholder="+57"
            value={datos.telefono}
            onChange={(e) => set("telefono", e.target.value)}
            {...aria("telefono")}
          />
          {err("telefono")}
        </label>
        <label className={ETIQUETA}>
          {F.empresa}
          <input
            className={CAMPO}
            type="text"
            autoComplete="organization"
            maxLength={LIMITES.empresa}
            placeholder={F.empresaPh}
            value={datos.empresa}
            onChange={(e) => set("empresa", e.target.value)}
          />
        </label>
      </div>
      <fieldset
        className="flex flex-col gap-2.5"
        aria-describedby={errores.servicios ? "err-servicios" : undefined}
      >
        <legend className="text-texto-2 mb-2.5 text-sm font-medium">{F.servicios}</legend>
        <div className="flex flex-wrap gap-2.5">
          {lista.map((s) => {
            const on = datos.servicios.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.slug)}
                className={`min-h-11 rounded-full border px-4.5 text-[15px] font-medium ${on ? "border-cian bg-cian-oscuro text-cian-claro" : "border-borde text-texto hover:border-cian"}`}
              >
                {on ? "✓ " : ""}
                {s.nombre}
              </button>
            );
          })}
        </div>
        {err("servicios")}
      </fieldset>
      {presupuestos.length > 0 ? (
        <label className={ETIQUETA}>
          {F.presupuesto}
          <select
            className={CAMPO}
            value={datos.presupuesto}
            onChange={(e) => set("presupuesto", e.target.value)}
          >
            {presupuestos.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      ) : null}
      <label className={ETIQUETA}>
        {F.mensaje}
        <textarea
          className={`${CAMPO} resize-y py-3.5 leading-normal`}
          rows={5}
          maxLength={LIMITES.mensaje}
          placeholder={F.mensajePh}
          value={datos.mensaje}
          onChange={(e) => set("mensaje", e.target.value)}
          {...aria("mensaje")}
        />
        {err("mensaje")}
      </label>
      <label className="text-apagado flex items-start gap-3 text-sm leading-normal">
        <input
          type="checkbox"
          className="accent-cian mt-0.5 size-5"
          checked={datos.acepta}
          onChange={(e) => set("acepta", e.target.checked)}
          {...aria("acepta")}
        />
        <span>
          {F.acepta}
          {errores.acepta ? (
            <span id="err-acepta" className="text-chispa-clara block">
              {errores.acepta}
            </span>
          ) : null}
        </span>
      </label>
      <button
        type="submit"
        className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-13.5 items-center gap-2.5 self-start rounded-full px-8 font-semibold"
      >
        {F.enviar} <Icon name="enviar" size={18} strokeWidth={2.2} />
      </button>
    </form>
  );
}
