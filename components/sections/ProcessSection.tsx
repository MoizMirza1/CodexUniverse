"use client";

import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function ProcessSection() {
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
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-brand-black/65 md:ml-auto">
                Every successful digital product starts with a clear direction.
                Our structured approach brings strategy, design, and technology
                together to turn ideas into meaningful solutions.
              </p>
            </FadeUp>

            {/* 4 Numbered Process Steps */}
            <div className="mt-12 divide-y divide-brand-black/10 border-t border-brand-black/10">
              {SITE_CONFIG.processSteps.map((step, index) => (
                <FadeUp
                  key={step.number}
                  delay={index * 0.08}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-8"
                >
                  <div className="sm:col-span-3">
                    <span className="text-4xl font-bold tracking-tight text-brand-black/20 sm:text-5xl lg:text-6xl">
                      {step.number}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-lg font-bold text-brand-black sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-black/65">
                      {step.description}
                    </p>
                  </div>
                </FadeUp>
              ))}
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
