"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
  });
  const arcY = useTransform(smooth, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="section-padding relative overflow-hidden bg-brand-black"
    >
      {/* Sweeping luminous curved Electric Blue ribbon arc (matching Figma 1-to-1) */}
      <motion.div
        aria-hidden="true"
        style={{ y: arcY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[26%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient
              id="codexRibbonFill"
              x1="500"
              y1="520"
              x2="1440"
              y2="40"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1677FF" stopOpacity="0.22" />
              <stop offset="48%" stopColor="#1677FF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0E3B8A" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient
              id="codexRibbonRim"
              x1="520"
              y1="520"
              x2="1440"
              y2="70"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1677FF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#3B93FF" stopOpacity="0.95" />
              <stop offset="85%" stopColor="#1677FF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#1677FF" stopOpacity="0.15" />
            </linearGradient>
            <filter id="ribbonGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Main sweeping translucent blue ribbon */}
          <path
            d="M 480 540 C 660 220, 1020 30, 1480 35 L 1480 110 C 1070 110, 760 275, 595 540 Z"
            fill="url(#codexRibbonFill)"
          />
          {/* Soft outer glow stroke + crisp luminous Electric Blue inner rim (no heavy SVG blur filter) */}
          <path
            d="M 595 540 C 760 275, 1070 110, 1480 110"
            stroke="url(#codexRibbonRim)"
            strokeWidth="14"
            strokeOpacity="0.22"
          />
          <path
            d="M 595 540 C 760 275, 1070 110, 1480 110"
            stroke="url(#codexRibbonRim)"
            strokeWidth="3.5"
          />
        </svg>
      </motion.div>

      <Container className="relative z-10">
        {/* Massive full-width WHY CODEXUNIVERSE heading */}
        <FadeUp className="text-center">
          <h2 className="text-[24px] font-bold uppercase leading-[1.05] tracking-tight min-[400px]:text-[28px] sm:text-5xl md:text-7xl lg:text-[86px] xl:text-[106px]">
            <span className="text-outline-dark">WHY </span>
            <span className="text-brand-white">CODEXUNIVERSE</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-lg lg:text-xl">
            <span className="font-semibold text-white">
              Technology built around your vision.
            </span>{" "}
            Digital solutions designed to move your{" "}
            <span className="font-semibold text-white">business forward.</span>
          </p>
        </FadeUp>

        <div className="mt-14 grid items-start gap-12 text-center lg:mt-20 lg:grid-cols-12 lg:items-center lg:text-left">
          {/* Left Copy + Blue CTA */}
          <FadeUp delay={0.08} className="flex flex-col items-center lg:col-span-5 lg:items-start">
            <p className="mx-auto max-w-md text-[15px] leading-relaxed text-white/75 sm:text-base lg:mx-0 lg:text-lg">
              At CodexUniverse, we combine thoughtful design and modern
              technology to turn ideas into practical digital solutions that
              help businesses grow.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start">
              <PillButton href="/contact" variant="blue">
                Let&apos;s Talk About Your Project
              </PillButton>
            </div>
          </FadeUp>

          {/* Right 3 Clean Borderless Pillars floating over the sweeping blue arc */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7 lg:gap-10">
            {SITE_CONFIG.pillars.map((pillar, index) => (
              <FadeUp
                key={pillar.number}
                delay={0.1 + index * 0.08}
                className="flex flex-col items-center lg:items-start"
              >
                <span className="block text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {pillar.number}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/70 sm:text-[15px]">
                  {pillar.subtitle}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
