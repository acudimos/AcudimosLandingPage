"use client";

import { RoofMark } from "@/components/roof-mark";
import { WhatsappButton } from "@/components/whatsapp-button";
import { allServices, serviceCategories } from "@/data/services/services";
import Link from "next/link";
import { useState } from "react";

/** Índice completo de servicios: se marcan los necesarios y salen en un solo mensaje de WhatsApp. */
export function ServicePicker() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id);
  const [picked, setPicked] = useState<string[]>([]);
  const chosen = allServices.filter((s) => picked.includes(s.href));

  const toggle = (href: string) =>
    setPicked((current) => (current.includes(href) ? current.filter((h) => h !== href) : [...current, href]));

  const message = chosen.length
    ? `Hola, quiero pedir en casa:\n${chosen.map((s) => `- ${s.title}`).join("\n")}`
    : "Hola, no sé qué servicio necesito. ¿Me ayudan a elegir?";

  return (
    <section
      id="servicios"
      className="frame scroll-mt-20 py-28 lg:py-40 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-8"
    >
      <div className="lg:col-span-5">
        <h2 data-reveal className="text-head font-semibold leading-[1.02] tracking-[-0.03em]">
          ¿Qué necesitas en casa?
        </h2>
        <div
          data-reveal
          role="group"
          aria-label="Tipo de servicio"
          style={{ "--d": "80ms" } as React.CSSProperties}
          className="mt-10 grid grid-cols-2 lg:grid-cols-1 gap-1.5"
        >
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={category.id === activeId}
              onClick={() => setActiveId(category.id)}
              className="group text-left px-3 lg:px-6 py-4 bg-mist text-ink hover:bg-butter focus-visible:bg-butter aria-pressed:bg-ink aria-pressed:text-ground outline-none transition-colors cursor-pointer"
            >
              <span className="block text-body lg:text-lead font-medium leading-tight">{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div data-reveal className="mt-6 lg:mt-0 lg:col-start-6 lg:col-span-7 lg:row-span-2">
        {serviceCategories.map((category) => (
          <ul key={category.id} hidden={category.id !== activeId} aria-label={category.label} className="space-y-1.5">
            {allServices
              .filter((s) => s.category.id === category.id)
              .map((service) => (
                <li
                  key={service.href}
                  className="flex items-stretch bg-mist has-checked:bg-butter transition-colors"
                >
                  <label className="group flex-1 flex items-start gap-4 px-4 lg:px-6 py-4 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={picked.includes(service.href)}
                      onChange={() => toggle(service.href)}
                      className="mt-1 size-5 shrink-0 accent-ink cursor-pointer"
                    />
                    <span>
                      <span className="block text-lead font-medium leading-tight group-hover:text-terra-deep transition-colors">
                        {service.title}
                      </span>
                      {service.options && <span className="block mt-1 text-body leading-snug">{service.options.join(", ")}</span>}
                    </span>
                  </label>
                  <Link
                    href={service.href}
                    aria-label={`Ver ${service.title}`}
                    className="flex items-center px-4 lg:px-6 text-body font-medium underline underline-offset-4 hover:bg-ink hover:text-ground focus-visible:bg-ink focus-visible:text-ground outline-none transition-colors"
                  >
                    Ver
                  </Link>
                </li>
              ))}
          </ul>
        ))}
      </div>

      {/* En el celular la solicitud acompaña la lista desde que hay algo marcado. */}
      <div className={`mt-6 lg:mt-1.5 lg:col-span-5 lg:self-start lg:sticky lg:top-24 lg:bottom-auto bg-terra p-4 lg:p-6 ${chosen.length ? "sticky bottom-0" : ""}`}>
        <h3 className="text-lead font-semibold">Tu solicitud{chosen.length > 0 && ` (${chosen.length})`}</h3>
        <div aria-live="polite" className={`mt-3 text-body ${chosen.length ? "max-lg:sr-only" : ""}`}>
          {chosen.length ? (
            <ul className="space-y-1">
              {chosen.map((service) => (
                <li key={service.href} className="flex items-baseline gap-3">
                  <RoofMark />
                  {service.title}
                </li>
              ))}
            </ul>
          ) : (
            <p>Marca uno o varios servicios. Si no sabes cuál, te ayudamos a elegir.</p>
          )}
        </div>
        <WhatsappButton message={message} tone="inkOnTerra" className="mt-3 lg:mt-5">
          {chosen.length ? "Enviar por WhatsApp" : "Ayúdenme a elegir"}
        </WhatsappButton>
        <p className="mt-3 text-small">
          Consulta los <Link href="/terminos" className="underline underline-offset-4">términos</Link> y cómo{" "}
          <Link href="/privacidad" className="underline underline-offset-4">tratamos tus datos</Link>.
        </p>
      </div>
    </section>
  );
}
