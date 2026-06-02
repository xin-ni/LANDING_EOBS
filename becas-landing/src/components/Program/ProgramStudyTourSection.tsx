export default function StudyTourSection() {
  return (
    <section className="study-tour">
      <div className="study-tour__top">
        <img
          src="/images/study-tour/study-tour-logo.png"
          alt="Study Tour"
          className="study-tour__logo"
        />

        <div className="study-tour__line"></div>
      </div>

      <div className="study-tour__content">
        <div className="study-tour__left">
          <img
            src="/images/study-tour/photo-1.png"
            alt="Study Tour experiencia internacional"
            className="study-tour__photo-main"
          />

          <img
            src="/images/study-tour/photo-2.png"
            alt="Study Tour aprendizaje"
            className="study-tour__photo-small"
          />

          <div className="study-tour__tag">
            EXPLORA, APRENDE
            <br />
            Y CONECTA
          </div>
        </div>

        <div className="study-tour__video">
          <img
            src="/images/study-tour/video-cover.png"
            alt="Video Study Tour"
          />

          <button type="button" className="study-tour__play">
            ▶
          </button>

          <div className="study-tour__video-label">
            <span>📍</span>
            <strong>
              MADRID
              <br />
              HISTÓRICO
            </strong>
          </div>
        </div>
      </div>

      <div className="study-tour__gradient">
        <p>
          Una experiencia internacional que combina aprendizaje empresarial,
          networking y actividades culturales para potenciar la visión global y
          profesional de los participantes.
        </p>
      </div>
    </section>
  );
}