"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { MessageSquare, MousePointer2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";

const automationIcons = [
  { src: "/images/bento/icon-intercom.png", alt: "Intercom" },
  { src: "/images/bento/icon-slack.png", alt: "Slack" },
  { src: "/images/bento/icon-hubspot.png", alt: "HubSpot" },
  { src: "/images/bento/icon-gmail.png", alt: "Gmail" },
];

const techRowTop = [
  "/images/bento/tech-1.png",
  "/images/bento/tech-2.png",
  "/images/bento/tech-3.png",
  "/images/bento/tech-4.png",
];

const techRowBottom = [
  "/images/bento/tech-5.png",
  "/images/bento/tech-6.png",
  "/images/bento/tech-7.png",
  "/images/bento/tech-8.png",
];

export function PossibilitiesSection() {
  const whiteCardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: whiteCardRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.25,
  });
  const mockupY = useTransform(smoothProgress, [0, 1], [14, -14]);

  return (
    <section
      id="possibilities"
      className="section-padding overflow-x-clip bg-brand-black"
    >
      <Container>
        {/* Outlined + Bold Heading */}
        <FadeUp>
          <h2 className="text-2xl font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-outline-dark block">TURNING IDEAS INTO</span>
            <span className="mt-1 block text-brand-white md:ml-24 lg:ml-40 xl:ml-48">
              DIGITAL POSSIBILITIES
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 md:ml-24 lg:ml-40 xl:ml-48">
            We bring design, technology, and innovation together to build
            meaningful digital experiences that solve real-world problems and
            help businesses grow.
          </p>
        </FadeUp>

        {/* Bento Grid */}
        <div className="mt-12 space-y-5">
          {/* Row 1: Full-width White Card matched 1-to-1 to Figma */}
          <FadeUp delay={0.05}>
            <div
              ref={whiteCardRef}
              className="relative grid overflow-hidden rounded-3xl bg-brand-white text-brand-black shadow-2xl lg:min-h-[420px] lg:grid-cols-12 xl:min-h-[460px]"
            >
              {/* Bottom-left aligned copy */}
              <div className="relative z-10 flex flex-col justify-end p-6 sm:p-10 lg:col-span-5 lg:p-12">
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  End-to-End Product Development
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-black/65 sm:text-[15px]">
                  From the first concept to the final launch, we design and
                  develop web applications, mobile apps, and digital products
                  built around real business needs.
                </p>
              </div>

              {/* Large bottom-bleeding phone mockup */}
              <div className="relative flex items-end justify-end overflow-hidden px-4 pt-2 sm:px-8 lg:col-span-7 lg:px-0 lg:pt-6">
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-72 w-72 rounded-full bg-brand-blue/15 blur-3xl" />
                <motion.div
                  style={{ y: mockupY }}
                  whileHover={{ scale: 1.015 }}
                  transition={{ duration: 0.35 }}
                  className="relative z-10 -mb-14 w-full max-w-[680px] will-change-transform sm:-mb-24 lg:-mb-32 lg:-mr-6 lg:max-w-[780px] xl:-mb-40 xl:max-w-[840px]"
                >
                  <Image
                    src="/images/bento/product-dev-mockup.png"
                    alt="End-to-End Product Development Mobile & Analytics Preview"
                    width={1200}
                    height={720}
                    unoptimized
                    className="h-auto w-full object-contain object-bottom"
                  />
                </motion.div>
              </div>
            </div>
          </FadeUp>

          {/* Row 2: Two-Column Dark Blue-Glow Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Left: Design That Makes Sense */}
            <FadeUp delay={0.1}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#162747]/70 via-[#191b22] to-[#161614] p-7 transition-colors duration-300 hover:border-brand-blue/40 sm:p-8">
                <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-brand-blue/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative mb-8 flex h-48 items-center justify-center rounded-2xl border border-white/10 bg-brand-black/40 p-4">
                  <div className="relative h-24 w-48 rounded-lg border border-dashed border-brand-blue/60 bg-brand-blue/10 p-3">
                    <span className="inline-block rounded bg-amber-400 px-2 py-0.5 text-[10px] font-semibold text-black">
                      Auto Layout
                    </span>
                    <motion.div
                      animate={{ x: [0, 26, 10, 0], y: [0, 12, -6, 0] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute right-4 bottom-3 flex items-center gap-1"
                    >
                      <MousePointer2 className="h-4 w-4 fill-brand-blue text-brand-blue" />
                      <span className="rounded bg-brand-blue px-1.5 py-0.5 text-[9px] font-medium text-white">
                        UI/UX
                      </span>
                    </motion.div>
                  </div>

                  {/* Real Figma Collaborator Avatars */}
                  <div className="absolute right-4 top-4 flex -space-x-2">
                    <Image
                      src="/images/bento/avatar-1.png"
                      alt="Designer 1"
                      width={40}
                      height={40}
                      unoptimized
                      className="h-10 w-10 rounded-full border-2 border-brand-black object-cover"
                    />
                    <Image
                      src="/images/bento/avatar-2.png"
                      alt="Designer 2"
                      width={40}
                      height={40}
                      unoptimized
                      className="h-10 w-10 rounded-full border-2 border-brand-black object-cover"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">
                    Design That Makes Sense
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                    We create intuitive UI/UX experiences that combine
                    thoughtful design, seamless interactions, and user-focused
                    functionality.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Right: Intelligence Through Automation */}
            <FadeUp delay={0.16}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1a1c22] via-[#191d28] to-[#12264d]/75 p-7 transition-colors duration-300 hover:border-brand-blue/40 sm:p-8">
                <div className="pointer-events-none absolute -bottom-16 right-8 h-48 w-64 rounded-full bg-brand-blue/30 blur-3xl" />

                <div className="relative mb-8 flex h-48 flex-col justify-center gap-4 rounded-2xl border border-white/10 bg-brand-black/40 p-5">
                  <div className="flex items-center gap-3">
                    {automationIcons.map((item) => (
                      <motion.div
                        key={item.alt}
                        whileHover={{ y: -3, scale: 1.06 }}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] p-2"
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={28}
                          height={28}
                          unoptimized
                          className="h-6 w-6 object-contain"
                        />
                      </motion.div>
                    ))}
                  </div>
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#20201d] px-4 py-3"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0 text-brand-blue" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-white/45">
                        AI Workflow Agent
                      </p>
                      <p className="truncate text-xs font-medium text-white">
                        I need a CRM integration & automated lead sync...
                      </p>
                    </div>
                  </motion.div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white">
                    Intelligence Through Automation
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                    We streamline complex operations using AI agents, smart
                    integrations, and automated pipelines that save hours every
                    single day.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Row 3: Full-width Dark Tech Stack Card with Smooth Infinite Dual Marquee */}
          <FadeUp delay={0.2}>
            <div className="relative grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#16181f] via-[#151d2e] to-[#112447]/80 p-7 transition-colors duration-300 hover:border-brand-blue/35 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="relative space-y-3.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] lg:col-span-5">
                {/* Top Marquee Row */}
                <motion.div
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="flex w-max gap-3.5 will-change-transform"
                >
                  {[...techRowTop, ...techRowTop, ...techRowTop, ...techRowTop].map(
                    (src, idx) => (
                      <div
                        key={`top-${idx}`}
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-brand-black/80 p-3 shadow-lg"
                      >
                        <Image
                          src={src}
                          alt={`Tech stack ${idx + 1}`}
                          width={32}
                          height={32}
                          unoptimized
                          className="h-7 w-7 object-contain"
                        />
                      </div>
                    )
                  )}
                </motion.div>

                {/* Bottom Reverse Marquee Row */}
                <motion.div
                  animate={{ x: ["-50%", "0%"] }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="flex w-max gap-3.5 will-change-transform"
                >
                  {[
                    ...techRowBottom,
                    ...techRowBottom,
                    ...techRowBottom,
                    ...techRowBottom,
                  ].map((src, idx) => (
                    <div
                      key={`bottom-${idx}`}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-brand-black/80 p-3 shadow-lg"
                    >
                      <Image
                        src={src}
                        alt={`Tech stack ${idx + 5}`}
                        width={32}
                        height={32}
                        unoptimized
                        className="h-7 w-7 object-contain"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="mt-8 lg:col-span-7 lg:mt-0">
                <div className="mb-5 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-blue text-xs font-bold text-white">
                    AI
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      New Integration
                    </p>
                    <p className="text-[11px] text-white/55">
                      Connect your business tools seamlessly
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Technology Built for What&apos;s Next
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/60">
                  From Next.js and TypeScript to cloud-native MERN backends and
                  AI pipelines, we choose future-proof architecture built for
                  scale.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Bottom Dual CTAs */}
        <FadeUp
          delay={0.1}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <PillButton href="#services" variant="white">
            Explore Our Services
          </PillButton>
          <PillButton href="#contact" variant="outline-dark">
            Let&apos;s Discuss Your Idea
          </PillButton>
        </FadeUp>
      </Container>
    </section>
  );
}
