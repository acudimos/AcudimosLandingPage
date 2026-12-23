import { CtaBand } from "@/components/cta-band";
import { FaqRows } from "@/components/faq-rows";
import { Footer } from "@/components/footer";
import { FaqJsonLd, JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/page-header";
import { RoofMark } from "@/components/roof-mark";
import { ServiceList } from "@/components/service-list";
import { WhatsappButton } from "@/components/whatsapp-button";
import { allServices, serviceWhatsappMessage, servicesDisclaimer } from "@/data/services/services";
import { CITIES, COVERAGE, localTitle, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ categoria: string; servicio: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allServices.filter((s) => !s.path).map((s) => ({ categoria: s.category.id, servicio: s.slug }));
}

async function findService(params: Props["params"]) {
  const { categoria, servicio } = await params;
  return allServices.find((s) => s.category.id === categoria && s.slug === servicio);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await findService(params);
  if (!service) return {};

  const title = localTitle(service.title);
  return {
    title,
    description: `${service.description} Atendemos en ${COVERAGE}.`,
    alternates: { canonical: service.href },
    openGraph: {
      title,
      description: service.description,
      url: service.href,
      siteName: "Acudimos",
      locale: "es_CO",
      type: "website",
      images: [{ url: service.image, alt: service.title }],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  if (!service) notFound();

  const { category } = service;
  const related = allServices.filter((s) => s.category.id === category.id && s.slug !== service.slug);
  const message = serviceWhatsappMessage(service);

  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: localTitle(service.title),
          serviceType: service.title,
          description: service.description,
          url: `${SITE_URL}${service.href}`,
          image: `${SITE_URL}${service.image}`,
          areaServed: CITIES.map((name) => ({ "@type": "City", name })),
          provider: { "@type": "Organization", "@id": `${SITE_URL}/#acudimos`, name: "Acudimos", url: SITE_URL },
        }}
      />
      {service.faqs && <FaqJsonLd faqs={service.faqs} />}
      <Navbar />
      <main>
        <PageHeader
          title={service.heading ?? service.title}
          crumbs={[
            { label: "Inicio", href: "/" },
            { label: category.label, href: `/servicios/${category.id}` },
          ]}
          image={service.image}
        >
          <p className="mt-8 text-lead leading-snug max-w-[36ch]">{service.description}</p>
          {service.options && (
            <p className="mt-6 text-body font-medium text-terra-deep">{service.options.join(" · ")}</p>
          )}
          <p className="mt-6 text-body font-medium">Atendemos en {COVERAGE}.</p>
          <WhatsappButton message={message} className="mt-8">
            Solicitar por WhatsApp
          </WhatsappButton>
        </PageHeader>

        <section className="frame pb-28 lg:pb-40 grid lg:grid-cols-12 gap-x-8 gap-y-10">
          <h2 data-reveal className="lg:col-span-4 text-head font-semibold leading-[1.05] tracking-[-0.03em]">
            {service.featuresTitle ?? "Qué incluye"}
          </h2>
          <div className="lg:col-span-8">
            <ul className="space-y-5">
              {service.features.map((feature, index) => (
                <li
                  key={feature}
                  data-reveal
                  style={{ "--d": `${index * 60}ms` } as React.CSSProperties}
                  className="flex items-baseline gap-4 text-lead leading-snug"
                >
                  <RoofMark className="text-terra" />
                  {feature}
                </li>
              ))}
            </ul>

            <h2 className="mt-16 text-lead font-semibold">Cómo pedirlo</h2>
            <p className="mt-3 text-body leading-relaxed max-w-[65ch]">
              Escríbenos por WhatsApp, cuéntanos en qué barrio de {COVERAGE} estás y envía la orden médica si la
              tienes. Te confirmamos disponibilidad, valor y qué hace falta para la visita.
            </p>

            {service.sections?.map((section) => (
              <div key={section.title} className="mt-16">
                <h3 className="text-lead font-semibold mb-4">{section.title}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-body leading-relaxed mb-4 max-w-[65ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            {category.id !== "cuidado-y-acompanamiento" && (
              <p className="mt-14 text-body text-ink max-w-[65ch]">{servicesDisclaimer}</p>
            )}
          </div>
        </section>

        {service.faqs && (
          <section className="frame pb-28 lg:pb-40">
            <h2 data-reveal className="text-head font-semibold leading-[1.05] tracking-[-0.03em]">
              Preguntas sobre el servicio
            </h2>
            <FaqRows faqs={service.faqs} />
          </section>
        )}

        {related.length > 0 && <ServiceList title="Otros servicios" services={related} />}

        <CtaBand message={message} />
      </main>
      <Footer />
    </>
  );
}
