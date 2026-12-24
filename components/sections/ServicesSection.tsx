"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

const LOAD_DURATION_MS = 3000;

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { amount: 0.2 });

  const total = SITE_CONFIG.services.length;

  useEffect(() => {
    if (!isInView || isPaused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, LOAD_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isInView, isPaused, total]);

  const handleSelect = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setCycleKey((prev) => prev + 1);
  };

  return (
    <section id="services" className="section-padding overflow-x-clip bg-brand-black">
      <Container>
        <FadeUp>
          <h2 className="text-2xl font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-outline-dark block">
              BUILDING DIGITAL SOLUTIONS
            </span>
            <span className="mt-1 block">
              <span className="text-outline-dark">FOR </span>
              <span className="text-brand-white">MODERN BUSINESSES</span>
            </span>
          </h2>
        </FadeUp>

        {/* 4x2 Interactive Services Grid with 3s Sequential Loading Highlight (Top-Left -> Bottom-Right) */}
        <FadeUp delay={0.1}>
          <div
            ref={gridRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="mt-12 grid overflow-hidden rounded-3xl border border-brand-blue/20 bg-[#141412] sm:grid-cols-2 lg:grid-cols-4"
          >
            {SITE_CONFIG.services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => handleSelect(index)}
                  onClick={() => handleSelect(index)}
                  className="relative flex min-h-[210px] cursor-pointer flex-col justify-between border-b border-brand-blue/15 p-6 transition-colors sm:min-h-[265px] sm:border-r sm:p-7 lg:min-h-[290px] lg:p-8"
                >
                  {/* Animated Figma Blue Eclipse Active Spotlight */}
                  {isActive && (
                    <motion.div
                      layoutId="activeServiceSpotlight"
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                      className="pointer-events-none absolute inset-2 overflow-hidden sm:inset-3"
                    >
                      <Image
                        src="/images/bento/service-eclipse.png"
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-bottom opacity-95 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.55)_32%,black_68%,black_100%)]"
                      />
                    </motion.div>
                  )}

                  <div className="relative z-10">
                    <h3
                      className={`text-lg font-bold tracking-tight transition-colors duration-300 sm:text-xl ${
                        isActive ? "text-white" : "text-white/60"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-4 text-[15px] font-light leading-relaxed transition-colors duration-300 ${
                        isActive ? "text-white/85" : "text-white/45"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* Sequential 3s White Loading Progress Bar (no grey track, matches Figma) */}
                  <div className="relative z-10 mt-8 h-[5px] w-full overflow-hidden rounded-full">
                    {isActive && (
                      <motion.div
                        key={`${service.id}-${cycleKey}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused || isInView ? 1 : 0 }}
                        transition={{
                          duration: LOAD_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                        className="h-full w-full origin-left rounded-full bg-white will-change-transform"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </FadeUp>

        {/* Bottom Caption + CTAs */}
        <FadeUp
          delay={0.15}
          className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
        >
          <p className="max-w-lg text-[15px] leading-relaxed text-white/75 sm:text-base">
            From innovative digital products to intelligent automation, we
            provide the expertise and technology to bring your business ideas to
            life.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href="#projects" variant="white">
              Explore All Services
            </PillButton>
            <PillButton href="#contact" variant="outline-dark">
              Discuss Your Project
            </PillButton>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
