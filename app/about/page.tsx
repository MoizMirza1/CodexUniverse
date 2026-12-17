import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { TeamSection } from "@/components/sections/TeamSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind Codex Universe — a full-service digital agency building Next.js web apps, mobile apps, Figma designs, and AI automation.",
};

const stats = [
  { value: "100%", label: "Client-Focused Delivery" },
  { value: "24/7", label: "Dedicated WhatsApp Support" },
  { value: "End-to-End", label: "Design, Dev, QA & DevOps" },
  { value: "Modern Stack", label: "Next.js, MERN, Mobile & AI" },
];

export default function AboutPage() {
  return (
    <div className="bg-brand-black">
      <section className="relative overflow-x-clip pb-12 pt-32 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/20 blur-[110px]"
        />
        <Container className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
            About Codex Universe
          </span>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-outline-dark block">CRAFTING DIGITAL PRODUCTS</span>
            <span className="mt-1 block text-white">THAT MOVE BUSINESSES FORWARD</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            Codex Universe is a multidisciplinary software studio and digital
            agency. We unite senior engineering, sharp Figma UI/UX design,
            structured QA, technical SEO, DevOps, and Meta/AI automation under
            one roof.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#151513] p-6"
              >
                <p className="text-2xl font-bold text-brand-blue sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <WhyUsSection />
      <TeamSection />
      <CtaSection />
    </div>
  );
}
