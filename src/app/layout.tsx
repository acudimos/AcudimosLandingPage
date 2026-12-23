import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Reveal } from "@/components/reveal";
import { COVERAGE, SITE_URL } from "@/lib/site";

import type { Metadata } from "next";

// Chillax (Fontshare, licencia ITF Free Font: uso comercial permitido).
const chillax = localFont({
  variable: "--font-chillax",
  src: [
    { path: "./fonts/chillax-400.woff2", weight: "400" },
    { path: "./fonts/chillax-500.woff2", weight: "500" },
    { path: "./fonts/chillax-600.woff2", weight: "600" },
  ],
});

const TITLE = `Médico a domicilio y enfermería en casa en ${COVERAGE}`;
const DESCRIPTION =
  `Médico a domicilio, procedimientos de enfermería, bomba de analgesia y cuidado en casa en ${COVERAGE}. Elige lo que necesitas y pídelo por WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${TITLE} | Acudimos`,
    template: "%s | Acudimos",
  },
  description:
    DESCRIPTION,
  keywords: [
    "salud a domicilio",
    "enfermería en casa",
    "médico a domicilio",
    "curaciones a domicilio",
    "bomba de analgesia",
    "cuidadora por horas",
    "cuidado del adulto mayor",
    "Acudimos",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${TITLE} | Acudimos`,
    description:
      DESCRIPTION,
    url: "/",
    siteName: "Acudimos",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/logo/logo-refactor.png",
        alt: "Acudimos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Acudimos`,
    description:
      DESCRIPTION,
    images: ["/logo/logo-refactor.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Las entradas animadas solo ocultan contenido si el JS corre. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Script id="gtm">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5G387ZS8');
          `}
        </Script>
      </head>
      <body
        className={`${chillax.variable} font-sans bg-ground text-ink antialiased overflow-x-clip`}
      >
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5G387ZS8" height="0" width="0" style={{ display: "none", visibility: "hidden" }}>
          </iframe>
        </noscript>
        {children}
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
