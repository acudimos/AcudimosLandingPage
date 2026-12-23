import { LegalPage } from "@/components/legal-page";
import { CONTACT_EMAIL } from "@/lib/site";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso del sitio web de Acudimos, servicios de salud y cuidado a domicilio en Colombia.",
  alternates: { canonical: "/terminos" },
};

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y Condiciones" updated="21 de diciembre de 2026">
      <p>
        Al acceder y usar este sitio web aceptas los presentes términos y
        condiciones. Si no estás de acuerdo con ellos, te pedimos no utilizar
        el sitio.
      </p>

      <h2>1. Objeto del sitio</h2>
      <p>
        Este sitio tiene fines informativos sobre los servicios de salud,
        cuidado y acompañamiento a domicilio que ofrece Acudimos, y sirve como canal de
        contacto y de radicación de PQRS. La información publicada no
        constituye una oferta vinculante: las condiciones, tarifas y alcance de
        cada servicio se acuerdan de forma directa con el cliente antes de su
        prestación.
      </p>

      <h2>2. Contenido informativo</h2>
      <p>
        Los artículos del blog y demás contenidos son de carácter general y no
        reemplazan la valoración, el diagnóstico ni el tratamiento de un
        profesional de la salud. Ante una emergencia médica comunícate con los
        servicios de emergencia.
      </p>

      <h2>3. Canales oficiales</h2>
      <p>
        Nuestros únicos canales oficiales son el WhatsApp {WHATSAPP_DISPLAY},
        el correo {CONTACT_EMAIL} y este sitio web. Acudimos no ofrece empleos
        en el exterior, no entrega subsidios ni ayudas económicas y no solicita
        pagos para procesos de contratación. No nos hacemos responsables por
        comunicaciones, ofertas o cobros realizados por terceros que suplanten
        nuestra identidad.
      </p>

      <h2>4. Uso adecuado</h2>
      <p>
        Te comprometes a usar el sitio de forma lícita, a suministrar
        información veraz en los formularios y a no realizar acciones que
        afecten su funcionamiento o la seguridad de otros usuarios.
      </p>

      <h2>5. Propiedad intelectual</h2>
      <p>
        Los textos, logotipos, diseño y demás elementos de este sitio son de
        propiedad de Acudimos o se usan con autorización de sus titulares. No
        está permitida su reproducción con fines comerciales sin autorización
        previa y por escrito.
      </p>

      <h2>6. Enlaces a terceros</h2>
      <p>
        El sitio puede contener enlaces a páginas de aliados u otros terceros.
        Acudimos no controla ni es responsable por su contenido ni por sus
        políticas de privacidad.
      </p>

      <h2>7. Datos personales</h2>
      <p>
        El tratamiento de los datos que nos suministres se rige por nuestra{" "}
        <Link href="/privacidad" className="text-terra-deep underline">
          Política de Privacidad y Tratamiento de Datos Personales
        </Link>
        .
      </p>

      <h2>8. Modificaciones y ley aplicable</h2>
      <p>
        Acudimos puede actualizar estos términos en cualquier momento; la
        versión vigente será la publicada en esta página. Estos términos se
        rigen por las leyes de la República de Colombia.
      </p>
    </LegalPage>
  );
}
