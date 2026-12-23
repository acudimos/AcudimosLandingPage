import { WhatsappButton } from "@/components/whatsapp-button";
import { COVERAGE } from "@/lib/site";
import Image from "next/image";

function Tile({ src, alt, sizes, position, className }: { src: string; alt: string; sizes: string; position?: string; className: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill priority sizes={sizes} style={{ objectPosition: position }} className="object-cover" />
    </div>
  );
}

/** Mosaico de fotos; debajo, el título sobre el eje del 42 %. */
export function HeroMosaic() {
  return (
    <section>
      <div className="grid grid-cols-3 lg:grid-cols-6 grid-rows-2 h-[38svh] lg:h-[50svh] lg:min-h-[340px]">
        <Tile
          src="/hero/toma-de-presion.jpg"
          alt="Personal de salud toma la presión arterial a una persona"
          sizes="(min-width: 1024px) 50vw, 67vw"
          position="50% 55%"
          className="col-span-2 lg:col-span-3 row-span-2"
        />
        <Tile
          src="/hero/maletin-YgY1ITp8PMM-unsplash.jpg"
          alt="Profesional de salud guarda su estetoscopio en el maletín"
          sizes="(min-width: 1024px) 17vw, 33vw"
          position="60% 50%"
          className=""
        />
        <Tile
          src="/hero/personalized-attention.webp"
          alt="Médica con bata blanca"
          sizes="(min-width: 1024px) 17vw, 33vw"
          position="50% 15%"
          className="lg:col-start-5 lg:row-start-1 lg:row-span-2"
        />
        <Tile
          src="/hero/professional-care.webp"
          alt="Una enfermera aplica una inyección en el brazo de una paciente"
          sizes="17vw"
          position="55% 50%"
          className="hidden lg:block lg:col-start-4 lg:row-start-2"
        />
        <Tile
          src="/hero/apoyo-en-casa-Zx4ddAfk0Ck-unsplash.jpg"
          alt="Una mujer en silla de ruedas hace ejercicio en la sala de su casa con ayuda"
          sizes="17vw"
          position="45% 40%"
          className="hidden lg:block lg:col-start-6 lg:row-start-1"
        />
        <Tile
          src="/about/about-img.webp"
          alt="Estetoscopio en las manos de una profesional de salud"
          sizes="17vw"
          position="60% 40%"
          className="hidden lg:block lg:col-start-6 lg:row-start-2"
        />
      </div>

      <div className="frame pt-9 lg:pt-14 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <h1 className="lg:col-start-6 lg:col-span-7 lg:row-start-1 text-display font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
          <span className="line-mask"><span>Salud que</span></span>{" "}
          <span className="line-mask"><span style={{ animationDelay: "110ms" }}>acude a tu casa</span></span>
        </h1>
        <div className="hero-support mt-6 lg:mt-2 lg:col-span-5 lg:row-start-1">
          <p className="text-lead leading-snug text-ink max-w-[29ch]">
            Médico, enfermería y cuidado a domicilio en {COVERAGE}.
          </p>
          <WhatsappButton message="Hola, quiero pedir un servicio de salud en casa." className="mt-6">
            Pedir por WhatsApp
          </WhatsappButton>
        </div>
      </div>
    </section>
  );
}
