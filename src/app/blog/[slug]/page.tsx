import { CtaBand } from "@/components/cta-band";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/page-header";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "./blog-post.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.isoDate,
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      siteName: "Acudimos",
      locale: "es_CO",
      authors: [post.author],
      images: [{ url: post.image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // "Título: subtítulo" -> el h1 lleva el título y el resto va debajo, sin perder palabras.
  const [heading, ...rest] = post.title.split(": ");
  const subtitle = rest.join(": ");

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.isoDate,
          image: `${SITE_URL}${post.image}`,
          url: `${SITE_URL}/blog/${post.slug}`,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@type": "Organization", "@id": `${SITE_URL}/#acudimos`, name: "Acudimos" },
        }}
      />
      <Navbar />
      <main>
        <PageHeader
          title={heading}
          crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/#blog" }]}
          image={post.image}
        >
          {subtitle && (
            <p className="mt-6 text-lead font-medium leading-snug max-w-[34ch]">
              {subtitle.charAt(0).toUpperCase() + subtitle.slice(1)}
            </p>
          )}
          <p className="mt-6 text-body leading-relaxed max-w-[52ch]">{post.description}</p>
          <p className="mt-6 text-body text-ink-soft">
            {post.author} · <time dateTime={post.isoDate}>{post.date}</time>
          </p>
        </PageHeader>

        <div className="frame pb-28 lg:pb-40">
          <article data-reveal className="blog-article max-w-[68ch] mx-auto">{post.content}</article>
        </div>

        <CtaBand message={`Hola, leí el artículo "${post.title}" y quiero información sobre sus servicios.`} />
      </main>
      <Footer />
    </>
  );
}
