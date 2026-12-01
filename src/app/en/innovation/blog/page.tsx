import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { BlogListaView } from "@/views/BlogView";

export const metadata = metaRuta("blog", "en", t("en").meta.blog);

export default function Page() {
  return <BlogListaView lang="en" />;
}
