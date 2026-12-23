import { BlogList } from "@/components/blog-list";
import { CtaBand } from "@/components/cta-band";
import { FaqOpen } from "@/components/faq-open";
import { Footer } from "@/components/footer";
import { HeroMosaic } from "@/components/hero-mosaic";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { PartnersList } from "@/components/partners-list";
import { PaymentsBoard } from "@/components/payments-board";
import { ServicePicker } from "@/components/service-picker";
import { JsonLd } from "@/components/json-ld";
import { CITIES, CONTACT_EMAIL, SITE_URL } from "@/lib/site";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      {/* Organization y no MedicalBusiness: Acudimos aclara en sus preguntas que no es una IPS. */}
      <JsonLd
        data={{
          "@type": "Organization",
          "@id": `${SITE_URL}/#acudimos`,
          name: "Acudimos",
          url: SITE_URL,
          logo: `${SITE_URL}/logo/logo-refactor.png`,
          email: CONTACT_EMAIL,
          telephone: `+${WHATSAPP_NUMBER}`,
          areaServed: CITIES.map((name) => ({ "@type": "City", name })),
          sameAs: ["https://www.instagram.com/acudimos_adultos"],
        }}
      />
      <Navbar />
      <main>
        <HeroMosaic />
        <ServicePicker />
        <HowItWorks />
        <FaqOpen />
        <BlogList />
        <PartnersList />
        <PaymentsBoard />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
