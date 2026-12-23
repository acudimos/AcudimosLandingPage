import type { FlatService } from "@/data/services/services";
import Image from "next/image";
import Link from "next/link";

/** Lista de servicios a dos columnas; la foto de cada uno hace de viñeta. */
export function ServiceList({ title, services }: { title: string; services: FlatService[] }) {
  return (
    <section className="frame pb-28 lg:pb-40">
      <div data-reveal className="flex items-baseline justify-between gap-6 mb-10">
        <h2 className="text-head font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h2>
        <p className="text-body text-ink-soft shrink-0">
          {services.length} {services.length === 1 ? "servicio" : "servicios"}
        </p>
      </div>

      <ul className="grid lg:grid-cols-2 gap-x-16 gap-y-10">
        {services.map((service, index) => (
          <li key={service.slug} data-reveal style={{ "--d": `${(index % 2) * 80}ms` } as React.CSSProperties}>
            <Link href={service.href} className="group flex gap-5 outline-none">
              <div className="relative w-24 lg:w-40 h-24 lg:h-40 self-start shrink-0 mt-1">
                <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 160px, 96px" className="object-cover" />
              </div>
              <div>
                <h3 className="text-lead font-medium leading-snug text-ink group-hover:text-terra-deep group-focus-visible:text-terra-deep group-focus-visible:underline transition-colors">
                  {service.title}
                </h3>
                {service.options && (
                  <p className="mt-1 text-body font-medium text-terra-deep">{service.options.join(" · ")}</p>
                )}
                <p className="mt-2 text-body text-ink max-w-[52ch]">{service.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
