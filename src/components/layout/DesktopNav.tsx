"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/config/site";

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
      {NAV.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 px-1 py-2.5 text-[15px] font-medium ${
              active ? "border-cian text-cian" : "text-texto-2 border-transparent hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
