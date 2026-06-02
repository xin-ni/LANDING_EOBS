import { Award } from "lucide-react";

export default function DoubleDegreeSection() {
  return (
    <section className="double-degree">
      <div className="double-degree__container">
        <div className="double-degree__header">
          <h2>Doble Titulación Europea</h2>
          <p>
            Elige la alternativa de titulación que mejor se adapte a tus
            objetivos profesionales:
          </p>
        </div>

        <div className="double-degree__grid">
          <article className="double-degree__card">
            <Award className="double-degree__icon" strokeWidth={2} />
            <img
              src="/images/home/european-open-logo.png"
              alt="European Open Business School"
            />
            <p>
              Recibe el Título de Alta Dirección Empresarial, emitido por
              European Open Business School.
            </p>
          </article>

          <article className="double-degree__card">
            <Award className="double-degree__icon" strokeWidth={2} />
            <img src="/images/home/ucav-logo.png" alt="UCAV" />
            <p>
              Obtén el título de European Open Business School y una titulación
              universitaria complementaria emitida por UCAV.
            </p>
          </article>

          <article className="double-degree__card">
            <Award className="double-degree__icon" strokeWidth={2} />
            <img src="/images/home/utamed-logo.png" alt="UTAMED" />
            <p>
              Accede al título de European Open Business School con acreditación
              universitaria de UTAMED.
            </p>
          </article>
        </div>

        <p className="double-degree__note">
          Un asesor académico puede orientarte sobre la opción de titulación
          más adecuada según tus objetivos profesionales.
        </p>
      </div>
    </section>
  );
}