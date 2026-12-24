"use client";

import { useRef } from "react";
import Image from "next/image";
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
import { HeroParticleField } from "@/components/ui/HeroParticleField";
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
      {/* Antigravity-style Interactive Mouse Particle Field (Banner only) */}
      <HeroParticleField />

      {/* Figma Volumetric 3-Beam Diagonal Electric Blue Light Rays */}
      <motion.div
        aria-hidden="true"
        style={{ x: beamX, y: beamScrollY }}
        animate={{ opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-8 -top-10 z-[2] w-[96vw] max-w-[1240px] select-none will-change-transform sm:-right-4 sm:-top-14 sm:w-[82vw] lg:right-0 lg:-top-16 lg:w-[74vw]"
      >
        <motion.div style={{ y: beamMouseY }} className="will-change-transform">
          <Image
            src="/images/hero/hero-beams.png"
            alt=""
            width={1422}
            height={1403}
            priority
            sizes="(max-width: 768px) 96vw, 74vw"
            className="h-auto w-full select-none object-contain saturate-125 brightness-105"
          />
        </motion.div>
      </motion.div>

      <Container className="relative z-20">
        <div className="mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl leading-[1.14] tracking-[-0.01em] text-brand-white sm:text-5xl md:text-6xl xl:text-[72px]"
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
            className="mx-auto mt-6 max-w-3xl text-balance text-[15px] leading-relaxed text-white/75 sm:text-lg"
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
        className="relative z-10 mt-6 w-full will-change-transform sm:mt-8 md:mt-10"
      >
        <AnimatedPlanetOrb variant="hero" />
      </motion.div>

      {/* Smooth Seamless Bottom Horizon Fade (zero hard line, dissolves dome & beams into #181815) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 select-none bg-[linear-gradient(to_top,#181815_0%,#181815_12%,rgba(24,24,21,0.82)_34%,rgba(24,24,21,0.36)_64%,rgba(24,24,21,0)_100%)] sm:h-36 lg:h-40"
      />
    </section>
  );
}
