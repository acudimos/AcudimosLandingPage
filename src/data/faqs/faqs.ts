import { COVERAGE } from "@/lib/site";

export type Faq = {
  question: string;
  answer: string;
  /** Solo lo usa faq-cards.tsx, el diseño anterior. */
  tab?: string;
  /** Orden en la página de inicio; sin él, solo sale en /preguntas-frecuentes. */
  homeOrder?: number;
};

export const faqs: Faq[] = [
  {
    question: "¿Qué servicios prestan en casa?",
    homeOrder: 1,
    answer:
      "Enfermería (medicamentos, curaciones, sondas, controles), consulta con médico general, cuidado y acompañamiento por horas, y sesiones de educación en salud. No hacemos aseo general ni labores domésticas.",
  },
  {
    question:
      "¿Y si mi familiar necesita una inyección, curación, cambio de pañal o baño asistido?",
    homeOrder: 2,
    answer:
      "En Acudimos contamos con servicios de aplicación de inyecciones y curaciones, realizados por personal de salud calificado y de acuerdo con las indicaciones médicas correspondientes. También brindamos apoyo en el cambio de pañal y el baño asistido, según las necesidades de cada persona. Para consultar disponibilidad y otros servicios, comunícate con nuestro equipo.",
  },
  {
    question: "¿Qué servicios no ofrece Acudimos?",
    homeOrder: 3,
    answer:
      "Acudimos sí ofrece servicios de enfermería y cuidado, dentro del alcance de su portafolio, como procedimientos básicos de enfermería, aplicación de inyecciones, curaciones, cambio de pañal y baño asistido. No somos una IPS ni prestamos servicios exclusivos de una IPS. Tampoco ofrecemos aseo general o doméstico ni labores de limpieza del hogar. Nuestro servicio se enfoca en el cuidado y bienestar de la persona.",
  },
  {
    question: "¿El servicio es solo para personas mayores?",
    homeOrder: 4,
    answer:
      "Aunque acompañamos principalmente a personas mayores, nuestros servicios también están disponibles para personas de otras edades que necesiten apoyo temporal o continuo. Por ejemplo, durante una recuperación o el posoperatorio, o cuando una persona con discapacidad requiere acompañamiento y ayuda en sus actividades cotidianas.",
  },
  {
    question: "¿El transporte del cuidador está incluido en la tarifa?",
    homeOrder: 5,
    answer:
      "El desplazamiento del cuidador hasta el lugar acordado para iniciar el servicio está incluido. Si se solicita acompañamiento a una cita médica u otro destino, la familia asume el transporte de la persona acompañada y del cuidador desde el lugar de encuentro hasta el destino, y de regreso al lugar de encuentro.",
  },
  {
    question: "¿Necesito orden médica?",
    answer:
      "Depende del servicio. El acompañamiento y la consulta médica no la necesitan. La aplicación de medicamentos, las sondas y otros procedimientos sí pueden requerirla. Al escribirnos te decimos qué hace falta en tu caso.",
  },
  {
    question: "¿Qué puede tener recargo?",
    answer:
      "En los procedimientos de salud, la atención nocturna, dominical o festiva y el desplazamiento según la distancia. Los medicamentos, insumos especiales, oxígeno y dispositivos no incluidos se cotizan aparte. Pide el valor completo antes de confirmar.",
  },
  {
    question: "¿A quién envían a mi casa?",
    answer:
      "Los cuidadores pasan por entrevista, visita domiciliaria, examen médico de ingreso y, en algunos casos, prueba de polígrafo. Los procedimientos de enfermería y la consulta los hace personal de salud.",
  },
  {
    question: "¿Atienden emergencias vitales?",
    homeOrder: 6,
    answer:
      "No reemplazamos una ambulancia ni un servicio de urgencias. Ante dolor en el pecho, dificultad para respirar, pérdida de conciencia o sangrado abundante, llama al 123.",
  },
  {
    question: "¿Dónde se presta el servicio?",
    answer:
      `Atendemos en ${COVERAGE}, principalmente en casa. El acompañamiento también puede ser en hospitales, citas o cualquier lugar donde haga falta.`,
  },
  {
    question: "¿Puedo escoger el cuidador?",
    answer:
      "Escuchamos tus preferencias para asignar a la persona que mejor se adapte a ti o a tu familia. Contamos con hombres y mujeres de distintas edades.",
  },
  {
    question: "¿Puedo pedir que se respete una creencia religiosa?",
    answer:
      "Claro. Respetamos las creencias de cada persona, tanto de las familias como de nuestro equipo.",
  },
  {
    question: "¿La familia debe ofrecer alimentación al cuidador?",
    answer:
      "No es obligatorio. Nuestros cuidadores llevan su propia alimentación. Si la familia desea ofrecerles algo, puede hacerlo de manera voluntaria; lo recibirán con agradecimiento.",
  },
];

export const homeFaqs = faqs
  .filter((faq) => faq.homeOrder)
  .sort((a, b) => a.homeOrder! - b.homeOrder!);
