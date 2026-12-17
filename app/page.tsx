import { HeroSection } from "@/components/sections/HeroSection";
import { PossibilitiesSection } from "@/components/sections/PossibilitiesSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PossibilitiesSection />
      <ServicesSection />
      <ProcessSection />
      <WhyUsSection />
      <ProjectsSection />
      <TeamSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
