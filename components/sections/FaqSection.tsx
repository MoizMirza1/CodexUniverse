"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(SITE_CONFIG.faqs[0].id);

  return (
    <section id="faqs" className="section-padding overflow-x-clip bg-brand-black">
      <Container>
        {/* Top Row: FAQS Heading + Dual CTAs */}
        <FadeUp className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="text-4xl font-bold uppercase tracking-tight text-brand-white sm:text-6xl">
            FAQS
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href="#services" variant="white" size="sm">
              Explore All Services
            </PillButton>
            <PillButton href="#contact" variant="outline-dark" size="sm">
              Discuss Your Project
            </PillButton>
          </div>
        </FadeUp>

        {/* 2-Column FAQ Layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <FadeUp delay={0.08} className="lg:col-span-4">
            <p className="text-2xl leading-snug text-white/80 sm:text-3xl">
              <span className="font-light">Everything </span>
              <span className="font-bold text-white">
                You Might Want To Know.
              </span>
            </p>
          </FadeUp>

          <div className="space-y-3 lg:col-span-8">
            {SITE_CONFIG.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-brand-blue bg-brand-blue text-white shadow-[0_12px_40px_rgba(22,119,255,0.28)]"
                      : "border-white/[0.08] bg-[#1e1e1b] text-white hover:border-white/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="text-[15px] font-semibold sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                        isOpen
                          ? "bg-white text-brand-blue"
                          : "bg-brand-blue text-white"
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-5 pb-5 text-sm leading-relaxed text-white/90 sm:px-6 sm:pb-6 sm:text-base">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
