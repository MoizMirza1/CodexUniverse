"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function TeamSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeMember = SITE_CONFIG.team[selectedIndex];

  return (
    <section id="team" className="section-padding overflow-x-clip bg-brand-black">
      <Container>
        <FadeUp>
          <h2 className="text-2xl font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-outline-dark">MEET </span>
            <span className="text-brand-white">OUR EXPERTS</span>
          </h2>
        </FadeUp>

        {/* Interactive Team Showcase Card with Real Figma Portraits */}
        <FadeUp delay={0.1}>
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#17181c] via-[#151822] to-[#1677ff]/25 p-6 sm:p-8 lg:p-10">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              {/* Vertical "EXPERTISE" label + Real Featured Portrait */}
              <div className="flex items-stretch gap-4 lg:col-span-5">
                <div className="hidden items-center justify-center sm:flex">
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 text-xs font-semibold tracking-[0.28em] text-white/65 uppercase"
                  >
                    EXPERTISE
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[24px] border border-white/15 bg-brand-deep lg:max-w-none"
                  >
                    <Image
                      src={activeMember.photo}
                      alt={activeMember.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Member Bio + Real Clickable Thumbnails */}
              <div className="flex h-full flex-col justify-between gap-8 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-xs font-medium uppercase tracking-widest text-brand-blue">
                      {activeMember.role}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                      {activeMember.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                      {activeMember.bio}
                    </p>
                    <div className="mt-6">
                      <PillButton href="#contact" variant="white" size="sm">
                        View More About Team
                      </PillButton>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Real Team Portrait Thumbnails */}
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3">
                  {SITE_CONFIG.team.map((member, index) => {
                    const isActive = index === selectedIndex;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        className={`group relative aspect-[3/4] overflow-hidden rounded-2xl border bg-brand-deep transition-all cursor-pointer ${
                          isActive
                            ? "border-brand-blue ring-2 ring-brand-blue/70 scale-[1.03]"
                            : "border-white/10 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {!isActive && (
                          <div className="absolute inset-0 bg-brand-black/25" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
