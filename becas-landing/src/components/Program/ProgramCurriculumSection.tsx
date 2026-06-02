type ProgramCurriculumSectionProps = {
  program: {
    curriculumTitle: string;
    curriculumDescription: string;
    curriculumModules: string[];
    curriculumImage: string;
    curriculumButtonText: string;
  };
};

export default function ProgramCurriculumSection({
  program,
}: ProgramCurriculumSectionProps) {
  return (
    <section className="program-curriculum">
      <div className="program-curriculum__container">
        <div className="program-curriculum__content">
          <div className="program-curriculum__heading">
            <div className="program-curriculum__icon">▤</div>

            <h2>
              <span>{program.curriculumTitle.split(" ")[0]} {program.curriculumTitle.split(" ")[1]}</span>
              <strong>
                {program.curriculumTitle.split(" ").slice(2).join(" ")}
              </strong>
            </h2>
          </div>

          <p className="program-curriculum__description">
            {program.curriculumDescription}
          </p>

          <p className="program-curriculum__subtitle">Con módulos como:</p>

          <ul className="program-curriculum__list">
            {program.curriculumModules.map((module) => (
              <li key={module}>{module}</li>
            ))}
          </ul>

          <a href="#formulario" className="program-curriculum__button">
            {program.curriculumButtonText} <span>➜</span>
          </a>
        </div>

        <div className="program-curriculum__image">
          <img src={program.curriculumImage} alt={program.curriculumTitle} />
        </div>
      </div>
    </section>
  );
}