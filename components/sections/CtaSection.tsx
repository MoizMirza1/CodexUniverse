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
  const orbRiseY = useTransform(smooth, [0, 1], [60, 0]);

  return (
    <section id="contact" className="overflow-x-clip pb-20 pt-8 bg-brand-black">
      <Container>
        <FadeUp>
          <div
            ref={cardRef}
            className="relative flex min-h-[430px] flex-col justify-center overflow-hidden rounded-[28px] border border-white/12 bg-[#141412] px-6 py-16 sm:min-h-[480px] sm:rounded-[32px] sm:px-12 lg:min-h-[540px] lg:px-16"
          >
            {/* Bottom-Right Massive Eclipse Corona + Planetary Quarter-Dome (Exact Figma Banner) */}
            <motion.div
              aria-hidden="true"
              style={{ y: orbRiseY }}
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              {/* Bright white-blue atmospheric eclipse halo behind "What's Next." */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-32 -right-24 h-[520px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_55%_45%,rgba(255,255,255,0.68)_0%,rgba(147,197,253,0.45)_26%,rgba(22,119,255,0.55)_48%,rgba(22,119,255,0.12)_68%,transparent_80%)] blur-[72px] sm:-bottom-28 sm:-right-16 sm:h-[640px] sm:w-[820px] lg:-bottom-32 lg:-right-10 lg:h-[720px] lg:w-[980px]"
              />

              {/* Massive Electric Blue Planetary Dome rising from bottom-right */}
              <div className="absolute -bottom-[390px] -right-[240px] h-[560px] w-[560px] overflow-hidden rounded-full border border-sky-200/40 bg-[radial-gradient(ellipse_at_45%_18%,#3b93ff_0%,#1677ff_24%,#0e49b5_52%,#0a1e47_78%,#141412_100%)] shadow-[0_-14px_60px_rgba(22,119,255,0.55),inset_0_8px_32px_rgba(255,255,255,0.35)] sm:-bottom-[520px] sm:-right-[260px] sm:h-[760px] sm:w-[760px] lg:-bottom-[660px] lg:-right-[260px] lg:h-[960px] lg:w-[960px]">
                {/* Slow rotating planetary texture */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 64,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 opacity-25 will-change-transform"
                  style={{
                    backgroundImage:
                      "repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 1px, transparent 1px, transparent 32px)",
                  }}
                />
              </div>

              {/* Crisp Codex SVG Watermark in Bottom-Right of the Planet Dome */}
              <div className="absolute bottom-7 right-7 sm:bottom-10 sm:right-12 lg:bottom-12 lg:right-16">
                <Image
                  src="/images/brand/codex-white.svg"
                  alt=""
                  width={274}
                  height={83}
                  unoptimized
                  className="h-auto w-36 opacity-25 select-none sm:w-48 lg:w-60"
                />
              </div>
            </motion.div>

            {/* Foreground Copy & CTAs */}
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px]">
                Let&apos;s Build What&apos;s Next.
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-lg lg:text-xl">
                Every great idea has the potential to become something
                extraordinary. Let&apos;s turn yours into a digital experience
                that makes an impact.
              </p>

              <div className="mt-10 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
                <PillButton
                  href="/contact"
                  variant="white"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Start Your Project
                </PillButton>
                <PillButton
                  href="/services"
                  variant="outline-dark"
                  size="md"
                  className="w-full sm:w-auto"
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
