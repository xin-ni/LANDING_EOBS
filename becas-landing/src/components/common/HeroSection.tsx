import LeadForm from "./LeadForm";

type HeroSectionProps = {
  program: {
    title: string;
    titleHighlight: string;
    description: string;
    startDate: string;
    modality: string;
    image: string;
    benefits: string[];
  };
};

export default function HeroSection({ program }: HeroSectionProps) {
  const titleParts = program.title.split(program.titleHighlight);

  return (
    <>
      <section
        className="landing-hero"
        style={{ backgroundImage: `url(${program.image})` }}
      >
        <div className="landing-hero__dark"></div>

        <div className="landing-hero__container">
          <div className="landing-hero__left">
            <div className="landing-hero__logos">
              <span>European Open Business School</span>
              <span>UTAMED</span>
              <span>UCAV</span>
            </div>

            <h1 className="landing-hero__title">
              {titleParts[0]}
              <span>{program.titleHighlight}</span>
              {titleParts[1]}
            </h1>

            <p className="landing-hero__description">
              {program.description}
            </p>

            <div className="landing-hero__meta">
              <div className="hero-meta-item">
                <span>Inicio de clases</span>
                <strong>{program.startDate}</strong>
              </div>

              <div className="hero-meta-item">
                <span>Modalidad</span>
                <strong>{program.modality}</strong>
              </div>
            </div>

            <div className="landing-hero__benefits">
              {program.benefits.map((benefit) => (
                <div className="hero-benefit" key={benefit}>
                  <span>✓</span>
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <LeadForm  />
        </div>
      </section>

      <section className="stats-bar">
        <div className="stats-bar__inner">
          <div>
            <strong className="stats-bar__number">+15,000</strong>
            <span className="stats-bar__label">Alumnos graduados</span>
          </div>

          <div>
            <strong className="stats-bar__number">12 Años</strong>
            <span className="stats-bar__label">Formando líderes</span>
          </div>

          <div>
            <strong className="stats-bar__number">24/7</strong>
            <span className="stats-bar__label">Acompañamiento</span>
          </div>

          <div>
            <strong className="stats-bar__number">100%</strong>
            <span className="stats-bar__label">Aplicabilidad real</span>
          </div>
        </div>
      </section>
    </>
  );
}