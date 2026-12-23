import { CtaBand } from "@/components/cta-band";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/page-header";
import { ServiceList } from "@/components/service-list";
import { WhatsappButton } from "@/components/whatsapp-button";
import { allServices, serviceCategories, servicesDisclaimer } from "@/data/services/services";
import { COVERAGE, localTitle } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCategories.map((category) => ({ categoria: category.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const category = serviceCategories.find((c) => c.id === categoria);
  if (!category) return {};

  const title = localTitle(category.label);
  return {
    title,
    description: category.intro,
    alternates: { canonical: `/servicios/${category.id}` },
    openGraph: {
      title,
      description: category.intro,
      url: `/servicios/${category.id}`,
      siteName: "Acudimos",
      locale: "es_CO",
      type: "website",
      images: [{ url: category.image, alt: category.label }],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { categoria } = await params;
  const category = serviceCategories.find((c) => c.id === categoria);
  if (!category) notFound();

  const services = allServices.filter((s) => s.category.id === category.id);
  const message = `Hola, quiero información sobre ${category.label.toLowerCase()} en casa.`;
  // El aviso de orden médica y recargos aplica a los procedimientos de salud, no al acompañamiento.
  const showDisclaimer = category.id !== "cuidado-y-acompanamiento";

  return (
    <>
      <Navbar />
      <main>
        <PageHeader title={category.label} crumbs={[{ label: "Inicio", href: "/" }]} image={category.image}>
          <p className="mt-8 text-lead leading-snug max-w-[34ch]">{category.intro}</p>
          <p className="mt-6 text-body font-medium">Atendemos en {COVERAGE}.</p>
          <WhatsappButton message={message} className="mt-8">
            Pedir por WhatsApp
          </WhatsappButton>
        </PageHeader>

        <ServiceList title="Servicios" services={services} />

        {showDisclaimer && (
          <p className="frame -mt-12 lg:-mt-24 pb-28 lg:pb-40 text-body text-ink max-w-[75ch]">
            {servicesDisclaimer}
          </p>
        )}

        <CtaBand message={message} />
      </main>
      <Footer />
    </>
  );
}
