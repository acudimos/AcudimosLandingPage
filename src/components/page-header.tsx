import Image from "next/image";
import Link from "next/link";

/** Encabezado de las páginas internas: texto a la izquierda, la foto dentro de la casa a la derecha. */
export function PageHeader({
  title,
  crumbs = [],
  image,
  imageAlt = "",
  children,
}: {
  title: string;
  crumbs?: { label: string; href: string }[];
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="frame pt-12 lg:pt-20 pb-28 lg:pb-40 grid lg:grid-cols-12 gap-x-8 gap-y-14 items-center">
      <div className="lg:col-span-6">
        {crumbs.length > 0 && (
          <nav data-reveal aria-label="Ruta" className="mb-6 text-body text-ink-soft">
            {crumbs.map((crumb) => (
              <span key={crumb.href}>
                <Link href={crumb.href} className="hover:text-terra-deep focus-visible:text-terra-deep underline underline-offset-4 outline-none">
                  {crumb.label}
                </Link>
                <span aria-hidden="true"> / </span>
              </span>
            ))}
          </nav>
        )}
        <h1 data-reveal style={{ "--d": "80ms" } as React.CSSProperties} className="text-head font-semibold leading-[1.02] tracking-[-0.03em] text-balance">{title}</h1>
        <div data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
          {children}
        </div>
      </div>

      {image && (
      <div className="lg:col-span-6 relative lg:-mr-[clamp(1.25rem,4vw,4rem)]">
        <div aria-hidden="true" className="shape-house [--roof:50%] absolute inset-0 bg-terra lg:[--roof:42%] -translate-x-[6%] -translate-y-[5%]" />
        <div className="shape-house [--roof:50%] relative aspect-square lg:aspect-[5/6] lg:[--roof:42%]">
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
      )}
    </section>
  );
}
