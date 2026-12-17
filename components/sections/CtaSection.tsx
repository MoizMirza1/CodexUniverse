"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { AnimatedPlanetOrb } from "@/components/ui/AnimatedPlanetOrb";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export function CtaSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
  });
  const orbRiseY = useTransform(smooth, [0, 1], [54, 0]);

  return (
    <section id="contact" className="overflow-x-clip pb-20 pt-8 bg-brand-black">
      <Container>
        <FadeUp>
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-white/10 bg-[#131311] px-5 pt-10 pb-40 sm:px-12 sm:pt-16 sm:pb-24 md:py-20"
          >
            <div className="relative z-10 max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s Build What&apos;s Next.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/75 sm:text-lg">
                Every great idea has the potential to become something
                extraordinary. Let&apos;s turn yours into a digital experience
                that makes an impact.
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                <PillButton href="mailto:hello@codexuniverse.com" variant="white" className="w-full sm:w-auto">
                  Start Your Project
                </PillButton>
                <PillButton href="#services" variant="outline-dark" className="w-full sm:w-auto">
                  Talk to Our Team
                </PillButton>
              </div>
            </div>

            {/* Animated Glowing Half-Planet Orb Rising Smoothly on Scroll */}
            <motion.div
              style={{ y: orbRiseY }}
              className="pointer-events-none absolute -bottom-16 -right-24 opacity-75 will-change-transform sm:-bottom-12 sm:-right-12 md:-bottom-10 md:-right-8 md:opacity-90"
            >
              <AnimatedPlanetOrb variant="cta" />
            </motion.div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
