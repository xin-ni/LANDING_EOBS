import { useEffect, useRef, useState } from "react";
import TopFinancingBar from "../components/landing/TopFinancingBar";
import { programs } from "../data/programs";
import Footer from "../components/layout/Footer";

function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 1800,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;

        started.current = true;

        let startTime: number | null = null;

        const animate = (time: number) => {
          if (!startTime) startTime = time;

          const progress = Math.min((time - startTime) / duration, 1);
          const current = Math.floor(progress * end);

          setCount(current);

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(end);
          }
        };

        requestAnimationFrame(animate);
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString("es-PE")}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <TopFinancingBar />

      <main>
        <section className="home-main">
          <div className="home-main-overlay"></div>

          <div className="home-header">
            <div className="home-brand">
              <img
                src="/images/homePage/EOBS_LOGO-BLANCO.png"
                alt="European Open Business School"
                className="home-brand-logo"
              />
            </div>

            <div className="home-contact">
              <span>☎ +51 979 489 812</span>
              <span>✉ becaslatinoamerica@europeanopen.es</span>
            </div>

            <div className="home-actions">
              <a href="#programas" className="home-action-yellow">
                Solicito apoyo económico
              </a>

            </div>
          </div>

          <div className="home-main-container">
            <div className="home-hero-grid">
              <div className="home-main-content">
                <span className="home-welcome">Bienvenidos a</span>

                <h1>
                  European Open
                  <span>Business School</span>
                </h1>

                <p className="home-subtitle">Sede LATINOAMERICA</p>

                <a href="#programas" className="home-button">
                  Ver Maestrías <strong>➜</strong>
                </a>

                <div className="home-rankings">
                  <div className="home-ranking">
                    <strong>
                      TOP
                      <br />
                      02
                    </strong>
                    <span>
                      Mejor escuela de negocios Digitales Latinoamericana
                    </span>
                  </div>

                  <div className="home-ranking">
                    <strong>
                      TOP
                      <br />
                      06
                    </strong>
                    <span>Mejor escuela de negocios en España</span>
                  </div>
                </div>
              </div>

              <div className="home-feature">
                <img
                  src="/images/homePage/neuroventas-banner.png"
                  alt="Curso Formación profesional de Neuroventas"
                  className="home-feature-img"
                />

                <a href="#programas" className="home-feature-button">
                  VER CURSO <strong>➜</strong>
                </a>
              </div>
            </div>

            <div className="home-bottom-stats">
              <div>
                <strong>♟</strong>
                <CountUp end={15} prefix="+" suffix="mil Alumnos" />
              </div>

              <div>
                <strong>⚑</strong>
                <CountUp end={30} prefix="+" suffix=" Países" />
              </div>

              <div>
                <strong>▣</strong>
                <CountUp end={95} suffix="% de empleabilidad" />
              </div>
            </div>
          </div>
        </section>

        <section id="programas" className="masters-section">
          <div className="masters-container">
            <div className="masters-title">
              <h2>
                LAS MAESTRÍAS DE ALTA GERENCIA
                <br />
                CON <span>MAYOR DEMANDA</span> EN 2026
              </h2>
              <p>(100% ONLINE)</p>
            </div>

            <div className="masters-grid">
              {programs.map((program) => (
                <article className="master-card" key={program.slug}>
                  <img src={program.cardImage} alt={program.title} />

                  <div className="master-info">
                    <span>Máster</span>
                    <h3>{program.cardTitle}</h3>
                    <p>{program.cardDescription}</p>

                    <ul>
                      {program.cardPoints.map((point) => (
                        <li key={point}>- {point}</li>
                      ))}
                    </ul>

                    <a href={`/${program.slug}`}>Ver información:</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section">
          <div className="why-overlay"></div>

          <div className="why-container">
            <div className="why-title">
              <span>EXCELENCIA ACADÉMICA</span>
              <h2>
                ¿Por qué elegir European Open
                <br />
                Business School?
              </h2>
            </div>

            <div className="why-grid">
              <div className="why-card">
                <div className="why-icon">▣</div>
                <p>Módulos con aplicabilidad del mundo empresarial actual</p>
              </div>

              <div className="why-card">
                <div className="why-icon">▤</div>
                <p>
                  Metodología Flex Learning con enfoque práctico, casos reales y
                  evaluación orientada a resultados.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">♡</div>
                <p>Coach personalizado con seguimiento académico 24/7</p>
              </div>

              <div className="why-card">
                <div className="why-icon">◎</div>
                <p>
                  Vive una experiencia internacional y conecta con profesionales
                  de diferentes países
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">✚</div>
                <p>
                  Títulos europeos con validez internacional y certificación
                  universitaria.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">♚</div>
                <p>Claustro académico, líderes en su área de especialización</p>
              </div>

              <div className="why-card">
                <div className="why-icon">▰</div>
                <p>
                  Especializaciones complementarias para mejorar tu perfil
                  profesional
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">✈</div>
                <p>
                  <strong>SEMANA INTERNACIONAL</strong>
                  <br />
                  Inmersión presencial opcional en los hubs de negocios más
                  importantes.
                </p>
              </div>

              <div className="why-cta">
                <a href="#programas">QUIERO INFORMACIÓN ➜</a>
              </div>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="institution-container">
            <div className="institution-left">
              <h2>
                <span>EUROPEAN OPEN</span>
                como institución
              </h2>

              <div className="institution-image institution-image-left">
                <img
                  src="/images/homePage/SCHOOL_1.jpg"
                  alt="European Open institución"
                />
              </div>
            </div>

            <div className="institution-right">
              <div className="institution-image institution-image-wide">
                <img
                  src="/images/homePage/SCHOOL_2.jpg"
                  alt="European Open alumnos"
                />
              </div>

              <div className="institution-text">
                <p>
                  European Open Business School es una escuela de Negocios
                  especializada en programas de posgrados internacionales y
                  reconocida por los principales Rankings y medios
                  internacionales.
                </p>

                <p>
                  Surgimos para liderar un modelo de formación que aúna las
                  ventajas que nos brindan internet y las nuevas tecnologías,
                  desarrollando programas de la máxima calidad en el ámbito
                  empresarial. Ofrecemos al alumno la posibilidad de cursarlos
                  desde cualquier lugar del mundo y con el horario que mejor se
                  adapte a sus necesidades.
                </p>

                <a href="#programas" className="institution-button">
                  Quiero información <strong>➜</strong>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="degrees-section">
          <div className="degrees-container">
            <div className="degrees-header">
              <div className="degrees-icon">🏅</div>
              <div className="degrees-line"></div>

              <h2>
                Obtén una doble titulación europea con
                <br />
                importantes universidades de España
              </h2>
            </div>

            <div className="degrees-card">
              <div className="degrees-logo">
                <img src="/images/homePage/Logo_UTAMED_horizontal.png" alt="UTAMED" />
              </div>

              <div className="degrees-text">
                <p>
                  La Universidad Tecnológica Atlántico Mediterráneo (UTAMED) es
                  una universidad de carácter innovador, comprometida con una
                  educación accesible, flexible y de alta calidad, adaptada a las
                  exigencias del mundo digital y empresarial actual.
                </p>

                <p>
                  UTAMED ofrece una enseñanza 100% online, basada en una
                  metodología práctica, dinámica y personalizada. Su modelo
                  permite al estudiante aprender a su propio ritmo, desde
                  cualquier lugar y con el acompañamiento constante de un equipo
                  docente experto en formación digital.
                </p>
              </div>
            </div>

            <div className="degrees-card">
              <div className="degrees-logo">
                <img src="/images/homePage/UCAV_logo_horizontal.png" alt="UCAV" />
              </div>

              <div className="degrees-text">
                <p>
                  La Universidad Católica de Ávila (UCAV), es una institución
                  académica privada ubicada en Ávila, España, reconocida por su
                  excelencia académica y compromiso con la formación integral de
                  sus estudiantes.
                </p>

                <p>
                  En 2021 la UCAV se consolidó como un referente en Programas de
                  Másteres y grados adaptados a las necesidades del mercado
                  laboral internacional. Asimismo, ganadora del Premio Blackboard
                  Catalyst en la categoría por liderar el cambio.
                </p>

                <p>
                  Asimismo, fue elegida ese mismo año por la Revista Forbes Top
                  20 como una de las mejores universidades de España para
                  estudios de Postgrado.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}