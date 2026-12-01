import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { BlogListaView } from "@/views/BlogView";

export const metadata = metaRuta("blog", "es", t("es").meta.blog);

export default function Page() {
  return <BlogListaView lang="es" />;
}
