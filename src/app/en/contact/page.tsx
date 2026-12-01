import { t } from "@/content/ui";
import { metaRuta } from "@/lib/seo";
import { ContactoView } from "@/views/ContactoView";

export const metadata = metaRuta("contacto", "en", t("en").meta.contacto);

export default function Page() {
  return <ContactoView lang="en" />;
}
