import { Star } from "lucide-react";

type Testimonial = {
  image: string;
  country: string;
  name: string;
  text: string;
  url: string;
};

type Props = {
  program: {
    testimonialsTitle: string;
    testimonialsHighlight: string;
    testimonialsBottomText: string;
    testimonials: Testimonial[];
  };
};

export default function ProgramTestimonialsSection({
  program,
}: Props) {
  return (
    <section className="program-testimonials">
      <div className="program-testimonials__container">

        <div className="program-testimonials__header">
          <h2>
            {program.testimonialsTitle}
            <span>{program.testimonialsHighlight}</span>
          </h2>
        </div>

        <div className="program-testimonials__grid">
          {program.testimonials.map((item) => (
            <article
              className="program-testimonials__card"
              key={item.name}
            >
              <div className="program-testimonials__photo">
                <img src={item.image} alt={item.name} />

                <img
                  src={item.country}
                  alt=""
                  className="program-testimonials__flag"
                />
              </div>

              <h3>{item.name}</h3>

              <p>"{item.text}"</p>

              <a
                href={item.url}
                className="program-testimonials__button"
              >
                <Star fill="currentColor" />
                Ver testimonio completo
              </a>
            </article>
          ))}
        </div>

        <div className="program-testimonials__footer">
          <p>{program.testimonialsBottomText}</p>

          <a href="#formulario">
            Quiero un financiamiento →
          </a>
        </div>
      </div>
    </section>
  );
}