import Image from "next/image";
import Link from "next/link";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  return (
    <header className="cabecera border-linea bg-noche/90 sticky top-0 z-20 border-b pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="contenedor relative flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="ALEVITECH, inicio" className="flex min-h-11 items-center">
          <Image
            src="/images/marca/alevitech-logo-horizontal-oscuro.svg"
            alt="ALEVITECH"
            width={207}
            height={36}
            priority
            className="h-[clamp(28px,2.6vw,36px)] w-auto"
          />
        </Link>
        <DesktopNav />
        <Link
          href="/contacto"
          className="bg-cian text-tinta hover:bg-cian-claro hidden min-h-11 items-center rounded-full px-5.5 text-[15px] font-semibold lg:inline-flex"
        >
          Cotiza tu proyecto
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
}
