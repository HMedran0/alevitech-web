import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Preloader } from "@/components/marca/Preloader";
import { SkipLink } from "@/components/layout/SkipLink";
import { BUSINESS } from "@/config/business";
import { IS_INDEXABLE, SITE_URL } from "@/config/site";
import { jsonLdSitio, serializarJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});
const spaceGrotesk = localFont({
  src: "../fonts/SpaceGrotesk-Variable.woff2",
  variable: "--font-space-grotesk",
  display: "swap",
  weight: "300 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${BUSINESS.name} — ${BUSINESS.tagline}`, template: `%s | ${BUSINESS.name}` },
  description: BUSINESS.description,
  applicationName: BUSINESS.name,
  robots: IS_INDEXABLE ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#060A13",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <Preloader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializarJsonLd(jsonLdSitio()) }}
        />
        <SkipLink />
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
