"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { AnimatedPlanetOrb } from "@/components/ui/AnimatedPlanetOrb";
import { SITE_CONFIG } from "@/constants/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-black pt-28 sm:pt-36 md:pt-40">
      {/* Volumetric diagonal Electric Blue light rays from top-right */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.55, 0.8, 0.55], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-28 -top-32 h-[620px] w-[620px] rotate-[-28deg] bg-[radial-gradient(ellipse_at_center,rgba(22,119,255,0.55)_0%,rgba(22,119,255,0.18)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 h-[500px] w-[320px] rotate-[-35deg] bg-gradient-to-b from-brand-blue/35 via-brand-blue/10 to-transparent blur-2xl"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl leading-[1.12] tracking-tight text-brand-white sm:text-5xl md:text-6xl xl:text-[72px]"
          >
            <span className="font-light text-white/90">Building </span>
            <span className="font-bold text-white">Digital Experiences </span>
            <span className="font-light text-white/90">That</span>
            <br className="hidden sm:block" />{" "}
            <span className="font-light text-white/90">Move </span>
            <span className="font-bold text-white">Businesses Forward.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base"
          >
            {SITE_CONFIG.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-3.5"
          >
            <PillButton href="#why-us" variant="white" className="w-full sm:w-auto">
              Discover Who We Are
            </PillButton>
            <PillButton href="#services" variant="outline-dark" className="w-full sm:w-auto">
              Explore Our Expertise
            </PillButton>
          </motion.div>
        </div>
      </Container>

      {/* Full-bleed Animated Half-Earth / Planet Orb */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-8 w-full sm:mt-10"
      >
        <AnimatedPlanetOrb variant="hero" />
      </motion.div>
    </section>
  );
}
