"use client";

import { Button } from "@/components/ui/button";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import emailjs from "@emailjs/browser";
import {
    AlertCircle,
    CheckCircle,
    Mail,
    Phone,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_CONFIG_SERVICE_ID!;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_CONFIG_TEMPLATE_ID!;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_CONFIG_PUBLIC_KEY!;

export function PQRSSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    identification: "",
    phone: "",
    type: "peticion",
    subject: "",
    message: "",
  });
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(false);
    setSubmitted(false);
    setIsSubmitting(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          name: formData.name,
          email: formData.email,
          identification: formData.identification,
          phone: formData.phone,
          request_type: formData.type,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email,
          type: formData.type,
          // Prueba de la autorización (Ley 1581 de 2012)
          data_authorization: `Aceptada el ${new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" })}`,
        },
        PUBLIC_KEY,
      );

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        identification: "",
        phone: "",
        type: "peticion",
        subject: "",
        message: "",
      });
      setAcceptedPrivacy(false);

      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("Error al enviar el correo:", error);
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="pqrs" className="frame pb-28 lg:pb-40">
      <div data-reveal className="max-w-2xl mx-auto">
        <div className="bg-mist p-6 lg:p-10">
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    <p className="font-semibold">
                      ¡Gracias! Tu PQRS ha sido enviada correctamente.
                    </p>
                  </div>
                </div>
              )}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-2 text-red-700">
                    <AlertCircle className="w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">
                        Error al enviar tu PQRS
                      </p>
                      <p className="text-body">
                        Lo sentimos, hubo un problema al enviar tu solicitud.
                        Por favor, intenta nuevamente o contáctanos
                        directamente.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="identification"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Numero de Identificación
                  </label>
                  <input
                    type="text"
                    id="identification"
                    name="identification"
                    value={formData.identification}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="1234567890"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="+57 300 000 0000"
                  />
                </div>
                <div>
                  <label
                    htmlFor="type"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Tipo de Solicitud
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="peticion">Petición</option>
                    <option value="queja">Queja</option>
                    <option value="reclamo">Reclamo</option>
                    <option value="sugerencia">Sugerencia</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Asunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="Asunto de tu solicitud"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-body font-medium text-ink mb-2"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    rows={5}
                    className="w-full px-4 py-2 border border-ink-soft bg-ground focus:ring-2 focus:ring-terra focus:border-transparent outline-none transition resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="Cuéntanos con detalle tu solicitud..."
                  />
                </div>
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="data-authorization"
                    checked={acceptedPrivacy}
                    onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                    required
                    disabled={isSubmitting}
                    className="mt-1 h-4 w-4 flex-shrink-0 accent-terra"
                  />
                  <label
                    htmlFor="data-authorization"
                    className="text-body text-ink"
                  >
                    Autorizo de manera previa, expresa e informada a Acudimos
                    para tratar mis datos personales con el fin de gestionar
                    esta solicitud, conforme a la{" "}
                    <Link
                      href="/privacidad"
                      target="_blank"
                      className="text-ink font-medium underline"
                    >
                      Política de Tratamiento de Datos Personales
                    </Link>
                    . Consulta también los{" "}
                    <Link href="/terminos" target="_blank" className="text-ink font-medium underline">
                      Términos y Condiciones
                    </Link>
                    .
                  </label>
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-terra hover:bg-ink hover:text-ground text-ink font-semibold py-3 h-auto rounded-none text-body transition disabled:bg-stone disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Enviando...
                    </span>
                  ) : (
                    "Enviar PQRS"
                  )}
                </Button>
              </form>

              <div className="mt-10">
                <p className="text-body text-ink">
                  También puedes contactarnos directamente:
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <a
                    href="mailto:info@acudimosadultos.com"
                    className="flex items-center justify-center gap-2 p-3 bg-ground hover:bg-butter transition text-ink text-body"
                  >
                    <Mail className="w-4 h-4 text-terra-deep" />
                    info@acudimosadultos.com
                  </a>
                  <a
                    href={whatsappLink(
                      "Hola, quiero radicar una PQRS con Acudimos."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-gtag-conversion="whatsapp"
                    className="flex items-center justify-center gap-2 p-3 bg-ground hover:bg-butter transition text-ink text-body btn-wpp"
                  >
                    <Phone className="w-4 h-4 text-terra-deep" />
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
        </div>
      </div>
    </section>
  );
}
