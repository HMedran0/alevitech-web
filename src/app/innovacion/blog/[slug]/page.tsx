import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticuloCard } from "@/components/blog/ArticuloCard";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { BUSINESS } from "@/config/business";
import { SITE_URL } from "@/config/site";
import {
  cargarArticulos,
  fechaLegible,
  markdownAHtml,
  obtenerArticulo,
  relacionados,
} from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";

/** Solo existen los artículos publicados; cualquier otro slug responde 404 (R2.3). */
export const dynamicParams = false;

export function generateStaticParams() {
  return cargarArticulos().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/innovacion/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = obtenerArticulo(slug);
  if (!a) return {};
  const base = buildPageMetadata({
    title: a.titulo,
    description: a.resumen,
    path: `/innovacion/blog/${a.slug}`,
  });
  return {
    ...base,
    authors: [{ name: a.autor }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: a.fecha,
      authors: [a.autor],
      section: a.categoria,
      images: [{ url: a.portada, alt: a.portadaAlt }],
    },
  };
}

export default async function ArticuloPage({ params }: PageProps<"/innovacion/blog/[slug]">) {
  const { slug } = await params;
  const a = obtenerArticulo(slug);
  if (!a) notFound();
  const otros = relacionados(a, cargarArticulos(), 2);
  const url = `${SITE_URL}/innovacion/blog/${a.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titulo,
    description: a.resumen,
    datePublished: a.fecha,
    author: { "@type": "Organization", name: a.autor },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
    },
    image: `${SITE_URL}${a.portada}`,
    mainEntityOfPage: url,
    articleSection: a.categoria,
    inLanguage: "es-CO",
  };
  const acento = a.acento === "chispa" ? "text-chispa" : "text-cian";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article>
        <header className="contenedor flex max-w-[960px] flex-col gap-4.5 pt-[clamp(2rem,5vw,4rem)] pb-8">
          <nav aria-label="Migas de pan" className="text-tenue text-sm">
            <Link href="/innovacion" className="hover:text-cian-claro">
              Innovación
            </Link>
            <span aria-hidden="true"> › </span>
            <Link href="/innovacion/blog" className="hover:text-cian-claro">
              Blog
            </Link>
            <span aria-hidden="true"> › </span>
            <span aria-current="page" className="text-texto-2">
              {a.titulo}
            </span>
          </nav>
          <span className={`text-sm font-semibold tracking-[0.12em] uppercase ${acento}`}>
            {a.categoria}
          </span>
          <h1 className="font-display text-[clamp(2rem,1.5rem+2.4vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.02em]">
            {a.titulo}
          </h1>
          <p className="text-lead text-texto-3">{a.resumen}</p>
          <p className="text-tenue flex flex-wrap gap-x-3 gap-y-1 text-sm">
            <span>{a.autor}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={a.fecha}>{fechaLegible(a.fecha)}</time>
            <span aria-hidden="true">·</span>
            <span>{a.minutos} min de lectura</span>
          </p>
        </header>
        <div className="contenedor max-w-[1040px]">
          <Image
            src={a.portada}
            alt={a.portadaAlt}
            width={1500}
            height={1000}
            priority
            sizes="(min-width: 1040px) 1000px, 100vw"
            className="rounded-bloque border-linea aspect-video w-full border bg-[#081321] object-cover"
          />
        </div>
        <div className="contenedor py-[clamp(2rem,5vw,3.5rem)]">
          <div
            className="prosa mx-auto max-w-[36em]"
            dangerouslySetInnerHTML={{ __html: markdownAHtml(a.cuerpo) }}
          />
        </div>
      </article>

      {otros.length > 0 ? (
        <section className="contenedor pb-[clamp(1rem,3vw,2rem)]" aria-labelledby="relacionados">
          <h2 id="relacionados" className="font-display text-h2 mb-8 font-bold">
            Sigue leyendo
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
            {otros.map((o) => (
              <li key={o.slug}>
                <ArticuloCard articulo={o} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <CtaBanda
        tono="cian"
        titulo="¿Te gustaría aplicarlo en tu empresa?"
        texto="Cuéntanos tu caso y te proponemos un primer paso concreto, medible y sin riesgos."
      >
        <ButtonLink href="/contacto">Conversemos</ButtonLink>
        <ButtonLink href="/innovacion/blog" variant="secundario">
          Más artículos
        </ButtonLink>
      </CtaBanda>
    </>
  );
}
