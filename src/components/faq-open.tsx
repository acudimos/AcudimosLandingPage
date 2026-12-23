import { FaqRows } from "@/components/faq-rows";
import { FaqJsonLd } from "@/components/json-ld";
import { homeFaqs } from "@/data/faqs/faqs";
import Link from "next/link";

export function FaqOpen() {
  return (
    <section id="preguntas" className="frame scroll-mt-20 py-28 lg:py-40">
      <FaqJsonLd faqs={homeFaqs} />
      <h2 data-reveal className="text-head font-semibold leading-[1.02] tracking-[-0.03em]">
        Antes de la visita
      </h2>
      <FaqRows faqs={homeFaqs} />
      <div className="mt-14 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <Link
          href="/preguntas-frecuentes"
          className="lg:col-start-6 lg:col-span-6 text-body font-medium underline underline-offset-4 hover:text-terra-deep focus-visible:text-terra-deep outline-none"
        >
          Ver todas las preguntas
        </Link>
      </div>
    </section>
  );
}
