import type { Metadata } from "next";
import { MapPin, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { WHATSAPP_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Codex Universe — explore roles in Next.js development, mobile apps, Figma UI/UX design, QA testing, and digital marketing.",
};

const openRoles = [
  {
    title: "Next.js & TypeScript Developer",
    type: "Full-Time / Remote",
    summary:
      "Build high-performance web applications, landing pages, and SaaS dashboards with Next.js, React, and Tailwind CSS.",
  },
  {
    title: "UI/UX & Graphic Designer",
    type: "Full-Time / Hybrid",
    summary:
      "Design clean Figma systems, interactive prototypes, and high-converting social creatives for global clients.",
  },
  {
    title: "Mobile App Developer (React Native / Flutter)",
    type: "Project / Full-Time",
    summary:
      "Ship smooth, scalable iOS and Android apps connected to modern REST and real-time backends.",
  },
  {
    title: "Business Development & Growth Executive",
    type: "Commission / Full-Time",
    summary:
      "Connect with international founders and agencies to grow Codex Universe's client partnerships.",
  },
];

export default function CareersPage() {
  const cleanPhone = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, "");

  return (
    <section className="relative overflow-x-clip bg-brand-black pb-24 pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/20 blur-[110px]"
      />

      <Container className="relative z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
          <Sparkles className="h-3.5 w-3.5" />
          Join The Team
        </span>
        <h1 className="mt-5 max-w-4xl text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-outline-dark block">BUILD YOUR CAREER AT</span>
          <span className="mt-1 block text-white">CODEX UNIVERSE</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
          We&apos;re always excited to meet builders, designers, and problem
          solvers who care deeply about craft and clean execution.
        </p>

        <div className="mt-14 space-y-4">
          {openRoles.map((role) => {
            const applyUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
              `Hi Codex Universe! I'd like to apply for the ${role.title} role.`
            )}`;
            return (
              <div
                key={role.title}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-[#151513] p-6 transition-colors hover:border-brand-blue/50 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                      {role.title}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                      <MapPin className="h-3 w-3 text-brand-blue" />
                      {role.type}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-white/70">
                    {role.summary}
                  </p>
                </div>

                <div className="shrink-0">
                  <PillButton href={applyUrl} variant="white" size="sm">
                    Apply Now
                  </PillButton>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
