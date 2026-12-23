import { WhatsappButton } from "@/components/whatsapp-button";
import { partners } from "@/data/partners/partners";
import { serviceCategories } from "@/data/services/services";
import { CONTACT_EMAIL, COVERAGE } from "@/lib/site";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import Link from "next/link";

const linkClass =
  "text-body text-ground hover:text-butter focus-visible:text-butter focus-visible:underline outline-none transition-colors";

export function Footer() {
  const columns = [
    {
      title: "Servicios",
      links: serviceCategories.map((c) => ({ label: c.label, href: `/servicios/${c.id}` })),
    },
    {
      title: "Acudimos",
      links: [
        { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
        { label: "Blog", href: "/#blog" },
        { label: "PQRS", href: "/pqrs" },
        { label: "Instagram", href: "https://www.instagram.com/acudimos_adultos" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Términos y condiciones", href: "/terminos" },
        { label: "Política de privacidad", href: "/privacidad" },
      ],
    },
    {
      title: "Aliados",
      links: partners.map((p) => ({ label: p.name, href: p.url })),
    },
  ];

  return (
    <footer className="bg-slate text-ground">
      <div className="frame pt-14 pb-10 grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="lg:col-span-2">
            <h2 className="text-body font-semibold mb-4">{column.title}</h2>
            <ul className="space-y-2.5">
              {column.links.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={linkClass}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}

        <address className="col-span-2 lg:col-span-4 not-italic space-y-2.5">
          <h2 className="text-body font-semibold mb-4">Contacto</h2>
          <p>
            <a href={whatsappLink("Hola, quiero comunicarme con Acudimos.")} target="_blank" rel="noopener noreferrer" data-gtag-conversion="whatsapp" className={`btn-wpp ${linkClass}`}>
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-body text-ground">Atendemos en {COVERAGE}</p>
          <p className="text-body text-ground">Lunes a viernes, 7:00 a. m. a 7:00 p. m.</p>
          <p className="text-body text-ground">Sábados, 8:00 a. m. a 4:00 p. m.</p>
        </address>
      </div>

      <div className="frame pb-10 flex flex-wrap items-center gap-x-10 gap-y-6">
        <p className="text-small text-ground">© 2026 Acudimos. Todos los derechos reservados.</p>
        <p className="text-small text-ground">
          Foto de toma de presión:{" "}
          <a href="https://www.flickr.com/photos/159630537@N08/41871793415" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Homedust</a>,{" "}
          <a href="https://creativecommons.org/licenses/by/2.0/deed.es" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">CC BY 2.0</a>
        </p>
        <WhatsappButton message="Hola, quiero información sobre los servicios de Acudimos." className="!py-2.5">
          Escríbenos
        </WhatsappButton>
      </div>

      {/* Botón flotante de WhatsApp: flota, por eso es lo único con sombra. taste-skill-ignore */}
      <a
        href={whatsappLink("Hola, quiero más información sobre los servicios de Acudimos.")}
        target="_blank"
        rel="noopener noreferrer"
        data-gtag-conversion="whatsapp"
        className="btn-wpp fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 focus-visible:scale-105 outline-none"
        aria-label="Escríbenos por WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </footer>
  );
}
