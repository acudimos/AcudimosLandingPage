import Image from "next/image";

// Los tres pasos suben en escalera hasta llegar a la casa.
const steps = [
  { title: "Nos escribes", text: "Cuéntanos qué necesitas, en qué ciudad y si ya tienes orden médica.", tile: "bg-butter lg:col-start-3 lg:row-start-3" },
  { title: "Valoramos", text: "Revisamos si el servicio se puede hacer en casa y qué hace falta para la visita.", tile: "bg-sand lg:col-start-4 lg:row-start-2" },
  { title: "Acudimos", text: "El profesional llega a tu casa, te atiende y te deja las indicaciones claras.", tile: "bg-terra lg:col-start-5 lg:row-start-1" },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="como" className="relative">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-0 overflow-hidden">
        <Image
          src="/hero/national-cancer-institute-BxXgTQEw1M4-unsplash.jpg"
          alt="Dos personas se toman de las manos"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="relative grid lg:grid-cols-5 lg:grid-rows-[repeat(3,minmax(15rem,1fr))]">
        <div className="bg-ink text-ground p-5 lg:p-8 lg:col-span-2">
          <h2 id="como" data-reveal className="text-head font-semibold leading-[1.02] tracking-[-0.03em]">
            De tu mensaje a tu puerta
          </h2>
        </div>
        <ol className="contents">
          {steps.map((step, index) => (
            <li key={step.title} className={`${step.tile} p-5 lg:p-6 text-ink`}>
              <div data-reveal style={{ "--d": `${index * 90}ms` } as React.CSSProperties}>
                <h3 className="text-lead font-semibold">{step.title}</h3>
                <p className="mt-3 text-body leading-snug">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
