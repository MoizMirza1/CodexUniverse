import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Codex Universe uses essential and analytics cookies to keep our website fast, secure, and reliable.",
};

export default function CookiePolicyPage() {
  return (
    <section className="bg-brand-black pb-24 pt-32 sm:pt-40">
      <Container size="narrow">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-blue">
          Legal
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-3 text-sm text-white/55">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-white/80 sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-white">
              1. What Are Cookies?
            </h2>
            <p className="mt-2">
              Cookies are small text files stored on your browser to remember
              preferences, ensure secure page navigation, and help us understand
              how visitors interact with Codex Universe.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              2. Types of Cookies We Use
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Essential Cookies:</strong>{" "}
                Required for core site functionality, navigation, and security.
              </li>
              <li>
                <strong className="text-white">Analytics Cookies:</strong> Help
                us measure traffic and improve page speed and user experience
                (e.g., Google Analytics / Vercel Analytics).
              </li>
              <li>
                <strong className="text-white">Marketing Cookies:</strong> Used
                only when running campaigns (such as Meta Pixel) to measure
                inquiry conversions.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              3. Managing Cookies
            </h2>
            <p className="mt-2">
              You can control or disable cookies at any time through your
              browser settings. For questions, reach out via our{" "}
              <Link href="/contact" className="text-brand-blue underline">
                Contact Page
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
