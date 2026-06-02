import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Goal,
  Laptop,
  Rocket,
  type LucideIcon,
} from "lucide-react";

type TargetItem = {
  position: string;
  title: string;
  description: string;
  icon: string;
};

type ProgramTargetSectionProps = {
  program: {
    targetTitle: string;
    targetHighlight: string;
    targetImage: string;
    targetItems: TargetItem[];
  };
};

const icons: Record<string, LucideIcon> = {
  leadership: BriefcaseBusiness,
  startup: Rocket,
  promotion: Goal,
  strategy: ChartNoAxesCombined,
  online: Laptop,
};

export default function ProgramTargetSection({
  program,
}: ProgramTargetSectionProps) {
  const titleParts = program.targetTitle.split(program.targetHighlight);

  return (
    <section className="program-target">
      <div className="program-target__container">
        <h2>
          {titleParts[0]}
          <span>{program.targetHighlight}</span>
          {titleParts[1]}
        </h2>

        <div className="program-target__visual">
          <div className="program-target__circle"></div>

          <img src={program.targetImage} alt={program.targetTitle} />

          {program.targetItems.map((item) => {
            const Icon = icons[item.icon] ?? Goal;

            return (
              <div
                className={`program-target__item program-target__item--${item.position}`}
                key={`${item.position}-${item.title}`}
              >
                <div className="program-target__icon">
                  <Icon strokeWidth={2.4} />
                </div>

                <p>
                  <strong>{item.title}</strong> {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}