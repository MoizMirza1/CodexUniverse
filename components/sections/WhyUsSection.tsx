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
  const arcY = useTransform(smooth, [0, 1], [28, -28]);
  const arcRotate = useTransform(smooth, [0, 1], [-4, 4]);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="section-padding relative overflow-hidden bg-brand-black"
    >
      {/* Subtle curved Electric Blue arc with gentle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: arcY, rotate: arcRotate }}
        className="pointer-events-none absolute -right-24 top-20 h-[460px] w-[620px] rounded-full border-[38px] border-brand-blue/20 blur-[1px] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-brand-blue/15 blur-[90px]"
      />

      <Container className="relative z-10">
        <FadeUp className="text-center">
          <h2 className="text-[26px] font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-outline-dark">WHY </span>
            <span className="text-brand-white">CODEXUNIVERSE</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            <span className="font-semibold text-white">
              Technology built around your vision.
            </span>{" "}
            Digital solutions designed to move your{" "}
            <span className="font-semibold text-white">business forward.</span>
          </p>
        </FadeUp>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy + CTA */}
          <FadeUp delay={0.08} className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-relaxed text-white/75 sm:text-base">
              At CodexUniverse, we combine thoughtful design and modern
              technology to turn ideas into practical digital solutions that
              help businesses grow.
            </p>
            <div className="mt-6">
              <PillButton href="#contact" variant="blue">
                Let&apos;s Talk About Your Project
              </PillButton>
            </div>
          </FadeUp>

          {/* Right 3 Pillars */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
            {SITE_CONFIG.pillars.map((pillar, index) => (
              <FadeUp
                key={pillar.number}
                delay={0.1 + index * 0.08}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-brand-blue/40 hover:bg-white/[0.04]"
              >
                <span className="text-2xl font-bold text-white sm:text-3xl">
                  {pillar.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/70">{pillar.subtitle}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
