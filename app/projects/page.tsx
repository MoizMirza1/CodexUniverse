import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { CtaSection } from "@/components/sections/CtaSection";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Case Studies & Projects",
  description:
    "Explore featured web applications, mobile apps, and AI-powered digital products crafted by Codex Universe.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-brand-black">
      <section className="relative overflow-x-clip pb-16 pt-32 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/20 blur-[110px]"
        />
        <Container className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
            Portfolio
          </span>
          <h1 className="mt-5 text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-outline-dark">OUR </span>
            <span className="text-white">PROJECTS</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            A look at the digital products, enterprise platforms, and custom
            experiences we design and engineer for forward-thinking brands.
          </p>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {SITE_CONFIG.projects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#151513] transition-colors duration-300 hover:border-brand-blue/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-deep">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#151513]" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-brand-black/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {project.badge}
                  </span>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-black shadow-lg transition-transform duration-300 hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-black shadow-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue">
                    {project.tabLabel}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brand-white pl-4 pr-1.5 py-1.5 text-xs font-medium text-brand-black shadow-[0_0_24px_rgba(255,255,255,0.12)] transition-all hover:bg-brand-white/95 hover:shadow-[0_0_28px_rgba(22,119,255,0.28)]"
                      >
                        <span>Live Preview</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-white">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    )}
                    <PillButton href="/contact" variant="outline-dark" size="sm">
                      Build Something Similar
                    </PillButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </div>
  );
}
