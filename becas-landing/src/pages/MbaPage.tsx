import TopFinancingBar from "../components/landing/TopFinancingBar";
import HeroSection from "../components/common/HeroSection";
import { programs } from "../data/programs";
import ProgramCurriculumSection from "../components/Program/ProgramCurriculumSection";
import Footer from "../components/layout/Footer";
import ProgramConceptSection from "../components/Program/ProgramConceptSection";
import ProgramWhyChooseSection from "../components/Program/ProgramWhyChooseSection";
import ProgramTargetSection from "../components/Program/ProgramTargetSection";
import DoubleDegreeSection from "../components/Program/ProgramDoubleDegreeSection";
import StudyTourSection from "../components/Program/ProgramStudyTourSection";
import ProgramTestimonialsSection from "../components/Program/ProgramTestimonialsSection";

export default function MbaPage() {
  const program = programs.find((item) => item.slug === "mba");

  if (!program) return null;

  return (
    <>
      <TopFinancingBar />
      <HeroSection program={program} />
      <ProgramCurriculumSection program={program} />
      <ProgramConceptSection program={program} />
      <ProgramWhyChooseSection program={program} />
      <ProgramTargetSection program={program} />
      <DoubleDegreeSection />
      <StudyTourSection />
      <ProgramTestimonialsSection program={program} />
      <Footer />
    </>
  );
}