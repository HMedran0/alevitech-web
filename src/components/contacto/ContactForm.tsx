"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { SERVICIOS } from "@/content/servicios";
import {
  resumenContacto,
  validarContacto,
  type DatosContacto,
  type ErroresContacto,
} from "@/lib/contacto";

const VACIO: DatosContacto = {
  nombre: "",
  correo: "",
  telefono: "",
  empresa: "",
  servicios: [],
  presupuesto: "Aún no lo sé",
  mensaje: "",
  acepta: false,
};
const NOMBRES = Object.fromEntries(SERVICIOS.map((s) => [s.slug, s.nombre]));
const CAMPO =
  "min-h-13 rounded-xl border border-borde bg-noche px-4 text-base text-texto placeholder:text-tenue aria-[invalid=true]:border-chispa";
const ETIQUETA = "flex flex-col gap-2 text-sm font-medium text-texto-2";

/**
 * Formulario de propuesta. Valida en el cliente y, mientras no exista backend de envío (H-012),
 * entrega el mensaje armado para enviarlo por WhatsApp o correo.
 */
export function ContactForm() {
  const [datos, setDatos] = useState<DatosContacto>(VACIO);
  const [errores, setErrores] = useState<ErroresContacto>({});
  const [listo, setListo] = useState(false);

  const set = <K extends keyof DatosContacto>(k: K, v: DatosContacto[K]) =>
    setDatos((d) => ({ ...d, [k]: v }));
  const toggle = (slug: DatosContacto["servicios"][number]) =>
    set(
      "servicios",
      datos.servicios.includes(slug)
        ? datos.servicios.filter((s) => s !== slug)
        : [...datos.servicios, slug],
    );

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validarContacto(datos);
    setErrores(errs);
    if (Object.keys(errs).length === 0) setListo(true);
    else e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }

  if (listo) {
    const resumen = resumenContacto(datos, NOMBRES);
    const mailto = `mailto:${BUSINESS.email.replace(/[[\]]/g, "")}?subject=${encodeURIComponent("Solicitud de propuesta")}&body=${encodeURIComponent(resumen)}`;
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <span className="bg-cian-oscuro text-cian flex size-16 items-center justify-center rounded-full">
          <Icon name="check" size={32} strokeWidth={2.2} />
        </span>
        <h2 className="font-display text-[32px] font-bold">¡Tu mensaje está listo!</h2>
        <p className="text-lead text-texto-3 max-w-[480px]">
          Envíalo por el canal que prefieras y te respondemos en menos de un día hábil.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink("CONTACTO", `\n${resumen}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cian text-tinta hover:bg-cian-claro inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-semibold"
          >
            <Icon name="whatsapp" /> Enviar por WhatsApp
          </a>
          <a
            href={mailto}
            className="border-borde text-texto hover:border-cian inline-flex min-h-12 items-center gap-2.5 rounded-full border px-6 font-semibold"
          >
            <Icon name="correo" /> Enviar por correo
          </a>
        </div>
        <button
          type="button"
          onClick={() => setListo(false)}
          className="text-cian-claro min-h-11 text-sm underline underline-offset-4"
        >
          Volver y editar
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
      <h2 className="font-display text-[26px] font-bold">Solicita tu propuesta</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4.5">
        <label className={ETIQUETA}>
          Nombre completo
          <input
            className={CAMPO}
            type="text"
            autoComplete="name"
            placeholder="Tu nombre"
            value={datos.nombre}
            onChange={(e) => set("nombre", e.target.value)}
            {...aria("nombre")}
          />
          {err("nombre")}
        </label>
        <label className={ETIQUETA}>
          Correo electrónico
          <input
            className={CAMPO}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="tu@empresa.com"
            value={datos.correo}
            onChange={(e) => set("correo", e.target.value)}
            {...aria("correo")}
          />
          {err("correo")}
        </label>
        <label className={ETIQUETA}>
          Teléfono / WhatsApp (opcional)
          <input
            className={CAMPO}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+57"
            value={datos.telefono}
            onChange={(e) => set("telefono", e.target.value)}
            {...aria("telefono")}
          />
          {err("telefono")}
        </label>
        <label className={ETIQUETA}>
          Empresa (opcional)
          <input
            className={CAMPO}
            type="text"
            autoComplete="organization"
            placeholder="Nombre de tu empresa"
            value={datos.empresa}
            onChange={(e) => set("empresa", e.target.value)}
          />
        </label>
      </div>
      <fieldset
        className="flex flex-col gap-2.5"
        aria-describedby={errores.servicios ? "err-servicios" : undefined}
      >
        <legend className="text-texto-2 mb-2.5 text-sm font-medium">
          ¿Qué servicio te interesa? (puedes elegir varios)
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {SERVICIOS.map((s) => {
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
      <label className={ETIQUETA}>
        Presupuesto estimado
        <select
          className={CAMPO}
          value={datos.presupuesto}
          onChange={(e) => set("presupuesto", e.target.value)}
        >
          <option>Aún no lo sé</option>
          <option>[Rango 1]</option>
          <option>[Rango 2]</option>
          <option>[Rango 3]</option>
        </select>
      </label>
      <label className={ETIQUETA}>
        Cuéntanos tu proyecto
        <textarea
          className={`${CAMPO} resize-y py-3.5 leading-normal`}
          rows={5}
          placeholder="¿Qué problema quieres resolver? ¿Para cuándo lo necesitas?"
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
          Acepto la política de tratamiento de datos personales.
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
        Enviar mensaje <Icon name="enviar" size={18} strokeWidth={2.2} />
      </button>
    </form>
  );
}
