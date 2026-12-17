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

  // Multi-layer depth parallax between primary & secondary showcase cards
  const primaryY = useTransform(smooth, [0, 1], [16, -16]);
  const secondaryY = useTransform(smooth, [0, 1], [36, -36]);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-x-clip bg-brand-black"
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
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 28,
                      }}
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

        {/* Layered Real Figma Project Showcase Cards with Multi-Layer Parallax */}
        <div ref={showcaseRef} className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-6 lg:grid-cols-12"
            >
              {/* Primary Featured Card */}
              <motion.div
                style={{ y: primaryY }}
                className="group relative min-h-[290px] overflow-hidden rounded-[24px] border border-[#333] shadow-[0_4px_33px_rgba(0,0,0,0.4)] will-change-transform sm:aspect-[16/11] lg:col-span-7"
              >
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-black/25 to-brand-black" />

                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-black shadow-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-5 w-5" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                    {activeProject.description}
                  </p>
                </div>
              </motion.div>

              {/* Secondary Angled Card Stack (Faster Parallax Layer) */}
              <motion.div
                style={{ y: secondaryY }}
                className="grid gap-5 will-change-transform sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
              >
                <motion.div
                  whileHover={{ rotate: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-[#333] shadow-[32px_16px_30px_rgba(0,0,0,0.35)] lg:rotate-[2deg]"
                >
                  <Image
                    src={activeProject.secondaryImage}
                    alt={`${activeProject.title} secondary showcase`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-black/80" />
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="relative hidden aspect-[16/8] overflow-hidden rounded-[24px] border border-[#333] opacity-85 shadow-xl sm:block"
                >
                  <Image
                    src={activeProject.tertiaryImage}
                    alt={`${activeProject.title} detail preview`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-black/85" />
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
