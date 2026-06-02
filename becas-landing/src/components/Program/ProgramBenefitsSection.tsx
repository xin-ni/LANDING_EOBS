type BenefitItem = {
  title: string;
  description: string;
  icon: "prestige" | "coach" | "campus" | "networking" | "teacher" | "specialization" | "international";
};

const benefits: BenefitItem[] = [
  {
    icon: "prestige",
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
    icon: "teacher",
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
      "Inmersión presencial opcional en los hubs de negocios más importantes.",
  },
];

function BenefitIcon({ type }: { type: BenefitItem["icon"] }) {
  if (type === "prestige") {
    return (
      <div className="mba-benefit-fm" aria-hidden="true">
        FM
      </div>
    );
  }

  const iconMap = {
    coach: (
      <>
        <path d="M7 13c3-1 5-3 7-6 1.5 1.5 3 2.5 5 3" />
        <path d="M5 15l5 5c1 1 2.5 1 3.5 0l6.5-6.5c.8-.8.8-2 0-2.8-.8-.8-2-.8-2.8 0L12 16" />
        <path d="M13 5l1-2 1 2 2 .5-1.5 1.5.4 2-1.9-1-1.9 1 .4-2L11 5.5 13 5Z" />
      </>
    ),
    campus: (
      <>
        <rect x="5" y="6" width="14" height="10" rx="1.5" />
        <path d="M8 19h8M12 16v3" />
        <path d="M8 10h8M8 13h5" />
        <path d="M12 3l7 3-7 3-7-3 7-3Z" />
      </>
    ),
    networking: (
      <>
        <circle cx="7" cy="8" r="3" />
        <circle cx="17" cy="8" r="3" />
        <circle cx="12" cy="17" r="3" />
        <path d="M9.5 10.5l2 4M14.5 10.5l-2 4M10 8h4" />
      </>
    ),
    teacher: (
      <>
        <circle cx="12" cy="7" r="3" />
        <path d="M6 21v-4c0-3 2.5-5 6-5s6 2 6 5v4" />
        <path d="M9 21v-5M15 21v-5" />
        <path d="M8 13l4 3 4-3" />
      </>
    ),
    specialization: (
      <>
        <path d="M4 8l8-4 8 4-8 4-8-4Z" />
        <path d="M7 10v5c0 2 2.5 4 5 4s5-2 5-4v-5" />
        <circle cx="7" cy="17" r="3" />
        <path d="M7 15v4M5 17h4" />
      </>
    ),
    international: (
      <>
        <path d="M3 16l18-8-7 12-3-5-5 2-3-1Z" />
        <path d="M11 15l10-7" />
      </>
    ),
  };

  return (
    <span className="mba-benefit-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <g
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {iconMap[type]}
        </g>
      </svg>
    </span>
  );
}

export default function MbaBenefitsSection() {
  return (
    <section className="mba-benefits-section">
      <div className="mba-benefits-container">
        <div className="mba-benefits-heading">
          <span>Excelencia académica</span>
          <h2>¿Por qué elegir nuestro MBA?</h2>
        </div>

        <div className="mba-benefits-grid">
          {benefits.map((benefit, index) => (
            <article
              className={`mba-benefit-card ${
                index === benefits.length - 1 ? "mba-benefit-card-last" : ""
              }`}
              key={benefit.title}
            >
              <BenefitIcon type={benefit.icon} />

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}