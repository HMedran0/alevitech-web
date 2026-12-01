import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { ServiciosView } from "@/views/ServiciosView";

export const metadata = metaRuta("servicios", "en", t("en").meta.servicios);

export default function Page() {
  return <ServiciosView lang="en" />;
}
