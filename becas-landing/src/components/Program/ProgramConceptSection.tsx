type ProgramConceptSectionProps = {
  program: {
    conceptTitle: string;
    conceptHighlight: string;
    conceptDescription: string;
    conceptPoints: string[];
    conceptQuote: string;
    conceptImage: string;
  };
};

export default function ProgramConceptSection({
  program,
}: ProgramConceptSectionProps) {
  const titleParts = program.conceptTitle.split(program.conceptHighlight);

  return (
    <section className="program-concept">
      <div className="program-concept__container">
        <div className="program-concept__media">
          <img src={program.conceptImage} alt={program.conceptTitle} />

          <div className="program-concept__quote">
            <span>“</span>
            <p>{program.conceptQuote}</p>
            <strong>”</strong>
          </div>
        </div>

        <div className="program-concept__content">
          <h2>
            {titleParts[0]}
            <span>{program.conceptHighlight}</span>
            {titleParts[1]}
          </h2>

          <p>{program.conceptDescription}</p>

          <ul>
            {program.conceptPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}