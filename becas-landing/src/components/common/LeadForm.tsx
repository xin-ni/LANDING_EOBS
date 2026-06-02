export default function LeadForm() {
  return (
    <div className="landing-hero__form-card">
      <h2>
        Solicita información y accede a un
        <strong>Financiamiento exclusivo</strong>
      </h2>

      <p>
        Recibe información personalizada sobre el MBA, beca disponible, plan de
        estudios y próxima convocatoria.
      </p>

      <form className="landing-hero__form">
        <label>
          Nombre completo
          <input type="text" placeholder="Tu nombre" />
        </label>

        <label>
          Correo electrónico
          <input type="email" placeholder="email@empresa.com" />
        </label>

        <label>
          Teléfono
          <input type="tel" placeholder="+51 000 000 000" />
        </label>

        <label>
          Cargo laboral
          <input type="text" placeholder="Empleo actual" />
        </label>

        <button type="submit">
          Quiero un financiamiento <span>➜</span>
        </button>

        <small>
          Tus datos están protegidos según nuestra política de privacidad.
        </small>
      </form>
    </div>
  );
}