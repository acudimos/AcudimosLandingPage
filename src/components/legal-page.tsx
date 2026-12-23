import "@/app/blog/[slug]/blog-post.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/page-header";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader title={title} crumbs={[{ label: "Inicio", href: "/" }]}>
          <p className="mt-6 text-body text-ink-soft">Última actualización: {updated}</p>
        </PageHeader>
        <div className="frame pb-28 lg:pb-40">
          <article data-reveal className="blog-article max-w-[68ch] mx-auto">{children}</article>
        </div>
      </main>
      <Footer />
    </>
  );
}
