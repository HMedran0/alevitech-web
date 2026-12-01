import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { ServiciosView } from "@/views/ServiciosView";

export const metadata = metaRuta("servicios", "es", t("es").meta.servicios);

export default function Page() {
  return <ServiciosView lang="es" />;
}
