import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Codex Universe collects, uses, and protects your information across our website and WhatsApp Business channels.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-brand-black pb-24 pt-32 sm:pt-40">
      <Container size="narrow">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-blue">
          Legal
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-white/55">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-white/80 sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you contact Codex Universe through our website inquiry form,
              WhatsApp Business, or social media channels, we collect only the
              information you voluntarily share — such as your name, email
              address, phone number, and project requirements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your information strictly to respond to project inquiries,
              prepare technical proposals, deliver software and design services,
              and provide client support. We never sell or rent your personal
              data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              3. WhatsApp &amp; Third-Party Services
            </h2>
            <p className="mt-2">
              Messages initiated via our website chat widget are handled through
              WhatsApp Business / Meta Business Suite in accordance with
              Meta&apos;s privacy and security standards.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              4. Data Security &amp; Contact
            </h2>
            <p className="mt-2">
              If you would like us to update or delete any information you have
              shared with Codex Universe, please reach out directly via our{" "}
              <a href="/contact" className="text-brand-blue underline">
                Contact Page
              </a>{" "}
              or WhatsApp at +92 330 1270144.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
