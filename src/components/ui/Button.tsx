import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primario" | "secundario";

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-base font-semibold transition-colors";
const VARIANTS: Record<Variant, string> = {
  primario: "bg-cian text-tinta hover:bg-cian-claro hover:text-tinta",
  secundario: "border border-borde text-texto hover:border-cian hover:text-white",
};

export function buttonClass(variant: Variant = "primario", extra = "") {
  return `${BASE} ${VARIANTS[variant]} ${extra}`.trim();
}

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

/** Enlace con aspecto de botón. Los externos abren en pestaña nueva con rel seguro. */
export function ButtonLink({
  variant = "primario",
  className = "",
  href,
  children,
  ...rest
}: LinkProps) {
  const external = typeof href === "string" && /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      className={buttonClass(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </Link>
  );
}
