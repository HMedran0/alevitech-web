import type { ReactNode } from "react";

/** Banda de llamada a la acción al final de cada página. */
export function CtaBanda({
  titulo,
  texto,
  children,
  tono = "superficie",
}: {
  titulo: string;
  texto: string;
  children: ReactNode;
  tono?: "superficie" | "cian";
}) {
  const fondo = tono === "cian" ? "border-[#1e3a4f] bg-[#081321]" : "border-linea bg-superficie";
  return (
    <section className="contenedor pt-[clamp(2.25rem,5vw,3.5rem)] pb-[clamp(3.5rem,8vw,6rem)]">
      <div
        className={`rounded-bloque flex flex-wrap items-center justify-between gap-7 border p-[clamp(1.6rem,4vw,3.5rem)] ${fondo}`}
      >
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 className="font-display mb-3 text-[clamp(1.6rem,1.3rem+1.2vw,2.375rem)] leading-tight font-bold">
            {titulo}
          </h2>
          <p className="text-lead text-texto-3">{texto}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">{children}</div>
      </div>
    </section>
  );
}
