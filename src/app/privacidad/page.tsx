import { LegalPage } from "@/components/legal-page";
import { CONTACT_EMAIL } from "@/lib/site";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad y Tratamiento de Datos Personales",
  description:
    "Política de tratamiento de datos personales de Acudimos conforme a la Ley 1581 de 2012 y el Decreto 1074 de 2015.",
  alternates: { canonical: "/privacidad" },
};

// TODO(legal): completar razón social, NIT y dirección reales; la Ley 1581 exige identificar al responsable.
const RESPONSABLE = {
  nombre: "Acudimos",
  nit: "",
  direccion: "",
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      title="Política de Privacidad y Tratamiento de Datos Personales"
      updated="21 de diciembre de 2026"
    >
      <p>
        En cumplimiento de la Ley Estatutaria 1581 de 2012, el Decreto 1074 de
        2015 (que compila el Decreto 1377 de 2013) y demás normas que las
        modifiquen o complementen, {RESPONSABLE.nombre} adopta la presente
        política para el tratamiento de los datos personales que recolecta a
        través de este sitio web y de sus canales de atención.
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Nombre: {RESPONSABLE.nombre}</li>
        {RESPONSABLE.nit && <li>NIT: {RESPONSABLE.nit}</li>}
        {RESPONSABLE.direccion && <li>Dirección: {RESPONSABLE.direccion}</li>}
        <li>Correo electrónico: {CONTACT_EMAIL}</li>
        <li>Teléfono / WhatsApp: {WHATSAPP_DISPLAY}</li>
      </ul>

      <h2>2. Datos que recolectamos</h2>
      <p>
        Recolectamos los datos que tú nos entregas de forma voluntaria al
        diligenciar el formulario de PQRS o al comunicarte por WhatsApp o
        correo electrónico: nombre completo, número de identificación, correo
        electrónico, teléfono y el contenido de tu mensaje. Al coordinar un
        servicio también podemos recibir información sobre la persona que
        recibirá el cuidado.
      </p>
      <p>
        Algunos de estos datos pueden ser <strong>datos sensibles</strong>,
        como información sobre la salud o condición de un paciente. No
        estás obligado a suministrarlos; si lo haces, los trataremos solo para
        prestar el servicio solicitado y con las medidas de seguridad
        reforzadas que exige la ley.
      </p>
      <p>
        Este sitio también usa herramientas de analítica (Google Tag Manager y
        Vercel Analytics) que registran información técnica de navegación de
        forma agregada.
      </p>

      <h2>3. Finalidades del tratamiento</h2>
      <ul>
        <li>Atender, tramitar y responder peticiones, quejas, reclamos y sugerencias.</li>
        <li>Contactarte para brindarte información sobre nuestros servicios y coordinar su prestación.</li>
        <li>Verificar tu identidad cuando radiques una solicitud.</li>
        <li>Cumplir obligaciones legales, contractuales y requerimientos de autoridades.</li>
        <li>Medir y mejorar el funcionamiento de este sitio web.</li>
      </ul>

      <h2>4. Derechos del titular</h2>
      <p>Como titular de los datos tienes derecho a:</p>
      <ul>
        <li>Conocer, actualizar y rectificar tus datos personales.</li>
        <li>Solicitar prueba de la autorización otorgada.</li>
        <li>Ser informado sobre el uso que se ha dado a tus datos.</li>
        <li>Revocar la autorización y/o solicitar la supresión de tus datos cuando no se respeten los principios, derechos y garantías legales.</li>
        <li>Acceder gratuitamente a tus datos personales.</li>
        <li>Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la ley, una vez agotado el trámite ante nosotros.</li>
      </ul>

      <h2>5. Cómo ejercer tus derechos</h2>
      <p>
        Puedes enviar tu consulta o reclamo al correo {CONTACT_EMAIL} o a
        través del formulario de PQRS de este sitio, indicando tu nombre,
        número de identificación, la descripción de tu solicitud y un medio de
        contacto.
      </p>
      <ul>
        <li>
          <strong>Consultas:</strong> se responderán en un máximo de diez (10)
          días hábiles, prorrogables por cinco (5) días hábiles más, informando
          el motivo de la demora.
        </li>
        <li>
          <strong>Reclamos</strong> (corrección, actualización, supresión o
          revocatoria): se responderán en un máximo de quince (15) días
          hábiles, prorrogables por ocho (8) días hábiles más, informando el
          motivo de la demora.
        </li>
      </ul>

      <h2>6. Seguridad y encargados</h2>
      <p>
        Adoptamos medidas técnicas, humanas y administrativas razonables para
        proteger tus datos contra pérdida, consulta, uso o acceso no
        autorizado. Para operar el sitio utilizamos proveedores tecnológicos
        (por ejemplo, servicios de envío de correo y alojamiento web) que
        actúan como encargados del tratamiento y solo pueden usar los datos
        para las finalidades aquí descritas.
      </p>

      <h2>7. Vigencia</h2>
      <p>
        Esta política rige a partir de la fecha de su última actualización.
        Los datos se conservarán mientras sean necesarios para las finalidades
        descritas o mientras exista una obligación legal o contractual. Cualquier
        cambio sustancial será publicado en esta página.
      </p>
    </LegalPage>
  );
}
