import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticuloCard } from "@/components/blog/ArticuloCard";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { BUSINESS } from "@/config/business";
import { SITE_URL } from "@/config/site";
import { TRADUCCIONES_BLOG } from "@/content/blog-traducciones";
import { t } from "@/content/ui";
import {
  cargarArticulos,
  fechaLegible,
  markdownAHtml,
  obtenerArticulo,
  relacionados,
} from "@/lib/blog";
import { LOCALE, ruta, rutaArticulo, type Lang } from "@/lib/i18n";
import { conOrigen } from "@/lib/origen";
import { buildPageMetadata, serializarJsonLd } from "@/lib/seo";

function Migas({ lang, actual }: { lang: Lang; actual?: string }) {
  const T = t(lang);
  return (
    <nav aria-label={T.blog.migas} className="text-tenue text-sm">
      <ol className="flex flex-wrap gap-x-1.5">
        <li>
          <Link href={ruta("innovacion", lang)} className="hover:text-cian-claro">
            {T.nav.innovacion}
          </Link>
          <span aria-hidden="true"> ›</span>
        </li>
        {actual ? (
          <>
            <li>
              <Link href={ruta("blog", lang)} className="hover:text-cian-claro">
                {T.nav.blog}
              </Link>
              <span aria-hidden="true"> ›</span>
            </li>
            <li aria-current="page" className="text-texto-2">
              {actual}
            </li>
          </>
        ) : (
          <li aria-current="page" className="text-texto-2">
            {T.nav.blog}
          </li>
        )}
      </ol>
    </nav>
  );
}

export function BlogListaView({ lang }: { lang: Lang }) {
  const B = t(lang).blog;
  const articulos = cargarArticulos({ lang });
  return (
    <>
      <section className="contenedor flex flex-col gap-4.5 pt-[clamp(2rem,5vw,4rem)] pb-8">
        <Migas lang={lang} />
        <Eyebrow>{t(lang).nav.blog}</Eyebrow>
        <h1 className="font-display text-h1 max-w-[860px] font-bold tracking-[-0.02em]">
          {B.h1a} <span className="text-cian">{B.h1b}</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[680px]">{B.lead}</p>
      </section>
      <section className="contenedor pb-[clamp(2.5rem,6vw,4rem)]" aria-label={B.articulos}>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-6">
          {articulos.map((a) => (
            <li key={a.slug}>
              <ArticuloCard articulo={a} lang={lang} titulo="h2" />
            </li>
          ))}
        </ul>
      </section>
      <CtaBanda tono="cian" titulo={B.ctaTitulo} texto={B.ctaTexto}>
        <ButtonLink href={conOrigen(ruta("contacto", lang), "blog")}>
          {t(lang).comun.conversemos}
        </ButtonLink>
      </CtaBanda>
    </>
  );
}

/** Slug del mismo artículo en el otro idioma (o undefined si no está traducido). */
function slugEquivalente(slug: string, lang: Lang): string | undefined {
  if (lang === "es") return TRADUCCIONES_BLOG[slug];
  return Object.entries(TRADUCCIONES_BLOG).find(([, en]) => en === slug)?.[0];
}

export function articuloStaticParams(lang: Lang) {
  return cargarArticulos({ lang }).map((a) => ({ slug: a.slug }));
}

export function articuloMetadata(slug: string, lang: Lang): Metadata {
  const a = obtenerArticulo(slug, { lang });
  if (!a) return {};
  const otro = slugEquivalente(slug, lang);
  const otroLang: Lang = lang === "es" ? "en" : "es";
  const base = buildPageMetadata({
    title: a.titulo,
    description: a.resumen,
    path: rutaArticulo(a.slug, lang),
    lang,
    alternates: otro
      ? { [lang]: rutaArticulo(a.slug, lang), [otroLang]: rutaArticulo(otro, otroLang) }
      : { [lang]: rutaArticulo(a.slug, lang) },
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

export function ArticuloView({ slug, lang }: { slug: string; lang: Lang }) {
  const a = obtenerArticulo(slug, { lang });
  if (!a) notFound();
  const T = t(lang);
  const otros = relacionados(a, cargarArticulos({ lang }), 2);
  const url = `${SITE_URL}${rutaArticulo(a.slug, lang)}`;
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
    inLanguage: LOCALE[lang],
  };
  const acento = a.acento === "chispa" ? "text-chispa" : "text-cian";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializarJsonLd(jsonLd) }}
      />
      <article>
        <header className="contenedor flex max-w-[960px] flex-col gap-4.5 pt-[clamp(2rem,5vw,4rem)] pb-8">
          <Migas lang={lang} actual={a.titulo} />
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
            <time dateTime={a.fecha}>{fechaLegible(a.fecha, lang)}</time>
            <span aria-hidden="true">·</span>
            <span>
              {a.minutos} {T.comun.minLectura}
            </span>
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
            {T.blog.sigue}
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
            {otros.map((o) => (
              <li key={o.slug}>
                <ArticuloCard articulo={o} lang={lang} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <CtaBanda tono="cian" titulo={T.blog.ctaArtTitulo} texto={T.blog.ctaArtTexto}>
        <ButtonLink href={conOrigen(ruta("contacto", lang), "blog")}>
          {T.comun.conversemos}
        </ButtonLink>
        <ButtonLink href={ruta("blog", lang)} variant="secundario">
          {T.blog.mas}
        </ButtonLink>
      </CtaBanda>
    </>
  );
}
