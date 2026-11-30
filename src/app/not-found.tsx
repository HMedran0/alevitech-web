import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="contenedor flex min-h-[60dvh] flex-col items-start justify-center gap-5 py-20">
      <span className="text-chispa text-sm font-semibold tracking-[0.12em] uppercase">
        Error 404
      </span>
      <h1 className="font-display text-h2 font-bold">Esta página no existe</h1>
      <p className="text-lead text-texto-3 max-w-xl">
        Puede que el enlace esté roto o que la página se haya movido.
      </p>
      <ButtonLink href="/">Volver al inicio</ButtonLink>
    </section>
  );
}
