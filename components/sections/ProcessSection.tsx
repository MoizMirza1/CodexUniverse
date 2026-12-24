"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function ProcessSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SITE_CONFIG.processSteps.length;

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  return (
    <section id="process" className="overflow-x-clip py-10 bg-brand-black">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-brand-white px-5 py-10 text-brand-black sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          {/* Soft Electric Blue Top-Right Ambient Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-brand-blue/15 blur-[90px]"
          />

          <div className="relative z-10">
            <FadeUp>
              <h2 className="text-2xl font-bold uppercase leading-[1.06] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="text-outline-light block">
                  A CLEAR PROCESS.
                </span>
                <span className="mt-1 block text-brand-blue">
                  A BETTER WAY TO BUILD.
                </span>
              </h2>
              <div className="mt-6 grid sm:grid-cols-12 sm:gap-8 sm:pl-8">
                <p className="max-w-2xl text-[15px] leading-relaxed text-brand-black/75 sm:col-span-9 sm:col-start-4 sm:text-base">
                  Every successful digital product starts with a clear direction.
                  Our structured approach brings strategy, design, and technology
                  together to turn ideas into meaningful solutions.
                </p>
              </div>
            </FadeUp>

            {/* 4 Numbered Process Steps with Scroll-Linked Electric Blue Progress Line */}
            <div ref={listRef} className="relative mt-12">
              {/* Vertical Scroll Progress Track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-0 top-4 hidden w-[3px] overflow-hidden rounded-full bg-brand-black/10 sm:block"
              >
                <motion.div
                  style={{ scaleY, transformOrigin: "top" }}
                  className="h-full w-full rounded-full bg-brand-blue will-change-transform"
                />
              </div>

              <div className="divide-y divide-brand-black/10 border-t border-brand-black/10 sm:pl-8">
                {SITE_CONFIG.processSteps.map((step, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <FadeUp
                      key={step.number}
                      delay={index * 0.08}
                      className="grid gap-4 py-8 transition-colors sm:grid-cols-12 sm:items-start sm:gap-8"
                    >
                      <div className="sm:col-span-3">
                        <span
                          className={`text-4xl font-bold tracking-tight transition-colors duration-300 sm:text-5xl lg:text-6xl ${
                            isActive ? "text-brand-blue" : "text-brand-black/20"
                          }`}
                        >
                          {step.number}
                        </span>
                      </div>
                      <div className="sm:col-span-9">
                        <h3 className="text-xl font-bold text-brand-black sm:text-2xl">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-brand-black/75 sm:text-base">
                          {step.description}
                        </p>
                      </div>
                    </FadeUp>
                  );
                })}
              </div>
            </div>

            {/* Bottom Right CTAs */}
            <FadeUp
              delay={0.15}
              className="mt-8 flex flex-wrap items-center justify-start gap-3 sm:mt-10 sm:justify-end"
            >
              <PillButton href="#contact" variant="blue">
                Start a Conversation
              </PillButton>
              <PillButton href="#why-us" variant="outline-light">
                View Our Approach
              </PillButton>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
}
