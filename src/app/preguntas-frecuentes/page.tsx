import { CtaBand } from "@/components/cta-band";
import { Footer } from "@/components/footer";
import { FaqJsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/page-header";
import { faqs } from "@/data/faqs/faqs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas sobre servicios, orden médica, tarifas, recargos y seguridad de la atención a domicilio de Acudimos.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <Navbar />
      <main>
        <PageHeader
          title="Preguntas frecuentes"
          crumbs={[{ label: "Inicio", href: "/" }]}
          image="/hero/age-cymru-krSBI6OVRLM-unsplash.jpg"
        >
          <p className="mt-8 text-lead leading-snug max-w-[40ch]">
            Si tu duda no está aquí, escríbenos por WhatsApp y te respondemos.
          </p>
        </PageHeader>

        <section aria-label="Preguntas" className="frame pb-28 lg:pb-40">
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0} data-reveal className="group bg-mist mb-2">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer outline-none px-5 lg:px-8 py-6 text-lead font-medium leading-snug hover:text-terra-deep focus-visible:underline underline-offset-4 transition-colors">
                  {faq.question}
                </summary>
                <p className="px-5 lg:px-8 pb-8 text-body max-w-[60ch]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
