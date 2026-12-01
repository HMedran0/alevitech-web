import type { Metadata } from "next";
import { ArticuloView, articuloMetadata, articuloStaticParams } from "@/views/BlogView";

export const dynamicParams = false;

export function generateStaticParams() {
  return articuloStaticParams("en");
}

export async function generateMetadata({
  params,
}: PageProps<"/en/innovation/blog/[slug]">): Promise<Metadata> {
  return articuloMetadata((await params).slug, "en");
}

export default async function Page({ params }: PageProps<"/en/innovation/blog/[slug]">) {
  return <ArticuloView slug={(await params).slug} lang="en" />;
}
