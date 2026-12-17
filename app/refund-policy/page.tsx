import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Clear milestone, revision, and refund terms for custom software, mobile app, and design engagements at Codex Universe.",
};

export default function RefundPolicyPage() {
  return (
    <section className="bg-brand-black pb-24 pt-32 sm:pt-40">
      <Container size="narrow">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-blue">
          Legal
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Refund &amp; Cancellation Policy
        </h1>
        <p className="mt-3 text-sm text-white/55">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-white/80 sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-white">
              1. Milestone-Based Transparency
            </h2>
            <p className="mt-2">
              All custom design, web development, mobile app, and automation
              projects at Codex Universe are broken into clear milestones with
              client approval at each stage.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              2. Revisions &amp; Quality Assurance
            </h2>
            <p className="mt-2">
              Every deliverable goes through internal QA review and includes
              agreed revision rounds so the final product matches your approved
              scope and Figma design.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              3. Cancellations &amp; Refunds
            </h2>
            <p className="mt-2">
              If a project is canceled before work begins on a paid milestone,
              that unstarted milestone is eligible for a full refund. Completed
              and approved milestones or third-party costs (domains, hosting,
              paid APIs) are non-refundable once delivered.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">4. Questions</h2>
            <p className="mt-2">
              Need clarification before starting a project? Contact our team via{" "}
              <Link href="/contact" className="text-brand-blue underline">
                our Contact Page
              </Link>{" "}
              or WhatsApp at +92 330 1270144.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
