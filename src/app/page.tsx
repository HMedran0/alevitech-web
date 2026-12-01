import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { InicioView } from "@/views/InicioView";

export const metadata = metaRuta("inicio", "es", t("es").meta.inicio);

export default function Page() {
  return <InicioView lang="es" />;
}
