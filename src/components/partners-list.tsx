import { partners } from "@/data/partners/partners";
import { whatsappLink } from "@/lib/whatsapp";
import Image from "next/image";

/** Aliados: título a la izquierda y una ficha por aliado sobre el eje del 42 %. */
export function PartnersList() {
  return (
    <section id="aliados" aria-labelledby="titulo-aliados" className="frame scroll-mt-24 pb-28 lg:pb-40 lg:grid lg:grid-cols-12 lg:gap-x-8">
      <div data-reveal className="lg:col-span-5">
        <h2 id="titulo-aliados" className="text-head font-semibold leading-[1.05] tracking-[-0.03em]">
          Nuestros aliados
        </h2>
        <p className="mt-5 text-lead leading-snug max-w-[26ch]">
          Otros servicios de salud y cuidado con los que trabajamos.
        </p>
        <a
          href={whatsappLink("Hola, represento una institución de salud y quiero ser aliado de Acudimos.")}
          target="_blank"
          rel="noopener noreferrer"
          data-gtag-conversion="whatsapp"
          className="btn-wpp inline-block mt-6 text-body font-medium underline underline-offset-4 hover:text-terra-deep focus-visible:text-terra-deep outline-none transition-colors"
        >
          Quiero ser aliado
        </a>
      </div>

      <ul className="mt-10 lg:mt-0 lg:col-span-7 space-y-2">
        {partners.map((partner) => (
          <li key={partner.id} data-reveal>
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid sm:grid-cols-[2fr_3fr] bg-mist text-ink hover:bg-butter focus-visible:bg-butter outline-none transition-colors"
            >
              <div className="flex items-center justify-center p-6 h-36 lg:h-44">
                <Image src={partner.logo} alt="" width={300} height={116} className="w-full max-w-[240px] h-full object-contain mix-blend-multiply" />
              </div>
              <div className="flex flex-col justify-center px-6 pb-6 sm:py-6">
                <h3 className="text-lead font-semibold">{partner.name}</h3>
                <p className="mt-1 text-body">{partner.description}</p>
                <p className="mt-3 text-body font-medium underline underline-offset-4">Visitar sitio</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
