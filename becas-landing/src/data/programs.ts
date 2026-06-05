import mbaHero from "../assets/hero-mba.png";
import proyectosHero from "../assets/hero-proyectos.png";
import innovacionHero from "../assets/hero-innovacion.png";
import capitalHero from "../assets/hero-capital.png";

import mbaCard from "../assets/hero-mba.png";
import proyectosCard from "../assets/hero-proyectos.png";
import innovacionCard from "../assets/hero-innovacion.png";
import capitalCard from "../assets/hero-capital.png";

export const programs = [
  {
    slug: "mba",
    name: "MBA",
    title: "Máster en Alta Dirección Empresarial (MBA)",
    titleHighlight: "Alta Dirección",
    description:
      "Eleva tu visión estratégica con un programa de validez internacional. Diseñado para los líderes que definirán el futuro corporativo.",
    startDate: "Junio / Julio / Agosto 2026",
    modality: "100% Online",
    image: mbaHero,
    benefits: [
      "Profesores expertos en su sector empresarial",
      "Campus virtual moderno",
      "Coach personalizado",
    ],
    cardImage:  '../public/images/homePage/MASTER_MBA.jpg',
    cardTitle: "Alta Dirección Empresarial (MBA)",
    cardDescription:
      "Formación integral para liderar organizaciones en entornos competitivos y globales.",
    cardPoints: [
      "Gestión estratégica empresarial",
      "Casos reales de negocio",
      "Alta dirección y liderazgo",
    ],
    curriculumTitle: "Malla curricular completa",
    curriculumDescription:
      "El programa está diseñado para fortalecer tus competencias en planificación, liderazgo, control, gestión de riesgos y toma de decisiones en proyectos de alto impacto.",
    curriculumModules: [
      "Trabajo en Equipo, Liderazgo y Negociación",
      "Dirección General",
      "Dirección de Marketing",
      "Dirección Comercial",
      "Dirección Financiera",
      "Dirección de Operaciones",
      "Dirección de Recursos Humanos",
      "Trabajo Fin de Máster (TFM)",
    ],
    curriculumImage: mbaHero,
    curriculumButtonText: "Descargar plan de estudios",

    //MBA PARTE DE BENEFICIOS

    conceptTitle: "Explora el concepto moderno de la Gestión Empresarial",
    conceptHighlight: "Gestión Empresarial",
    conceptDescription:
      "Desarrolla una visión estratégica para liderar equipos, gestionar cambios, tomar decisiones de alto impacto y transformar organizaciones en entornos competitivos.",
    conceptPoints: [
      "Liderazgo ejecutivo y toma de decisiones.",
      "Gestión empresarial aplicada a casos reales.",
      "Networking con profesionales de Latinoamérica.",
    ],
    conceptQuote: "Para quienes se atreven a marcar la diferencia",
    conceptImage: mbaHero,

    whyProgramKicker: "Excelencia académica",
    whyProgramTitle: "¿Por qué elegir nuestro MBA?",
    whyProgramItems: [
      {
        icon: "award",
        title: "Prestigio reconocido",
        description:
          "Posicionados como el 2° mejor MBA Online por la Financial Magazine",
      },
      {
        icon: "coach",
        title: "Coach educativo personalizado",
        description:
          "Recibe acompañamiento durante tu proceso formativo para organizar tu avance, resolver dudas académicas y mantener un seguimiento constante de tu progreso.",
      },
      {
        icon: "campus",
        title: "Campus virtual 24/7",
        description:
          "Accede a tus clases, materiales y recursos desde cualquier lugar y en el horario que mejor se adapte a tu ritmo profesional.",
      },
      {
        icon: "networking",
        title: "Networking internacional",
        description:
          "Conecta con profesionales de distintos países, comparte experiencias de diferentes sectores y amplía tu red de contactos a nivel global.",
      },
      {
        icon: "professors",
        title: "Profesores expertos",
        description:
          "Fórmate con docentes y profesionales con experiencia en dirección, gestión empresarial y liderazgo organizacional.",
      },
      {
        icon: "specialization",
        title: "Especialización complementaria",
        description:
          "Potencia tu perfil directivo con una especialización adicional de 2 meses en el área de tu interés, fortaleciendo tus competencias profesionales.",
      },
      {
        icon: "international",
        title: "Semana internacional",
        description:
          "Inmersión presencial opcional en los hubs de negocios mas importantes.",
      },
    ],

    targetTitle: "Este MBA es para ti si buscas:",
    targetHighlight: "MBA",
    targetImage: mbaHero,
    targetItems: [
      {
        position: "left-top",
        title: "Liderar",
        description: "equipos y áreas de negocio.",
        icon: "leadership",
      },
      {
        position: "left-bottom",
        title: "Emprender",
        description: "o transformar tu empresa.",
        icon: "startup",
      },
      {
        position: "right-top",
        title: "Ascender",
        description: "a posiciones directivas.",
        icon: "promotion",
      },
      {
        position: "right-middle",
        title: "Fortalecer",
        description: "tu visión estratégica.",
        icon: "strategy",
      },
      {
        position: "right-bottom",
        title: "Estudiar online",
        description: "sin detener tu carrera profesional.",
        icon: "online",
      },
    ],
    testimonialsTitle:
  "Historias de profesionales que eligieron",

testimonialsHighlight:
  "el MBA de European Open",

testimonialsBottomText:
  "Empieza tu historia profesional con European Open",

testimonials: [
  {
    image: "/images/testimonials/person1.jpg",
    country: "/images/flags/colombia.png",
    name: "Luis Hernando Beltrán",
    text: "Ha sido una experiencia formativa muy importante, con una tecnología y un buen grupo de docentes que nos han apoyado en conocer nuevos temas.",
    url: "#",
  },
  {
    image: "/images/testimonials/person2.jpg",
    country: "/images/flags/peru.png",
    name: "Alessandra Acosta",
    text: "La metodología online ha sido de lo mejor: flexible, práctica y pensada para profesionales que trabajan.",
    url: "#",
  },
  {
    image: "/images/testimonials/person3.jpg",
    country: "/images/flags/colombia.png",
    name: "Yesmy Polo Florez",
    text: "Me llevo conocimientos empresariales, nuevas culturas y lazos de amistad con compañeros de diferentes países.",
    url: "#",
  },
],
  },
  {
    slug: "direccion-gestion-proyectos",
    name: "Gestión de Proyectos",
    title: "Máster en Dirección y Gestión de Proyectos",
    titleHighlight: "Dirección y Gestión",
    description:
      "Desarrolla competencias estratégicas para planificar, dirigir y controlar proyectos de alto impacto bajo estándares internacionales.",
    startDate: "Agosto / Noviembre 2026",
    modality: "100% Online",
    image: proyectosHero,
    benefits: [
      "Profesores expertos en su sector empresarial",
      "Campus virtual moderno",
      "Coach personalizado",
    ],
    cardImage: '../public/images/homePage/MASTER_MDGP.jpg',
    cardTitle: "Dirección y Gestión de Proyectos",
    cardDescription:
      "Lidera proyectos con enfoque estratégico, técnico y humano.",
    cardPoints: [
      "Planificación y control",
      "Liderazgo de equipos",
      "Herramientas de gestión",
    ],
    curriculumTitle: "Malla curricular completa",
    curriculumDescription:
      "El programa está diseñado para fortalecer tus competencias en planificación, liderazgo, control, gestión de riesgos y toma de decisiones en proyectos de alto impacto.",
    curriculumModules: [
      "Trabajo en Equipo, Liderazgo y Negociación",
      "Dirección General",
      "Dirección de Marketing",
      "Dirección Comercial",
      "Dirección Financiera",
      "Dirección de Operaciones",
      "Dirección de Recursos Humanos",
      "Trabajo Fin de Máster (TFM)",
    ],
    curriculumImage: proyectosHero,
    curriculumButtonText: "Descargar plan de estudios",

    //MBA PARTE DE BENEFICIOS

    conceptTitle: "Explora el concepto moderno de la Gestión Empresarial",
    conceptHighlight: "Gestión Empresarial",
    conceptDescription:
      "Desarrolla una visión estratégica para liderar equipos, gestionar cambios, tomar decisiones de alto impacto y transformar organizaciones en entornos competitivos.",
    conceptPoints: [
      "Liderazgo ejecutivo y toma de decisiones.",
      "Gestión empresarial aplicada a casos reales.",
      "Networking con profesionales de Latinoamérica.",
    ],
    conceptQuote: "Para quienes se atreven a marcar la diferencia",
    conceptImage: mbaHero,


    whyProgramKicker: "Excelencia académica",
    whyProgramTitle: "¿Por qué elegir nuestro MBA?",
    whyProgramItems: [
      {
        icon: "award",
        title: "Prestigio reconocido",
        description:
          "Posicionados como el 2° mejor MBA Online por la Financial Magazine",
      },
      {
        icon: "coach",
        title: "Coach educativo personalizado",
        description:
          "Recibe acompañamiento durante tu proceso formativo para organizar tu avance, resolver dudas académicas y mantener un seguimiento constante de tu progreso.",
      },
      {
        icon: "campus",
        title: "Campus virtual 24/7",
        description:
          "Accede a tus clases, materiales y recursos desde cualquier lugar y en el horario que mejor se adapte a tu ritmo profesional.",
      },
      {
        icon: "networking",
        title: "Networking internacional",
        description:
          "Conecta con profesionales de distintos países, comparte experiencias de diferentes sectores y amplía tu red de contactos a nivel global.",
      },
      {
        icon: "professors",
        title: "Profesores expertos",
        description:
          "Fórmate con docentes y profesionales con experiencia en dirección, gestión empresarial y liderazgo organizacional.",
      },
      {
        icon: "specialization",
        title: "Especialización complementaria",
        description:
          "Potencia tu perfil directivo con una especialización adicional de 2 meses en el área de tu interés, fortaleciendo tus competencias profesionales.",
      },
      {
        icon: "international",
        title: "Semana internacional",
        description:
          "Inmersión presencial opcional en los hubs de negocios mas importantes.",
      },

    ],


    targetTitle: "Este MBA es para ti si buscas:",
    targetHighlight: "MBA",
    targetImage: mbaHero,
    targetItems: [
      {
        position: "left-top",
        title: "Liderar",
        description: "equipos y áreas de negocio.",
        icon: "leadership",
      },
      {
        position: "left-bottom",
        title: "Emprender",
        description: "o transformar tu empresa.",
        icon: "startup",
      },
      {
        position: "right-top",
        title: "Ascender",
        description: "a posiciones directivas.",
        icon: "promotion",
      },
      {
        position: "right-middle",
        title: "Fortalecer",
        description: "tu visión estratégica.",
        icon: "strategy",
      },
      {
        position: "right-bottom",
        title: "Estudiar online",
        description: "sin detener tu carrera profesional.",
        icon: "online",
      },
    ],
    testimonialsTitle:
  "Historias de profesionales que eligieron",

testimonialsHighlight:
  "el MBA de European Open",

testimonialsBottomText:
  "Empieza tu historia profesional con European Open",

testimonials: [
  {
    image: "/images/testimonials/person1.jpg",
    country: "/images/flags/colombia.png",
    name: "Luis Hernando Beltrán",
    text: "Ha sido una experiencia formativa muy importante, con una tecnología y un buen grupo de docentes que nos han apoyado en conocer nuevos temas.",
    url: "#",
  },
  {
    image: "/images/testimonials/person2.jpg",
    country: "/images/flags/peru.png",
    name: "Alessandra Acosta",
    text: "La metodología online ha sido de lo mejor: flexible, práctica y pensada para profesionales que trabajan.",
    url: "#",
  },
  {
    image: "/images/testimonials/person3.jpg",
    country: "/images/flags/colombia.png",
    name: "Yesmy Polo Florez",
    text: "Me llevo conocimientos empresariales, nuevas culturas y lazos de amistad con compañeros de diferentes países.",
    url: "#",
  },
],
  },
  {
    slug: "innovacion-digital",
    name: "Innovación Digital",
    title: "Máster en Innovación Digital y Excelencia Empresarial",
    titleHighlight: "Innovación Digital",
    description:
      "Desarrolla competencias para liderar procesos de transformación digital, impulsar proyectos innovadores y generar ventajas competitivas sostenibles.",
    startDate: "Agosto / Noviembre 2026",
    modality: "100% Online",
    image: innovacionHero,
    benefits: [
      "Profesores expertos en su sector empresarial",
      "Campus virtual moderno",
      "Coach personalizado",
    ],
    cardImage:  '../public/images/homePage/MASTER_INNNOVACION-DIGITAL.jpg',
    cardTitle: "Innovación Digital y Excelencia Empresarial",
    cardDescription:
      "Lidera la transformación digital y la innovación empresarial.",
    cardPoints: [
      "IA, Big Data y Blockchain",
      "Gestión del cambio digital",
      "Ciberseguridad",
    ],
    curriculumTitle: "Malla curricular completa",
    curriculumDescription:
      "El programa está diseñado para fortalecer tus competencias en planificación, liderazgo, control, gestión de riesgos y toma de decisiones en proyectos de alto impacto.",
    curriculumModules: [
      "Trabajo en Equipo, Liderazgo y Negociación",
      "Dirección General",
      "Dirección de Marketing",
      "Dirección Comercial",
      "Dirección Financiera",
      "Dirección de Operaciones",
      "Dirección de Recursos Humanos",
      "Trabajo Fin de Máster (TFM)",
    ],
    curriculumImage: innovacionHero,
    curriculumButtonText: "Descargar plan de estudios",

    //MBA PARTE DE BENEFICIOS

    conceptTitle: "Explora el concepto moderno de la Gestión Empresarial",
    conceptHighlight: "Gestión Empresarial",
    conceptDescription:
      "Desarrolla una visión estratégica para liderar equipos, gestionar cambios, tomar decisiones de alto impacto y transformar organizaciones en entornos competitivos.",
    conceptPoints: [
      "Liderazgo ejecutivo y toma de decisiones.",
      "Gestión empresarial aplicada a casos reales.",
      "Networking con profesionales de Latinoamérica.",
    ],
    conceptQuote: "Para quienes se atreven a marcar la diferencia",
    conceptImage: mbaHero,



    whyProgramKicker: "Excelencia académica",
    whyProgramTitle: "¿Por qué elegir nuestro MBA?",
    whyProgramItems: [
      {
        icon: "award",
        title: "Prestigio reconocido",
        description:
          "Posicionados como el 2° mejor MBA Online por la Financial Magazine",
      },
      {
        icon: "coach",
        title: "Coach educativo personalizado",
        description:
          "Recibe acompañamiento durante tu proceso formativo para organizar tu avance, resolver dudas académicas y mantener un seguimiento constante de tu progreso.",
      },
      {
        icon: "campus",
        title: "Campus virtual 24/7",
        description:
          "Accede a tus clases, materiales y recursos desde cualquier lugar y en el horario que mejor se adapte a tu ritmo profesional.",
      },
      {
        icon: "networking",
        title: "Networking internacional",
        description:
          "Conecta con profesionales de distintos países, comparte experiencias de diferentes sectores y amplía tu red de contactos a nivel global.",
      },
      {
        icon: "professors",
        title: "Profesores expertos",
        description:
          "Fórmate con docentes y profesionales con experiencia en dirección, gestión empresarial y liderazgo organizacional.",
      },
      {
        icon: "specialization",
        title: "Especialización complementaria",
        description:
          "Potencia tu perfil directivo con una especialización adicional de 2 meses en el área de tu interés, fortaleciendo tus competencias profesionales.",
      },
      {
        icon: "international",
        title: "Semana internacional",
        description:
          "Inmersión presencial opcional en los hubs de negocios mas importantes.",
      },
    ],


    targetTitle: "Este MBA es para ti si buscas:",
    targetHighlight: "MBA",
    targetImage: mbaHero,
    targetItems: [
      {
        position: "left-top",
        title: "Liderar",
        description: "equipos y áreas de negocio.",
        icon: "leadership",
      },
      {
        position: "left-bottom",
        title: "Emprender",
        description: "o transformar tu empresa.",
        icon: "startup",
      },
      {
        position: "right-top",
        title: "Ascender",
        description: "a posiciones directivas.",
        icon: "promotion",
      },
      {
        position: "right-middle",
        title: "Fortalecer",
        description: "tu visión estratégica.",
        icon: "strategy",
      },
      {
        position: "right-bottom",
        title: "Estudiar online",
        description: "sin detener tu carrera profesional.",
        icon: "online",
      },
    ],
    testimonialsTitle:
  "Historias de profesionales que eligieron",

testimonialsHighlight:
  "el MBA de European Open",

testimonialsBottomText:
  "Empieza tu historia profesional con European Open",

testimonials: [
  {
    image: "/images/testimonials/person1.jpg",
    country: "/images/flags/colombia.png",
    name: "Luis Hernando Beltrán",
    text: "Ha sido una experiencia formativa muy importante, con una tecnología y un buen grupo de docentes que nos han apoyado en conocer nuevos temas.",
    url: "#",
  },
  {
    image: "/images/testimonials/person2.jpg",
    country: "/images/flags/peru.png",
    name: "Alessandra Acosta",
    text: "La metodología online ha sido de lo mejor: flexible, práctica y pensada para profesionales que trabajan.",
    url: "#",
  },
  {
    image: "/images/testimonials/person3.jpg",
    country: "/images/flags/colombia.png",
    name: "Yesmy Polo Florez",
    text: "Me llevo conocimientos empresariales, nuevas culturas y lazos de amistad con compañeros de diferentes países.",
    url: "#",
  },
],
  },
  {
    slug: "capital-humano",
    name: "Capital Humano",
    title: "Máster en Capital Humano y Desarrollo de Personas",
    titleHighlight: "Capital Humano",
    description:
      "Prepárate para liderar la transformación organizacional, maximizar el talento y alinear la gestión de personas con los objetivos del negocio.",
    startDate: "Agosto / Noviembre 2026",
    modality: "100% Online",
    image: capitalHero,
    benefits: [
      "Profesores expertos en su sector empresarial",
      "Campus virtual moderno",
      "Coach personalizado",
    ],
    cardImage: '../public/images/homePage/MASTER_CAPITAL-HUMANO.jpg',
    cardTitle: "Capital Humano y Desarrollo de Empresas",
    cardDescription:
      "Gestiona el talento humano y lidera la transformación organizacional.",
    cardPoints: [
      "Estrategia de talento",
      "Liderazgo y coaching",
      "People analytics",
    ],
    curriculumTitle: "Malla curricular completa",
    curriculumDescription:
      "El programa está diseñado para fortalecer tus competencias en planificación, liderazgo, control, gestión de riesgos y toma de decisiones en proyectos de alto impacto.",
    curriculumModules: [
      "Trabajo en Equipo, Liderazgo y Negociación",
      "Dirección General",
      "Dirección de Marketing",
      "Dirección Comercial",
      "Dirección Financiera",
      "Dirección de Operaciones",
      "Dirección de Recursos Humanos",
      "Trabajo Fin de Máster (TFM)",
    ],
    curriculumImage: capitalHero,
    curriculumButtonText: "Descargar plan de estudios",

    //MBA PARTE DE BENEFICIOS

    conceptTitle: "Explora el concepto moderno de la Gestión Empresarial",
    conceptHighlight: "Gestión Empresarial",
    conceptDescription:
      "Desarrolla una visión estratégica para liderar equipos, gestionar cambios, tomar decisiones de alto impacto y transformar organizaciones en entornos competitivos.",
    conceptPoints: [
      "Liderazgo ejecutivo y toma de decisiones.",
      "Gestión empresarial aplicada a casos reales.",
      "Networking con profesionales de Latinoamérica.",
    ],
    conceptQuote: "Para quienes se atreven a marcar la diferencia",
    conceptImage: mbaHero,


    whyProgramKicker: "Excelencia académica",
    whyProgramTitle: "¿Por qué elegir nuestro MBA?",
    whyProgramItems: [
      {
        icon: "award",
        title: "Prestigio reconocido",
        description:
          "Posicionados como el 2° mejor MBA Online por la Financial Magazine",
      },
      {
        icon: "coach",
        title: "Coach educativo personalizado",
        description:
          "Recibe acompañamiento durante tu proceso formativo para organizar tu avance, resolver dudas académicas y mantener un seguimiento constante de tu progreso.",
      },
      {
        icon: "campus",
        title: "Campus virtual 24/7",
        description:
          "Accede a tus clases, materiales y recursos desde cualquier lugar y en el horario que mejor se adapte a tu ritmo profesional.",
      },
      {
        icon: "networking",
        title: "Networking internacional",
        description:
          "Conecta con profesionales de distintos países, comparte experiencias de diferentes sectores y amplía tu red de contactos a nivel global.",
      },
      {
        icon: "professors",
        title: "Profesores expertos",
        description:
          "Fórmate con docentes y profesionales con experiencia en dirección, gestión empresarial y liderazgo organizacional.",
      },
      {
        icon: "specialization",
        title: "Especialización complementaria",
        description:
          "Potencia tu perfil directivo con una especialización adicional de 2 meses en el área de tu interés, fortaleciendo tus competencias profesionales.",
      },
      {
        icon: "international",
        title: "Semana internacional",
        description:
          "Inmersión presencial opcional en los hubs de negocios mas importantes.",
      },
    ],


    targetTitle: "Este MBA es para ti si buscas:",
    targetHighlight: "MBA",
    targetImage: mbaHero,
    targetItems: [
      {
        position: "left-top",
        title: "Liderar",
        description: "equipos y áreas de negocio.",
        icon: "leadership",
      },
      {
        position: "left-bottom",
        title: "Emprender",
        description: "o transformar tu empresa.",
        icon: "startup",
      },
      {
        position: "right-top",
        title: "Ascender",
        description: "a posiciones directivas.",
        icon: "promotion",
      },
      {
        position: "right-middle",
        title: "Fortalecer",
        description: "tu visión estratégica.",
        icon: "strategy",
      },
      {
        position: "right-bottom",
        title: "Estudiar online",
        description: "sin detener tu carrera profesional.",
        icon: "online",
      },
    ],

    testimonialsTitle:
  "Historias de profesionales que eligieron",

testimonialsHighlight:
  "el MBA de European Open",

testimonialsBottomText:
  "Empieza tu historia profesional con European Open",

testimonials: [
  {
    image: "/images/testimonials/person1.jpg",
    country: "/images/flags/colombia.png",
    name: "Luis Hernando Beltrán",
    text: "Ha sido una experiencia formativa muy importante, con una tecnología y un buen grupo de docentes que nos han apoyado en conocer nuevos temas.",
    url: "#",
  },
  {
    image: "/images/testimonials/person2.jpg",
    country: "/images/flags/peru.png",
    name: "Alessandra Acosta",
    text: "La metodología online ha sido de lo mejor: flexible, práctica y pensada para profesionales que trabajan.",
    url: "#",
  },
  {
    image: "/images/testimonials/person3.jpg",
    country: "/images/flags/colombia.png",
    name: "Yesmy Polo Florez",
    text: "Me llevo conocimientos empresariales, nuevas culturas y lazos de amistad con compañeros de diferentes países.",
    url: "#",
  },
],
  },

];