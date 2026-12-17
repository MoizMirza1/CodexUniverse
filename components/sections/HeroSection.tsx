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

const cosmicStars = [
  { left: "12%", top: "18%", size: 2.5, delay: 0 },
  { left: "24%", top: "34%", size: 2, delay: 1.2 },
  { left: "36%", top: "14%", size: 2, delay: 2.1 },
  { left: "68%", top: "16%", size: 2.5, delay: 0.7 },
  { left: "82%", top: "28%", size: 2, delay: 1.8 },
  { left: "89%", top: "46%", size: 2.5, delay: 0.4 },
  { left: "16%", top: "52%", size: 2, delay: 2.6 },
  { left: "74%", top: "48%", size: 2, delay: 1.4 },
];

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
      {/* Organic diagonally-dispersing volumetric Electric Blue light beams (no square edges) */}
      <motion.div
        aria-hidden="true"
        style={{ x: beamX, y: beamScrollY }}
        animate={{ opacity: [0.55, 0.82, 0.55], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-40 -top-48 h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle_at_center,rgba(22,119,255,0.52)_0%,rgba(22,119,255,0.22)_34%,rgba(22,119,255,0.06)_56%,transparent_72%)] blur-[90px] will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: beamX, y: beamMouseY }}
        className="pointer-events-none absolute -right-24 -top-24 h-[900px] w-[420px] rotate-[38deg] rounded-full bg-[radial-gradient(ellipse_at_50%_20%,rgba(56,152,255,0.42)_0%,rgba(22,119,255,0.16)_45%,transparent_72%)] blur-[100px] will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: beamX, y: beamMouseY }}
        className="pointer-events-none absolute right-[12%] -top-16 h-[780px] w-[280px] rotate-[34deg] rounded-full bg-[radial-gradient(ellipse_at_50%_25%,rgba(120,190,255,0.24)_0%,rgba(22,119,255,0.08)_50%,transparent_75%)] blur-[110px] will-change-transform"
      />

      {/* Subtle twinkling cosmic starlight specks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {cosmicStars.map((star, idx) => (
          <motion.span
            key={idx}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.15, 0.7, 0.15], scale: [1, 1.35, 1] }}
            transition={{
              duration: 4 + (idx % 3),
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-sky-200 shadow-[0_0_8px_rgba(125,211,252,0.8)]"
          />
        ))}
      </div>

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
