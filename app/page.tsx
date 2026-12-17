import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";

const PossibilitiesSection = dynamic(() =>
  import("@/components/sections/PossibilitiesSection").then(
    (m) => m.PossibilitiesSection
  )
);
const ServicesSection = dynamic(() =>
  import("@/components/sections/ServicesSection").then((m) => m.ServicesSection)
);
const ProcessSection = dynamic(() =>
  import("@/components/sections/ProcessSection").then((m) => m.ProcessSection)
);
const WhyUsSection = dynamic(() =>
  import("@/components/sections/WhyUsSection").then((m) => m.WhyUsSection)
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const TeamSection = dynamic(() =>
  import("@/components/sections/TeamSection").then((m) => m.TeamSection)
);
const FaqSection = dynamic(() =>
  import("@/components/sections/FaqSection").then((m) => m.FaqSection)
);
const CtaSection = dynamic(() =>
  import("@/components/sections/CtaSection").then((m) => m.CtaSection)
);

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
