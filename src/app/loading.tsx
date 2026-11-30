import { LoaderContent } from "@/components/marca/LoaderMark";

/** Estado de carga de las navegaciones internas (se ve solo si la ruta tarda en llegar). */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Cargando"
      className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 p-6"
    >
      <LoaderContent mensaje="Cargando la página…" />
    </div>
  );
}
