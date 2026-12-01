"use client";

import { t } from "@/content/ui";
import { useLang } from "./useLang";

export function SkipLink() {
  const { lang } = useLang();
  return (
    <a
      href="#contenido"
      className="focus:bg-cian focus:text-tinta sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-5 focus:py-3"
    >
      {t(lang).comun.saltar}
    </a>
  );
}
