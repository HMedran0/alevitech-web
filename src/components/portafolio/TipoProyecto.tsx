import type { Proyecto } from "@/content/portafolio";
import { t } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

const ESTILO: Record<Proyecto["tipo"], string> = {
  cliente: "border-cian/40 text-cian",
  demo: "border-chispa/50 text-chispa",
  conceptual: "border-linea text-apagado",
};

/** Insignia que distingue casos reales, demos en vivo y proyectos conceptuales (spec 009). */
export function TipoProyecto({ tipo, lang }: { tipo: Proyecto["tipo"]; lang: Lang }) {
  const P = t(lang).portafolio;
  const texto = { cliente: P.tipoCliente, demo: P.tipoDemo, conceptual: P.tipoConceptual }[tipo];
  return (
    <span
      className={`inline-flex self-start rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${ESTILO[tipo]}`}
    >
      {texto}
    </span>
  );
}
