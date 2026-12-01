import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { InnovacionView } from "@/views/InnovacionView";

export const metadata = metaRuta("innovacion", "en", t("en").meta.innovacion);

export default function Page() {
  return <InnovacionView lang="en" />;
}
