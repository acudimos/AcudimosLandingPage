"use client";

import { WhatsappButton } from "@/components/whatsapp-button";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Blog", href: "/#blog" },
  { label: "Contacto", href: "/#contacto" },
];

const CTA_MESSAGE = "Hola, quiero información sobre los servicios de Acudimos.";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ground">
      <nav aria-label="Principal" className="frame flex items-center justify-between h-[72px]">
        <Link href="/" aria-label="Acudimos, inicio" className="shrink-0">
          <Image src="/logo/logo-refactor.png" alt="Acudimos" width={109} height={48} priority />
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-body font-medium text-ink hover:text-terra-deep focus-visible:text-terra-deep outline-none transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <WhatsappButton message={CTA_MESSAGE} className="!py-2.5 !text-body">
            Escríbenos
          </WhatsappButton>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-movil"
          className="lg:hidden text-body font-medium text-ink py-2 px-1 outline-none focus-visible:text-terra-deep"
        >
          {isOpen ? "Cerrar" : "Menú"}
        </button>
      </nav>

      {isOpen && (
        <div id="menu-movil" className="lg:hidden frame bg-mist pb-8 pt-4">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 text-lead font-medium text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <WhatsappButton message={CTA_MESSAGE} className="mt-4">
            Escríbenos por WhatsApp
          </WhatsappButton>
        </div>
      )}
    </header>
  );
}
