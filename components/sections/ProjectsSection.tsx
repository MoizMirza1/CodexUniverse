"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = SITE_CONFIG.projects[activeIndex];

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden bg-brand-black"
    >
      {/* Background blue glow sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-80 w-[480px] rounded-full bg-brand-blue/20 blur-[110px]"
      />

      <Container className="relative z-10">
        <FadeUp>
          <h2 className="text-2xl font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-outline-dark">OUR </span>
            <span className="text-brand-white">PROJECTS</span>
          </h2>
        </FadeUp>

        {/* Project Filter Tabs + View Projects CTA */}
        <FadeUp
          delay={0.08}
          className="mt-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center"
        >
          <div className="flex flex-wrap items-center gap-2">
            {SITE_CONFIG.projects.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-brand-blue"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isSelected
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {project.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-full bg-brand-blue/20 p-1.5 backdrop-blur-sm">
            <PillButton href="#contact" variant="white" size="sm">
              View Our Projects
            </PillButton>
          </div>
        </FadeUp>

        {/* Interactive Layered Project Showcase Cards (Image Placeholders) */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-6 lg:grid-cols-12"
            >
              {/* Primary Featured Showcase Card */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${activeProject.accentFrom} 0%, ${activeProject.accentTo} 65%, #111110 100%)`,
                }}
                className="relative overflow-hidden rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-8 lg:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-white sm:text-xl">
                    {activeProject.badge}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-black">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Mock Browser / Project Preview Frame (replace with real Figma screenshot) */}
                <div className="mt-6 rounded-2xl border border-white/15 bg-[#121316]/90 p-5 backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="ml-auto rounded-full bg-brand-blue px-2.5 py-0.5 text-[10px] font-medium text-white">
                      Live Preview Slot
                    </span>
                  </div>
                  <div className="mt-8 flex flex-col justify-end">
                    <span className="text-3xl font-bold tracking-tight text-white/15 sm:text-5xl lg:text-6xl">
                      {activeProject.title}
                    </span>
                    <h3 className="-mt-4 text-2xl font-bold text-white sm:text-3xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/70 sm:text-sm">
                      {activeProject.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Secondary Angled Preview Card */}
              <motion.div
                whileHover={{ rotate: 0, y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-rose-200 via-purple-100 to-sky-100 p-6 text-brand-black shadow-xl lg:col-span-5 lg:rotate-[2deg]"
              >
                <span className="inline-block rounded-full bg-brand-black/10 px-3 py-1 text-[11px] font-semibold text-brand-black">
                  {activeProject.secondaryTag}
                </span>
                <h4 className="mt-4 text-2xl font-bold tracking-tight">
                  {activeProject.secondaryTitle}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-brand-black/65">
                  Interactive UI placeholder — drop your exported Figma case
                  study image here when ready.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/80 p-3 shadow-sm">
                    <p className="text-[10px] text-brand-black/50">
                      Conversion Lift
                    </p>
                    <p className="mt-1 text-lg font-bold text-brand-blue">
                      +42%
                    </p>
                  </div>
                  <div className="rounded-xl bg-brand-black p-3 text-white shadow-sm">
                    <p className="text-[10px] text-white/55">Performance</p>
                    <p className="mt-1 text-lg font-bold text-white">99/100</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
