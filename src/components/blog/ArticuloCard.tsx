import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { t } from "@/content/ui";
import { fechaLegible, type Articulo } from "@/lib/blog";
import { rutaArticulo, type Lang } from "@/lib/i18n";

type Props = {
  articulo: Pick<
    Articulo,
    "slug" | "titulo" | "resumen" | "categoria" | "fecha" | "portada" | "acento" | "minutos"
  >;
  lang?: Lang;
  titulo?: "h2" | "h3";
};

/** Tarjeta de artículo para el listado del blog, Innovación y relacionados. */
export function ArticuloCard({ articulo: a, lang = "es", titulo = "h3" }: Props) {
  const Heading = titulo;
  return (
    <Link href={rutaArticulo(a.slug, lang)} className="group block h-full">
      <Card interactiva className="flex h-full flex-col overflow-hidden">
        <Image
          src={a.portada}
          alt=""
          width={1500}
          height={1000}
          sizes="(min-width: 1240px) 390px, (min-width: 760px) 50vw, 100vw"
          className="aspect-video w-full bg-[#081321] object-cover"
        />
        <article className="flex flex-1 flex-col gap-2.5 p-6">
          <span
            className={`text-[13px] font-semibold ${a.acento === "chispa" ? "text-chispa" : "text-cian"}`}
          >
            {a.categoria} · {a.minutos} {t(lang).comun.minLectura}
          </span>
          <Heading className="font-display group-hover:text-cian-claro text-[21px] leading-snug font-semibold">
            {a.titulo}
          </Heading>
          <p className="text-apagado text-[15px] leading-relaxed">{a.resumen}</p>
          <time dateTime={a.fecha} className="text-tenue mt-auto pt-1 text-sm">
            {fechaLegible(a.fecha, lang)}
          </time>
        </article>
      </Card>
    </Link>
  );
}
