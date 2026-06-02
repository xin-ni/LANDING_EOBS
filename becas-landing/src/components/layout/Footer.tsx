export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-container">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <h2>
              Nuestras Maestrías
              <br />
              europeas
              <span>excelencia sin fronteras</span>
            </h2>

            <div className="site-footer-contact">
              <h3>Contáctanos</h3>

              <a href="mailto:becaslatinoamerica@europeanopen.es">
                becaslatinoamerica@europeanopen.es
              </a>

              <a href="tel:+51979489812">+51 979 489 812</a>
            </div>
          </div>

          <div className="site-footer-info">
            <p>Sede Latinoamerica</p>
            <h3>Dirección</h3>

            <address>
              C. Manuel Gonzales Olaechea 333,
              <br />
              San Isidro 15047, Perú
            </address>

            <div className="site-footer-socials">
              <a href="#" aria-label="Facebook">
                f
              </a>

              <a href="#" aria-label="Instagram">
                <InstagramIcon />
              </a>

              <a href="#" aria-label="LinkedIn">
                in
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer-line"></div>

        <div className="site-footer-bottom">
          <p>Copyright © 2026</p>
          <strong>Todos los derechos reservados</strong>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="17" cy="7" r="1.2" fill="currentColor" />
    </svg>
  );
}