import type { Metadata } from "next";
import { ArticuloView, articuloMetadata, articuloStaticParams } from "@/views/BlogView";

/** Solo existen los artículos publicados; cualquier otro slug responde 404 (spec 002 · R2.3). */
export const dynamicParams = false;

export function generateStaticParams() {
  return articuloStaticParams("es");
}

export async function generateMetadata({
  params,
}: PageProps<"/innovacion/blog/[slug]">): Promise<Metadata> {
  return articuloMetadata((await params).slug, "es");
}

export default async function Page({ params }: PageProps<"/innovacion/blog/[slug]">) {
  return <ArticuloView slug={(await params).slug} lang="es" />;
}
