import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { InnovacionView } from "@/views/InnovacionView";

export const metadata = metaRuta("innovacion", "es", t("es").meta.innovacion);

export default function Page() {
  return <InnovacionView lang="es" />;
}
