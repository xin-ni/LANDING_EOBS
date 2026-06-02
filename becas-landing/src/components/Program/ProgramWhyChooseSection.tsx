import {
  Award,
  GraduationCap,
  HandHelping,
  Laptop,
  Network,
  Plane,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

type WhyProgramItem = {
  icon: string;
  title: string;
  description: string;
};

type ProgramWhyChooseSectionProps = {
  program: {
    whyProgramKicker: string;
    whyProgramTitle: string;
    whyProgramItems: WhyProgramItem[];
  };
};

const icons: Record<string, LucideIcon> = {
  award: Award,
  coach: HandHelping,
  campus: Laptop,
  networking: Network,
  professors: UserRoundCheck,
  specialization: GraduationCap,
  international: Plane,
};

export default function ProgramWhyChooseSection({
  program,
}: ProgramWhyChooseSectionProps) {
  return (
    <section className="program-why">
      <div className="program-why__container">
        <div className="program-why__header">
          <span>{program.whyProgramKicker}</span>
          <h2>{program.whyProgramTitle}</h2>
        </div>

        <div className="program-why__grid">
          {program.whyProgramItems.map((item) => {
            const Icon = icons[item.icon] ?? Award;

            return (
              <article className="program-why__card" key={item.title}>
                <div className="program-why__icon">
                  <Icon strokeWidth={2.1} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}