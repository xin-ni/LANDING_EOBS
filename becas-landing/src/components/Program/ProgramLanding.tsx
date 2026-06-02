import LandingHero from "../landing/LandingHero";
import StatsBar from "../landing/StatsBar";
import ProgramCurriculumSection from "./ProgramCurriculumSection";
import type { ProgramLandingData } from "../../data/programs";
import TopFinancingBar from "../landing/TopFinancingBar";

type ProgramLandingProps = {
  data: ProgramLandingData;
};

export default function ProgramLanding({ data }: ProgramLandingProps) {
  return (
    <>
    <TopFinancingBar/>
      <LandingHero data={data.hero} />
      <StatsBar stats={data.stats} />

      <ProgramCurriculumSection data={data.curriculum} />

      {/*
        Luego agregamos:
        <ProgramConceptSection data={data.concept} />
        <ProgramTargetSection data={data.target} />
        <ProgramBenefitsSection data={data.benefits} />
        <ProgramDoubleDegreeSection data={data.doubleDegree} />
        <ProgramStudyTourSection data={data.studyTour} />
        <ProgramTestimonialsSection data={data.testimonials} />
      */}
    </>
  );
}