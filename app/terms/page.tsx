import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions governing the use of the Codex Universe website and software development services.",
};

export default function TermsPage() {
  return (
    <section className="bg-brand-black pb-24 pt-32 sm:pt-40">
      <Container size="narrow">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-blue">
          Legal
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-white/55">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-white/80 sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-white">
              1. Services &amp; Scope
            </h2>
            <p className="mt-2">
              Codex Universe provides custom web development, mobile application
              engineering, UI/UX design, QA engineering, and AI workflow
              automation. Specific deliverables, timelines, and pricing are
              defined in individual client proposals or statements of work.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              2. Intellectual Property
            </h2>
            <p className="mt-2">
              Upon full payment of agreed project milestones, custom code and
              design deliverables created specifically for your project belong
              to you, while Codex Universe retains ownership of its pre-existing
              internal libraries and brand assets.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              3. Confidentiality
            </h2>
            <p className="mt-2">
              We treat all client project briefs, Figma files, source code, and
              business data as strictly confidential.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">4. Contact</h2>
            <p className="mt-2">
              For questions regarding these terms, please reach out via our{" "}
              <a href="/contact" className="text-brand-blue underline">
                Contact Page
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
