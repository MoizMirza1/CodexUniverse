"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SITE_CONFIG.services[0].id);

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

        {/* 4x2 Interactive Services Grid */}
        <FadeUp delay={0.1}>
          <div className="mt-12 grid overflow-hidden rounded-3xl border border-white/10 bg-[#141412] sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className="relative flex min-h-[168px] cursor-pointer flex-col justify-between border-b border-white/[0.08] p-5 transition-colors sm:min-h-[210px] sm:border-r sm:p-6"
                >
                  {/* Animated Electric Blue Active Spotlight */}
                  {isActive && (
                    <motion.div
                      layoutId="activeServiceSpotlight"
                      transition={{ type: "spring", stiffness: 280, damping: 28 }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-blue/10 via-brand-blue/25 to-brand-blue/45"
                    />
                  )}

                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                      {service.description}
                    </p>
                  </div>

                  {/* Active Progress Line Indicator */}
                  <div className="relative z-10 mt-6 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                    {isActive && (
                      <motion.div
                        layoutId="activeServiceBar"
                        transition={{ type: "spring", stiffness: 280, damping: 28 }}
                        className="h-full w-1/2 rounded-full bg-white"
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
