"use client";

import type { ReactNode } from "react";
import { buildWhatsAppLink } from "@/config/business";
import { useOrigen } from "./useOrigen";
import type { Lang } from "@/lib/i18n";

/**
 * Botón de WhatsApp de la página de Contacto: si el visitante llegó desde otro botón
 * (?origen=…&tema=…), el mensaje lo dice (spec 009 · 3.3). Sin JS funciona con el mensaje base.
 */
export function WhatsAppContexto({
  lang,
  className,
  children,
}: {
  lang: Lang;
  className: string;
  children: ReactNode;
}) {
  const base = lang === "en" ? "contact" : "contacto";
  const { origen, tema } = useOrigen();
  const href = buildWhatsAppLink(origen ? `${base}-${origen}` : base, { tema, lang });
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
