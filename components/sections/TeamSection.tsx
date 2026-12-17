"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { UserRound } from "lucide-react";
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

        {/* Interactive Team Showcase Card */}
        <FadeUp delay={0.1}>
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#17181c] via-[#151822] to-[#112242]/70 p-6 sm:p-8 lg:p-10">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              {/* Vertical "EXPERTISE" label + Featured Member Portrait Placeholder */}
              <div className="flex items-stretch gap-4 lg:col-span-5">
                <div className="hidden items-center justify-center sm:flex">
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 text-xs font-semibold tracking-[0.28em] text-white/55 uppercase"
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
                    className={`relative mx-auto flex aspect-[4/5] w-full max-w-[280px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b lg:max-w-none ${activeMember.accent}`}
                  >
                    <UserRound className="h-24 w-24 text-white/25" />
                    <span className="mt-3 text-3xl font-bold tracking-wider text-white/80">
                      {activeMember.initials}
                    </span>
                    <span className="mt-1 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] text-white/60">
                      Photo Placeholder
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Member Bio + Clickable Thumbnails */}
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
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {activeMember.name}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65">
                      {activeMember.bio}
                    </p>
                    <div className="mt-6">
                      <PillButton href="#contact" variant="white" size="sm">
                        View More About Team
                      </PillButton>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Member Selector Thumbnails */}
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3">
                  {SITE_CONFIG.team.map((member, index) => {
                    const isActive = index === selectedIndex;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        className={`group relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-b transition-all cursor-pointer ${member.accent} ${
                          isActive
                            ? "border-brand-blue ring-2 ring-brand-blue/60 scale-[1.03]"
                            : "border-white/10 opacity-65 hover:opacity-100"
                        }`}
                      >
                        <UserRound className="h-7 w-7 text-white/35" />
                        <span className="mt-1 text-xs font-bold text-white/85">
                          {member.initials}
                        </span>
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
