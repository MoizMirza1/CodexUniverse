"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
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
  const orbRiseY = useTransform(smooth, [0, 1], [18, 0]);

  return (
    <section id="contact" className="overflow-x-clip pb-20 pt-8 bg-brand-black">
      <Container size="wide">
        <FadeUp>
          <div
            ref={cardRef}
            className="relative flex min-h-[460px] flex-col justify-center overflow-hidden rounded-[28px] border border-white/12 bg-[#141412] px-6 py-16 sm:min-h-[540px] sm:rounded-[32px] sm:px-12 lg:aspect-[1600/830] lg:min-h-[620px] lg:px-[5.5%] lg:py-16"
          >
            {/*
              Exact 1:1 Figma Proportional Eclipse Group:
              Card uses lg:aspect-[1600/830], so w-[70%] aspect-[1121/704] simultaneously spans
              70% of card width (reaching under "What's Next." & "Into A") AND ~84% of card height
              (keeping the top ~16% pure #141412 pitch black on every monitor size).
            */}
            <motion.div
              aria-hidden="true"
              style={{ y: orbRiseY }}
              className="pointer-events-none absolute bottom-0 right-0 aspect-[1121/704] w-[96%] select-none will-change-transform sm:w-[80%] lg:w-[70%]"
            >
              {/* Layer 1: Moody Deep Sapphire outer eclipse wash (1121x704 = 100%) */}
              <motion.div
                animate={{ opacity: [0.48, 0.56, 0.48] }}
                transition={{
                  duration: 7.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-0 right-0 w-full"
              >
                <Image
                  src="/images/cta/cta-glow-blue.png"
                  alt=""
                  width={1121}
                  height={704}
                  sizes="(max-width: 768px) 96vw, 70vw"
                  className="h-auto w-full object-contain object-right-bottom brightness-[0.82] saturate-[0.88]"
                />
              </motion.div>

              {/* Layer 2: Muted Steel-Sky mid atmospheric halo (1021 / 1121 = 91.08%) */}
              <div className="absolute bottom-0 right-0 w-[91.08%] opacity-35">
                <Image
                  src="/images/cta/cta-glow-sky.png"
                  alt=""
                  width={1021}
                  height={528}
                  sizes="(max-width: 768px) 88vw, 64vw"
                  className="h-auto w-full object-contain object-right-bottom saturate-[0.75]"
                />
              </div>

              {/* Layer 3: Soft Smoky Silver-White rim corona (854 / 1121 = 76.18%) */}
              <motion.div
                animate={{ opacity: [0.44, 0.52, 0.44] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-0 right-0 w-[76.18%]"
              >
                <Image
                  src="/images/cta/cta-glow-white.png"
                  alt=""
                  width={854}
                  height={625}
                  sizes="(max-width: 768px) 74vw, 54vw"
                  className="h-auto w-full object-contain object-right-bottom brightness-[0.88]"
                />
              </motion.div>

              {/* Layer 4: 100% Opaque Moody Royal-Blue Quarter-Planet Dome (921 / 1121 = 82.16%) */}
              <div className="absolute bottom-0 right-0 w-[82.16%]">
                <Image
                  src="/images/cta/cta-planet-dome.png"
                  alt=""
                  width={921}
                  height={410}
                  sizes="(max-width: 768px) 80vw, 58vw"
                  className="h-auto w-full object-contain object-right-bottom brightness-[0.68] contrast-[1.04] saturate-[0.92]"
                />
              </div>

              {/* Crisp Codex SVG Watermark in Bottom-Right of the Planet Dome */}
              <div className="absolute bottom-[13%] right-[7.5%]">
                <Image
                  src="/images/brand/codex-white.svg"
                  alt=""
                  width={274}
                  height={83}
                  unoptimized
                  className="h-auto w-32 opacity-[0.18] select-none sm:w-44 lg:w-[17vw] lg:max-w-[290px]"
                />
              </div>
            </motion.div>

            {/* Seamless full-card bottom ambient vignette (fades to 0% transparent inward — zero box edges!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_60%_42%_at_78%_105%,rgba(16,17,22,0.72)_0%,rgba(16,17,22,0.32)_52%,transparent_88%)]"
            />

            {/* Foreground Copy & CTAs — scaled fluidly to card width so right side overlaps eclipse 1:1 with Figma */}
            <div className="relative z-10 max-w-none">
              <h2 className="text-4xl font-bold leading-[1.06] tracking-normal text-white sm:text-5xl md:text-6xl lg:whitespace-nowrap lg:text-[clamp(3.5rem,5.15vw,6.5rem)]">
                Let&apos;s Build What&apos;s Next.
              </h2>
              <p className="mt-5 max-w-3xl text-[15px] font-normal leading-[1.52] text-white/90 sm:text-lg lg:mt-6 lg:max-w-none lg:text-[clamp(1.05rem,1.42vw,1.65rem)]">
                Every Great Idea Has The Potential To Become Something
                Extraordinary. Let&apos;s Turn Yours Into A{" "}
                <br className="hidden lg:inline" />
                Digital Experience That Makes An Impact.
              </p>

              <div className="mt-10 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4 lg:mt-14">
                <PillButton
                  href="/contact"
                  variant="white"
                  size="md"
                  className="w-full sm:w-auto [&_a]:lg:py-2.5 [&_a]:lg:pl-7 [&_a]:lg:pr-2.5 [&_a]:lg:text-base [&_a>span:last-child]:lg:h-9 [&_a>span:last-child]:lg:w-9"
                >
                  Start Your Project
                </PillButton>
                <PillButton
                  href="/services"
                  variant="outline-dark"
                  size="md"
                  className="w-full sm:w-auto [&_a]:border-white/45 [&_a]:lg:px-8 [&_a]:lg:py-3.5 [&_a]:lg:text-base"
                >
                  Talk to Our Team
                </PillButton>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
