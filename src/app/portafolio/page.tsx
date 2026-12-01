import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { PortafolioView } from "@/views/PortafolioView";

export const metadata = metaRuta("portafolio", "es", t("es").meta.portafolio);

export default function Page() {
  return <PortafolioView lang="es" />;
}
