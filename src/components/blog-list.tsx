import { blogPosts } from "@/data/blog";
import Image from "next/image";
import Link from "next/link";

export function BlogList() {
  return (
    <section id="blog" className="frame scroll-mt-24 pb-28 lg:pb-40">
      <div data-reveal className="flex items-baseline justify-between gap-6 mb-10">
        <h2 className="text-head font-semibold leading-[1.05] tracking-[-0.03em]">Para leer en familia</h2>
        <p className="text-body text-ink-soft shrink-0">{blogPosts.length} artículos</p>
      </div>

      <ul className="grid lg:grid-cols-2 gap-x-16 gap-y-10">
        {blogPosts.map((post, index) => (
          <li key={post.slug} data-reveal style={{ "--d": `${index * 80}ms` } as React.CSSProperties}>
            <Link href={`/blog/${post.slug}`} className="group flex gap-5 outline-none">
              <div className="relative w-24 lg:w-40 h-24 lg:h-40 self-start shrink-0 mt-1">
                <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 160px, 96px" className="object-cover" />
              </div>
              <div>
                <h3 className="text-lead font-medium leading-snug text-ink group-hover:text-terra-deep group-focus-visible:text-terra-deep group-focus-visible:underline transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-body text-ink max-w-[52ch] line-clamp-3">{post.description}</p>
                <p className="mt-2 text-small text-ink-soft">
                  {post.category} · {post.date}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
