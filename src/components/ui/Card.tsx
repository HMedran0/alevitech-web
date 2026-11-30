import type { ReactNode } from "react";

/** Contenedor de tarjeta. `interactiva` agrega el realce al pasar el puntero (solo con mouse). */
export function Card({
  children,
  className = "",
  interactiva = false,
  acento = "cian",
}: {
  children: ReactNode;
  className?: string;
  interactiva?: boolean;
  acento?: "cian" | "chispa";
}) {
  const borde = acento === "chispa" ? "border-[#3b2414]" : "border-linea";
  const hover = interactiva
    ? "[@media(hover:hover)]:transition [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-cian"
    : "";
  return (
    <div className={`rounded-tarjeta bg-superficie border ${borde} ${hover} ${className}`}>
      {children}
    </div>
  );
}
