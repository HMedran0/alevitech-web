import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { PortafolioView } from "@/views/PortafolioView";

export const metadata = metaRuta("portafolio", "en", t("en").meta.portafolio);

export default function Page() {
  return <PortafolioView lang="en" />;
}
