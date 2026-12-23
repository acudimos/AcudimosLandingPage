import { WhatsappButton } from "@/components/whatsapp-button";
import Image from "next/image";

/** Cierre de cada página: una franja baja con la foto del maletín y el botón de WhatsApp. */
export function CtaBand({
  message = "Hola, quiero información sobre los servicios de Acudimos.",
}: {
  message?: string;
}) {
  return (
    <section id="contacto" aria-labelledby="titulo-contacto" className="scroll-mt-[72px] bg-terra text-ink lg:grid lg:grid-cols-12">
      <div className="frame py-12 lg:py-16 lg:col-span-8">
        <h2 id="titulo-contacto" className="text-head font-semibold leading-[1.05] tracking-[-0.03em]">
          Cuéntanos qué necesitas
        </h2>
        <p className="mt-4 text-lead leading-snug max-w-[34ch]">Te respondemos por WhatsApp y acudimos a tu casa.</p>
        <WhatsappButton message={message} tone="inkOnTerra" className="mt-7">
          Escribir por WhatsApp
        </WhatsappButton>
      </div>
      <div className="relative hidden lg:block lg:col-span-4">
        <Image src="/hero/maletin-YgY1ITp8PMM-unsplash.jpg" alt="" fill sizes="34vw" className="object-cover" />
      </div>
    </section>
  );
}
