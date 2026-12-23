import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/page-header";
import { PQRSSection } from "@/components/pqrs-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Peticiones, quejas, reclamos y sugerencias",
  description: "Radica tu petición, queja, reclamo o sugerencia ante Acudimos.",
  alternates: { canonical: "/pqrs" },
};

export default function PqrsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          title="Peticiones, quejas y reclamos"
          crumbs={[{ label: "Inicio", href: "/" }]}
          image="/hero/national-cancer-institute-BxXgTQEw1M4-unsplash.jpg"
        >
          <p className="mt-8 text-lead leading-snug max-w-[44ch]">
            Cuéntanos tu petición, queja, reclamo o sugerencia. Te respondemos por correo en el menor tiempo posible.
          </p>
        </PageHeader>
        <PQRSSection />
      </main>
      <Footer />
    </>
  );
}
