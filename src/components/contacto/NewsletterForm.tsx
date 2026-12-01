"use client";

import { useState, type FormEvent } from "react";
import { t } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

/** Suscripción al boletín. Sin proveedor de correo todavía (H-015): avisa en vez de fingir el alta. */
export function NewsletterForm({ lang = "es" }: { lang?: Lang }) {
  const F = t(lang).form;
  const [aviso, setAviso] = useState("");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAviso(F.nlAviso);
  }
  return (
    <form onSubmit={onSubmit} className="flex min-w-0 flex-[1_1_380px] flex-col gap-2">
      <div className="flex flex-wrap gap-3">
        <label htmlFor="nl-correo" className="sr-only">
          {F.nlCorreo}
        </label>
        <input
          id="nl-correo"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder={lang === "en" ? "you@company.com" : "tu@empresa.com"}
          className="border-borde bg-noche text-texto placeholder:text-tenue min-h-13 min-w-0 flex-[1_1_220px] rounded-full border px-5 text-base"
        />
        <button
          type="submit"
          className="bg-cian text-tinta hover:bg-cian-claro min-h-13 rounded-full px-6.5 font-semibold"
        >
          {F.nlBoton}
        </button>
      </div>
      <p aria-live="polite" className="text-cian-claro text-sm">
        {aviso}
      </p>
    </form>
  );
}
