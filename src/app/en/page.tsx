import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { InicioView } from "@/views/InicioView";

export const metadata = metaRuta("inicio", "en", t("en").meta.inicio);

export default function Page() {
  return <InicioView lang="en" />;
}
