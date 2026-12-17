import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { CtaSection } from "@/components/sections/CtaSection";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Codex Universe services: Next.js & MERN web development, mobile apps, Figma UI/UX design, AI automation, QA engineering, SEO, and e-commerce.",
};

const serviceDeliverables: Record<string, string[]> = {
  "mobile-app": ["iOS & Android Apps", "React Native / Flutter", "App Store Launch"],
  "ai-web": ["LLM & RAG Integrations", "Custom Dashboards", "Scalable APIs"],
  "ui-ux": ["Figma Design Systems", "Interactive Prototypes", "Conversion UX"],
  "website-dev": ["Next.js & TypeScript", "WordPress / Webflow", "Core Web Vitals"],
  "qa-engineering": ["Manual & Automated QA", "Regression Testing", "Bug Audits"],
  "ai-automation": ["n8n & Make Workflows", "Meta & CRM Sync", "AI Lead Agents"],
  "social-media": ["Content Strategy", "Post & Reel Creatives", "Brand Growth"],
  ecommerce: ["Shopify & Custom Stores", "Checkout Optimization", "Payment Gateways"],
};

export default function ServicesPage() {
  return (
    <div className="bg-brand-black">
      <section className="relative overflow-x-clip pb-16 pt-32 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/20 blur-[110px]"
        />
        <Container className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
            Our Expertise
          </span>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-outline-dark block">BUILDING DIGITAL SOLUTIONS</span>
            <span className="mt-1 block text-white">FOR MODERN BUSINESSES</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            End-to-end engineering, UI/UX design, DevOps, QA, and AI automation
            tailored to launch and scale ambitious digital products.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.services.map((service, index) => {
              const items = serviceDeliverables[service.id] ?? [];
              return (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#151513] p-7 transition-colors duration-300 hover:border-brand-blue/50 hover:bg-[#18191e]"
                >
                  <div>
                    <span className="text-xs font-bold tracking-widest text-brand-blue">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                      {service.description}
                    </p>

                    {items.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                        {items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-white/80"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-7">
                    <PillButton href="/contact" variant="outline-dark" size="sm">
                      Discuss This Service
                    </PillButton>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaSection />
    </div>
  );
}
