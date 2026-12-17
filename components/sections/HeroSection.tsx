"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { AnimatedPlanetOrb } from "@/components/ui/AnimatedPlanetOrb";
import { SITE_CONFIG } from "@/constants/site";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked subtle parallax for depth (GPU transform only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.25,
  });

  const orbY = useTransform(smoothScroll, [0, 1], [0, 64]);
  const orbScale = useTransform(smoothScroll, [0, 1], [1, 1.05]);
  const beamScrollY = useTransform(smoothScroll, [0, 1], [0, -45]);

  // Subtle desktop mouse parallax on the volumetric blue light beam
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const beamX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const beamMouseY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -24);
    mouseY.set(ny * -18);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-brand-black pt-28 sm:pt-36 md:pt-40"
    >
      {/* Volumetric diagonal Electric Blue light rays with scroll + mouse parallax */}
      <motion.div
        aria-hidden="true"
        style={{ x: beamX, y: beamScrollY }}
        animate={{ opacity: [0.55, 0.8, 0.55], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-28 -top-32 h-[620px] w-[620px] rotate-[-28deg] bg-[radial-gradient(ellipse_at_center,rgba(22,119,255,0.55)_0%,rgba(22,119,255,0.18)_42%,transparent_72%)] blur-3xl will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: beamX, y: beamMouseY }}
        className="pointer-events-none absolute -right-10 top-10 h-[500px] w-[320px] rotate-[-35deg] bg-gradient-to-b from-brand-blue/35 via-brand-blue/10 to-transparent blur-2xl will-change-transform"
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
            className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-lg"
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

      {/* Full-bleed Animated Half-Earth / Planet Orb with Scroll Parallax */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: orbY, scale: orbScale }}
        className="relative z-10 mt-8 w-full will-change-transform sm:mt-10"
      >
        <AnimatedPlanetOrb variant="hero" />
      </motion.div>
    </section>
  );
}
