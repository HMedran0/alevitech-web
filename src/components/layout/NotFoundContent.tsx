"use client";

import { ButtonLink } from "@/components/ui/Button";
import { t } from "@/content/ui";
import { ruta } from "@/lib/i18n";
import { useLang } from "./useLang";

export function NotFoundContent() {
  const { lang } = useLang();
  const N = t(lang).noEncontrada;
  return (
    <section className="contenedor flex min-h-[60dvh] flex-col items-start justify-center gap-5 py-20">
      <span className="text-chispa text-sm font-semibold tracking-[0.12em] uppercase">
        Error 404
      </span>
      <h1 className="font-display text-h2 font-bold">{N.titulo}</h1>
      <p className="text-lead text-texto-3 max-w-xl">{N.texto}</p>
      <ButtonLink href={ruta("inicio", lang)}>{N.volver}</ButtonLink>
    </section>
  );
}
