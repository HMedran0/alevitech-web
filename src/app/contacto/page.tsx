import Image from "next/image";
import { ContactForm } from "@/components/contacto/ContactForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contáctanos",
  description:
    "Cuéntanos tu proyecto de software, IA o motion graphics 3D y recibe una propuesta de ALEVITECH.",
  path: "/contacto",
});

const DATOS: { icon: IconName; label: string; valor: string; chispa?: boolean }[] = [
  { icon: "correo", label: "Correo", valor: BUSINESS.email },
  { icon: "telefono", label: "Teléfono / WhatsApp", valor: BUSINESS.phoneDisplay },
  { icon: "ubicacion", label: "Ubicación", valor: BUSINESS.address, chispa: true },
  { icon: "reloj", label: "Horario", valor: BUSINESS.hours },
];

export default function ContactoPage() {
  return (
    <>
      <section className="contenedor flex flex-col gap-4 pt-[clamp(2.5rem,6vw,4.5rem)] pb-6">
        <Eyebrow>Contáctanos</Eyebrow>
        <h1 className="font-display text-h1 font-bold tracking-[-0.02em]">
          Conversemos sobre <span className="text-cian">tu proyecto</span>
        </h1>
        <p className="text-lead text-texto-3 max-w-[640px]">
          Cuéntanos qué necesitas. Respondemos con una propuesta inicial y agendamos una llamada
          para afinar detalles.
        </p>
      </section>
      <section className="contenedor flex flex-wrap items-start gap-7 pt-8 pb-[clamp(3.5rem,8vw,6rem)]">
        <div className="rounded-bloque border-linea bg-superficie min-w-0 flex-[999_1_560px] border p-[clamp(1.375rem,3vw,2.5rem)]">
          <ContactForm />
        </div>
        <aside
          className="flex min-w-0 flex-[1_1_340px] flex-col gap-4"
          aria-label="Datos de contacto"
        >
          <ul className="rounded-tarjeta border-linea bg-superficie flex flex-col gap-5 border p-7">
            {DATOS.map((d) => (
              <li key={d.label} className="flex items-start gap-4">
                <span
                  className={`flex size-11.5 flex-none items-center justify-center rounded-xl ${d.chispa ? "bg-chispa-oscura text-chispa" : "bg-cian-oscuro text-cian"}`}
                >
                  <Icon name={d.icon} size={22} />
                </span>
                <div>
                  <div className="text-tenue text-[13px]">{d.label}</div>
                  <div className="font-medium">{d.valor}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="rounded-tarjeta border-linea overflow-hidden border">
            <Image
              src="/images/contacto/mapa.png"
              alt="Mapa con la ubicación de la oficina"
              width={1400}
              height={980}
              sizes="(min-width: 960px) 360px, 100vw"
              className="aspect-10/7 w-full object-cover"
            />
          </div>
          <a
            href={buildWhatsAppLink("CONTACTO")}
            target="_blank"
            rel="noopener noreferrer"
            className="border-borde text-texto hover:border-cian flex min-h-13.5 items-center justify-center gap-2.5 rounded-2xl border font-semibold"
          >
            <Icon name="whatsapp" /> Escríbenos por WhatsApp
          </a>
        </aside>
      </section>
    </>
  );
}
