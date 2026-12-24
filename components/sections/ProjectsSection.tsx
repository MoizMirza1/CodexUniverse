"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SITE_CONFIG.projects.length;
  const activeProject = SITE_CONFIG.projects[activeIndex];

  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.25,
  });

  // Subtle multi-layer depth parallax across the 3 fanned cards
  const frontY = useTransform(smooth, [0, 1], [12, -12]);
  const midY = useTransform(smooth, [0, 1], [28, -28]);
  const backY = useTransform(smooth, [0, 1], [44, -44]);

  const cycleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-x-clip bg-brand-black"
    >
      <Container className="relative z-10">
        <FadeUp>
          <h2 className="text-3xl font-bold uppercase leading-[1.04] tracking-tight sm:text-5xl md:text-7xl lg:text-[84px]">
            <span className="text-outline-dark">OUR </span>
            <span className="text-brand-white">PROJECTS</span>
          </h2>
        </FadeUp>

        {/* Project Filter Tabs + View Our Projects Pill */}
        <FadeUp
          delay={0.08}
          className="mt-8 flex flex-col items-start justify-between gap-5 md:mt-10 md:flex-row md:items-center"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {SITE_CONFIG.projects.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:text-sm cursor-pointer"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-brand-blue shadow-[0_6px_22px_rgba(22,119,255,0.45)]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isSelected
                        ? "text-white"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {project.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative inline-flex items-center justify-center">
            {/* 5 Concentric Electric Blue Pill-Rings anchored dead-center behind View Our Projects */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-[38%] -translate-y-1/2 items-center justify-center md:flex"
            >
              <div className="absolute h-[620px] w-[1080px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/14" />
              <div className="absolute h-[480px] w-[880px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/18" />
              <div className="absolute h-[350px] w-[700px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/22" />
              <div className="absolute h-[230px] w-[530px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/28" />
              <div className="absolute h-[116px] w-[390px] rounded-full bg-brand-blue/45" />
            </div>

            <div className="relative z-10">
              <PillButton href="/projects" variant="white" size="md">
                View Our Projects
              </PillButton>
            </div>
          </div>
        </FadeUp>

        {/* 3-Card Overlapping Horizontal Fanned Deck (Exact Figma Cascade) */}
        <div ref={showcaseRef} className="mt-12 lg:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center lg:min-h-[540px] xl:min-h-[600px]"
            >
              {/* Front Primary Card (Left ~56%, z-30) */}
              <motion.div
                style={{ y: frontY }}
                className="group relative z-30 min-h-[300px] w-full overflow-hidden rounded-[24px] border border-[#333] shadow-[0_12px_48px_rgba(0,0,0,0.55)] will-change-transform sm:aspect-[16/10.5] lg:w-[57%]"
              >
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 57vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-brand-black/35 to-brand-black/95" />

                <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-brand-black/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                  {activeProject.badge}
                </span>

                <a
                  href={activeProject.liveUrl || "/projects"}
                  target={activeProject.liveUrl ? "_blank" : undefined}
                  rel={activeProject.liveUrl ? "noopener noreferrer" : undefined}
                  aria-label={`Open ${activeProject.title}`}
                  title={activeProject.liveUrl ? `Open ${activeProject.title} live demo` : `View ${activeProject.title}`}
                  className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-black shadow-xl transition-transform duration-300 hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </a>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                  <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    {activeProject.description}
                  </p>
                </div>
              </motion.div>

              {/* Middle Fanned Card (Tucked behind right edge of Front Card, +5deg tilt, z-20) */}
              <motion.button
                type="button"
                onClick={cycleNext}
                aria-label="Preview next project"
                style={{ y: midY }}
                whileHover={{ rotate: 3, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative z-20 -ml-[12%] hidden aspect-[16/11] w-[42%] shrink-0 rotate-[5deg] overflow-hidden rounded-[24px] border border-[#333] shadow-[32px_16px_38px_rgba(0,0,0,0.6)] will-change-transform cursor-pointer lg:block"
              >
                <Image
                  src={activeProject.secondaryImage}
                  alt={`${activeProject.title} secondary showcase`}
                  fill
                  sizes="(max-width: 1024px) 1vw, 42vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-black/85" />
              </motion.button>

              {/* Back Fanned Card (Far-right behind Middle Card, +8deg tilt, z-10) */}
              <motion.button
                type="button"
                onClick={cycleNext}
                aria-label="Preview third project"
                style={{ y: backY }}
                whileHover={{ rotate: 6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 -ml-[14%] hidden aspect-[16/11] w-[30%] shrink-0 rotate-[8deg] overflow-hidden rounded-[24px] border border-[#333] opacity-85 shadow-2xl will-change-transform cursor-pointer lg:block"
              >
                <Image
                  src={activeProject.tertiaryImage}
                  alt={`${activeProject.title} third preview`}
                  fill
                  sizes="(max-width: 1024px) 1vw, 30vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-black/20 to-brand-black/90" />
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
