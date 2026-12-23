import { COVERAGE } from "@/lib/site";

export type Service = {
  /** Parte final de la URL: /servicios/<categoria>/<slug>. */
  slug: string;
  title: string;
  /** Opcional: título de la página, si es distinto del nombre en las listas. */
  heading?: string;
  description: string;
  features: string[];
  /** Opcional: título de la lista de features ("Qué incluye" por defecto). */
  featuresTitle?: string;
  /** Variantes del mismo servicio (jornadas, vías, tipos de curación). */
  options?: string[];
  /** Opcional: si no se define, se usa la imagen de la categoría. */
  image?: string;
  /** Opcional: si no se define, se arma un mensaje por defecto. */
  whatsappMessage?: string;
  /** Opcional: cuerpo de texto de la página del servicio. */
  sections?: { title: string; paragraphs: string[] }[];
  /** Opcional: preguntas propias del servicio. */
  faqs?: { question: string; answer: string }[];
  /** Opcional: URL propia fuera de /servicios (con su page.tsx). */
  path?: string;
};

export type ServiceCategory = {
  /** Parte de la URL: /servicios/<id>. */
  id: string;
  label: string;
  /** Una línea: lo que se resuelve con esta categoría. */
  tagline: string;
  intro: string;
  image: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "enfermeria-en-casa",
    label: "Enfermería en casa",
    tagline: "Medicamentos, curaciones, sondas y controles sin salir de casa.",
    intro:
      "Procedimientos de enfermería en el domicilio con técnica estéril, vigilancia del paciente y orientación al cuidador.",
    image: "/hero/professional-care.webp",
    services: [
      {
        slug: "aplicacion-de-medicamentos",
        image: "/services/inyeccion-bsT-u4nBe7o-unsplash.jpg",
        faqs: [
          { question: "¿Necesito orden médica?", answer: "Sí. Verificamos la orden y el medicamento antes de aplicarlo." },
          { question: "¿Ustedes llevan el medicamento?", answer: "Los medicamentos no están incluidos y se cotizan aparte. Si ya lo tienes, cuéntanos cuál es al escribirnos." },
        ],
        title: "Aplicación de medicamentos",
        description:
          "Administración de los medicamentos que ordenó tu médico, incluidos esquemas de antibiótico, con verificación de la orden y vigilancia antes, durante y después de aplicarlos.",
        options: ["Intramuscular", "Subcutánea", "Intravenosa", "Oral", "Esquema de antibiótico"],
        features: [
          "Verificación de la orden médica y del medicamento",
          "Técnica estéril y manejo seguro de insumos",
          "Vigilancia para detectar a tiempo reacciones adversas",
          "Registro de cada dosis administrada",
          "Apoyo en pacientes con varios medicamentos o dificultad para tragar",
        ],
      },
      {
        slug: "medicamentos-paliativos",
        title: "Medicamentos paliativos",
        description:
          "Administración de medicamentos para el control de síntomas en cuidado paliativo, con un enfoque centrado en el confort del paciente y el apoyo a la familia.",
        features: [
          "Enfoque en el confort y la dignidad del paciente",
          "Control de síntomas según la prescripción",
          "Acompañamiento y orientación a la familia",
          "Requiere orden médica vigente",
        ],
        image: "/hero/national-cancer-institute-BxXgTQEw1M4-unsplash.jpg",
      },
      {
        slug: "canalizacion-e-hidratacion",
        image: "/services/canalizacion-UF-wfL1A2x8-unsplash.jpg",
        faqs: [
          { question: "¿Cómo pido un suero en casa?", answer: "La hidratación requiere una valoración médica previa, que se hace por telemedicina. Con ella se define si es adecuada para ti." },
          { question: "¿También retiran el catéter?", answer: "Sí. Retiramos el acceso venoso y cuidamos el sitio de punción." },
        ],
        title: "Canalización e hidratación",
        description:
          "Instalación y retiro de accesos venosos periféricos, e hidratación intravenosa en casa respaldada por una valoración médica por telemedicina.",
        options: ["Canalización", "Retiro de catéter", "Hidratación con valoración médica"],
        features: [
          "Instalación con técnica estéril, fijación y rotulado del catéter",
          "Valoración médica previa por telemedicina para la hidratación",
          "Retiro seguro y cuidado del sitio de punción",
          "Educación sobre el cuidado del acceso venoso",
        ],
      },
      {
        slug: "curaciones",
        image: "/services/curacion-k8lvbvqCc6w-unsplash.jpg",
        faqs: [
          { question: "¿Qué heridas atienden?", answer: "Desde una limpieza sencilla hasta heridas quirúrgicas, complejas o lesiones por presión. Al escribirnos puedes contarnos cómo está la herida." },
          { question: "¿Los apósitos están incluidos?", answer: "Los insumos especiales que no estén incluidos se cotizan según el tipo de herida." },
        ],
        title: "Curaciones",
        description:
          "Cuidado de heridas en casa con técnica estéril, desde una limpieza sencilla hasta heridas complejas, quirúrgicas o lesiones por presión.",
        options: ["Simple", "Avanzada", "Herida quirúrgica", "Lesión por presión", "Cambio de apósitos"],
        features: [
          "Limpieza y cubrimiento con técnica estéril",
          "Apósitos especializados según el tipo de herida",
          "Vigilancia de signos de infección",
          "Recomendaciones de cambios de posición para prevenir nuevas lesiones",
          "Registro de la evolución entre curaciones",
        ],
      },
      {
        slug: "retiro-de-puntos-o-grapas",
        image: "/services/retiro-de-puntos-SwWjCbIIoFE-unsplash.jpg",
        title: "Retiro de puntos o grapas",
        description:
          "Retiro de suturas o grapas quirúrgicas en el momento indicado por tu médico, con limpieza de la zona y verificación del cierre de la herida.",
        features: [
          "Retiro en el tiempo indicado por el médico",
          "Instrumental adecuado y cuidado de la piel",
          "Verificación del cierre de la herida",
          "Curación posterior de la zona",
        ],
      },
      {
        slug: "sondas-y-drenajes",
        image: "/services/uniforme-6LV3V1gLrP8-unsplash.jpg",
        faqs: [
          { question: "¿Necesito orden médica?", answer: "Sí, este servicio requiere orden médica vigente." },
          { question: "¿Qué sondas manejan?", answer: "Sondas vesicales y nasogástricas, además del cuidado de sistemas de drenaje." },
        ],
        title: "Sondas y drenajes",
        description:
          "Cambio, retiro y mantenimiento de sondas vesicales o nasogástricas y de sistemas de drenaje, para prevenir obstrucciones e infecciones.",
        options: ["Cambio de sonda", "Retiro de sonda vesical", "Cuidado del drenaje"],
        features: [
          "Recambio con técnica estéril y verificación del funcionamiento",
          "Valoración posterior al retiro y signos de alarma",
          "Aseo y verificación de permeabilidad del drenaje",
          "Requiere orden médica vigente",
        ],
      },
      {
        slug: "cuidado-de-ostomia",
        image: "/services/enfermera-l0j0DHVWcIE-unsplash.jpg",
        title: "Cuidado de ostomía",
        description:
          "Aseo y valoración del estoma y de la piel que lo rodea, y cambio de la bolsa con la técnica adecuada para la comodidad del paciente.",
        features: [
          "Aseo y valoración del estoma",
          "Cuidado de la piel periestomal",
          "Recambio y ajuste correcto del dispositivo",
          "Detección temprana de complicaciones",
        ],
      },
      {
        slug: "cuidado-respiratorio",
        image: "/services/estetoscopio-tE7_jvK-_YU-unsplash.jpg",
        title: "Cuidado respiratorio",
        description:
          "Nebulizaciones y oxigenoterapia transitoria según la prescripción, con control de la respuesta respiratoria y recomendaciones de seguridad en casa.",
        options: ["Nebulización", "Oxigenoterapia transitoria"],
        features: [
          "Terapia según la prescripción médica",
          "Control de la saturación de oxígeno",
          "Recomendaciones de seguridad en el hogar",
          "El oxígeno y los dispositivos se cotizan aparte",
        ],
      },
      {
        slug: "controles-de-salud",
        image: "/services/control-LbUOh89q4Es-unsplash.jpg",
        title: "Controles de salud",
        description:
          "Toma y registro de signos vitales, saturación de oxígeno y glucosa en casa, con un reporte claro para tu médico tratante.",
        options: ["Signos vitales", "Oximetría", "Glucometría"],
        features: [
          "Presión arterial, frecuencia cardiaca, temperatura y respiración",
          "Saturación de oxígeno y glucosa capilar",
          "Registro escrito para el médico tratante",
          "Orientación sobre cuándo consultar",
        ],
      },
    ],
  },
  {
    id: "medico-a-domicilio",
    label: "Médico a domicilio",
    tagline: "Consulta en casa o por videollamada, con seguimiento.",
    intro:
      "Un médico general valora al paciente en casa o por videollamada, define un plan de manejo y hace seguimiento a su evolución.",
    image: "/hero/personalized-attention.webp",
    services: [
      {
        slug: "consulta-medica",
        image: "/services/consulta-BUNNEclz-yQ-unsplash.jpg",
        faqs: [
          { question: "¿La consulta puede ser virtual?", answer: "Sí. Puede ser en casa o por videollamada, según lo que necesites." },
          { question: "¿Hay seguimiento después?", answer: "Sí. La consulta incluye un seguimiento virtual posterior." },
        ],
        title: "Consulta médica general",
        description:
          "Un médico general te visita en casa, o te atiende por videollamada, para hacer una valoración completa, resolver dudas y definir un plan de manejo claro. Incluye un seguimiento virtual posterior.",
        options: ["En casa", "Virtual", "Visita de seguimiento"],
        features: [
          "Valoración médica completa sin salir de casa",
          "Revisión de antecedentes y medicamentos actuales",
          "Plan de manejo y recomendaciones por escrito",
          "Incluye un seguimiento virtual posterior",
        ],
      },
      {
        slug: "bomba-de-analgesia",
        path: "/bomba-del-dolor",
        image: "/services/bomba-RfanFy_lHp8-unsplash.jpg",
        title: "Bomba de analgesia",
        heading: "Bomba de analgesia a domicilio",
        // Sin nombres de medicamentos, plazos, precios ni requisitos: política de Google Ads para salud.
        description:
          "Un médico valora, instala, vigila y retira la bomba de analgesia en tu casa. Para dolor posoperatorio y otros casos. Con cita.",
        featuresTitle: "Cómo funciona",
        features: [
          "Nos escribes por WhatsApp",
          "Un médico valora al paciente",
          "Se instala la bomba en casa y se explica su uso",
          "El médico la vigila y la retira cuando termina el tratamiento",
        ],
        whatsappMessage: "Hola, quiero información sobre la bomba de analgesia (bomba del dolor) en casa.",
        faqs: [
          { question: "¿Qué es la bomba de analgesia?", answer: "Es un sistema para ayudar a controlar el dolor en casa, con seguimiento médico. También se le conoce como bomba del dolor." },
          { question: "¿Para quién es?", answer: "Para personas con dolor posoperatorio u otras situaciones de dolor que el médico considere." },
          { question: "¿Dónde la instalan?", answer: `En tu casa, en ${COVERAGE}.` },
          { question: "¿Es un servicio de urgencias?", answer: "No, es con cita. Si es una emergencia, llama a la línea de emergencias o acude a urgencias." },
        ],
      },
      {
        slug: "manejo-del-dolor",
        image: "/services/suero-RXVfrhCswCQ-unsplash.jpg",
        title: "Manejo del dolor en casa",
        description:
          "Control del dolor en el domicilio con analgesia prescrita: una dosis puntual o suero de analgesia, con vigilancia del equipo asistencial.",
        options: ["Analgesia puntual", "Suero de analgesia"],
        features: [
          "Valoración del dolor antes y después",
          "Instalación y control por personal entrenado",
          "Educación al cuidador sobre signos de alarma",
          "Requiere orden médica y valoración previa",
        ],
      },
      {
        slug: "sutura-de-heridas",
        image: "/services/vendaje-mRWfY_CgDBw-unsplash.jpg",
        faqs: [
          { question: "¿Qué heridas se pueden suturar en casa?", answer: "Solo heridas simples. Si el sangrado es abundante o no se detiene, acude a urgencias o llama al 123." },
          { question: "¿También retiran los puntos?", answer: "Sí. Dejamos programado el retiro en el tiempo indicado." },
        ],
        title: "Sutura de heridas simples",
        description:
          "Cierre de heridas simples en el domicilio con técnica estéril, incluyendo limpieza previa e indicaciones de cuidado y control posterior.",
        features: [
          "Limpieza y cierre de la herida con técnica estéril",
          "Indicaciones de cuidado en casa",
          "Programación del retiro de puntos",
        ],
      },
    ],
  },
  {
    id: "cuidado-y-acompanamiento",
    label: "Cuidado y acompañamiento",
    tagline: "Jornadas de 3 a 12 horas, en casa o donde haga falta.",
    intro:
      "Personas seleccionadas y capacitadas para acompañar una recuperación, una discapacidad, la vejez o una salida al médico. Todos los servicios incluyen reportes periódicos a la familia y un canal de comunicación abierto.",
    image: "/hero/centre-for-ageing-better-4x_zAS82rqo-unsplash.jpg",
    services: [
      {
        slug: "cuidadora-por-horas",
        title: "Cuidadora por horas",
        description:
          "Jornadas diurnas de acompañamiento para apoyar en el baño, la comida, la toma de medicamentos o simplemente hacer compañía, mientras la familia trabaja o atiende otras responsabilidades.",
        options: ["3 horas", "6 horas", "8 horas", "12 horas"],
        features: [
          "Baño asistido, cambio de pañal, alimentación y rutinas",
          "Recordatorio de medicamentos",
          "Compañía y estimulación durante la jornada",
          "Supervisión permanente en las jornadas largas",
          "Reporte de la jornada a la familia",
        ],
        image: "/hero/age-cymru-bSXk1lOp8T0-unsplash.jpg",
      },
      {
        slug: "cuidado-del-adulto-mayor",
        title: "Cuidado del adulto mayor",
        description:
          "Acompañamiento en la comodidad de la casa, manteniendo el entorno familiar y las rutinas que le dan seguridad al adulto mayor.",
        features: [
          "Conversación, lectura y actividades recreativas",
          "Estimulación cognitiva con juegos de memoria y ejercicios mentales",
          "Organización y recordatorio de rutinas diarias",
          "Supervisión en horarios de alimentación y hábitos saludables",
        ],
        image: "/services/service1.jpg",
      },
      {
        slug: "acompanamiento-a-citas-y-salidas",
        image: "/services/acompanamiento-2obyM4zYt3Y-unsplash.jpg",
        title: "Acompañamiento a citas y salidas",
        description:
          "Alguien de confianza que va contigo o con tu familiar a citas médicas, procedimientos ambulatorios, diligencias y encuentros.",
        features: [
          "Acompañamiento a citas médicas y procedimientos ambulatorios",
          "Salidas seguras para compras, diligencias, trámites o supermercado",
          "Asistencia a reuniones con amigos o familiares",
          "Un café o un paseo fuera de casa, para evitar el aislamiento",
        ],
      },
      {
        slug: "actividades-y-bienestar",
        image: "/services/actividades-GStFfDrOygo-unsplash.jpg",
        title: "Actividades y bienestar",
        description:
          "Visitas para mantener el cuerpo y la mente en movimiento: talleres, caminatas, música, recuerdos compartidos y videollamadas con la familia.",
        features: [
          "Talleres de arte, música, manualidades, cocina o escritura",
          "Caminatas, baile suave y estiramientos",
          "Juegos de mesa y retos cognitivos",
          "Conversaciones sobre historias y recuerdos, música y risoterapia",
          "Apoyo en videollamadas y uso básico del celular o la tablet",
          "Álbumes y diarios digitales con fotos y mensajes de la familia",
        ],
      },
    ],
  },
  {
    id: "educacion-al-cuidador",
    label: "Educación en salud",
    tagline: "Sesiones prácticas para el paciente y quien lo cuida.",
    intro:
      "Formación práctica para el paciente y para quien lo cuida en casa: medicamentos, dispositivos y cuidados diarios.",
    image: "/hero/age-cymru-krSBI6OVRLM-unsplash.jpg",
    services: [
      {
        slug: "educacion-en-medicamentos",
        title: "Medicamentos sin errores",
        description:
          "Sesión práctica para organizar horarios, entender cada medicamento, incluidos los paliativos, y evitar errores frecuentes en casa.",
        features: [
          "Organización de horarios y dosis",
          "Manejo de varios medicamentos a la vez",
          "Esquemas paliativos y dosis de rescate",
          "Prevención de errores frecuentes",
        ],
      },
      {
        slug: "educacion-en-dispositivos",
        image: "/services/tensiometro-vN5s_G5SPkY-unsplash.jpg",
        title: "Sondas, ostomías e inhaladores",
        description:
          "Entrenamiento paso a paso para que el paciente y su cuidador manejen sondas, ostomías, inhaladores e inhalocámaras con seguridad.",
        features: [
          "Entrenamiento práctico paso a paso",
          "Técnica correcta de inhaladores e inhalocámara",
          "Corrección de errores frecuentes",
          "Identificación de signos de alarma",
        ],
      },
      {
        slug: "educacion-general",
        image: "/services/conversacion-dMhB7w99ju8-unsplash.jpg",
        title: "Cuidados diarios",
        description:
          "Orientación sobre higiene, movilización, alimentación y los signos de alarma que no se deben pasar por alto.",
        features: [
          "Cuidados diarios, higiene y movilización",
          "Recomendaciones de alimentación",
          "Signos de alarma y cuándo pedir ayuda",
          "Apoyo emocional al cuidador",
        ],
      },
    ],
  },
];

/** Aclaraciones generales mostradas en las páginas de servicios. */
export const servicesDisclaimer =
  "Todos los procedimientos requieren valoración de pertinencia y, cuando corresponda, orden médica vigente. Los medicamentos, insumos especiales, oxígeno y dispositivos no incluidos se cotizan según la necesidad de cada paciente. La atención nocturna, dominical o festiva y el desplazamiento según la distancia pueden generar recargo.";

export type FlatService = Service & {
  category: ServiceCategory;
  image: string;
  href: string;
};

/** Lista plana de todos los servicios, con la categoría, la imagen y la URL ya resueltas. */
export const allServices: FlatService[] = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    category,
    image: service.image ?? category.image,
    href: service.path ?? `/servicios/${category.id}/${service.slug}`,
  }))
);

export function serviceWhatsappMessage(service: FlatService) {
  return (
    service.whatsappMessage ??
    `Hola, quiero más información sobre el servicio de ${service.title} (${service.category.label}).`
  );
}
