import Link from "next/link";
import { ArticuloCard } from "@/components/blog/ArticuloCard";
import { CtaBanda } from "@/components/secciones/CtaBanda";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { cargarArticulos } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Blog",
  description:
    "Artículos de ALEVITECH sobre inteligencia artificial aplicada, datos en tiempo real y motion graphics 3D para empresas.",
  path: "/innovacion/blog",
});

export default function BlogPage() {
  const articulos = cargarArticulos();
  return (
    <>
      <section className="contenedor flex flex-col gap-4.5 pt-[clamp(2rem,5vw,4rem)] pb-8">
        <nav aria-label="Migas de pan" className="text-tenue text-sm">
          <Link href="/innovacion" className="hover:text-cian-claro">
            Innovación
          </Link>
          <span aria-hidden="true"> › </span>
          <span aria-current="page" className="text-texto-2">
            Blog
          </span>
        </nav>
        <Eyebrow>Blog</Eyebrow>
        <h1 className="font-display text-h1 max-w-[860px] font-bold tracking-[-0.02em]">
          A la vanguardia <span className="text-cian">tech</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[680px]">
          Ideas prácticas sobre inteligencia artificial, datos y contenido 3D para empresas que
          quieren crecer con tecnología.
        </p>
      </section>
      <section className="contenedor pb-[clamp(2.5rem,6vw,4rem)]" aria-label="Artículos">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-6">
          {articulos.map((a) => (
            <li key={a.slug}>
              <ArticuloCard articulo={a} titulo="h2" />
            </li>
          ))}
        </ul>
      </section>
      <CtaBanda
        tono="cian"
        titulo="¿Quieres aplicar esto en tu empresa?"
        texto="Agenda una sesión de diagnóstico y revisamos juntos por dónde empezar."
      >
        <ButtonLink href="/contacto">Conversemos</ButtonLink>
      </CtaBanda>
    </>
  );
}
