"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";

const automationIcons = [
  { src: "/images/bento/icon-intercom.png", alt: "Intercom" },
  { src: "/images/bento/icon-slack.png", alt: "Slack" },
  { src: "/images/bento/icon-hubspot.png", alt: "HubSpot" },
  { src: "/images/bento/icon-gmail.png", alt: "Gmail" },
];

const crmCards = [
  {
    id: "crm-1",
    name: "Alena Rossie",
    message: "I need a CRM integration to sync leads...",
    avatar: "/images/bento/avatar-alena.png",
  },
  {
    id: "crm-2",
    name: "Sarah Jenkins",
    message: "Can we automate WhatsApp follow-ups?",
    avatar: "/images/bento/avatar-1.png",
  },
  {
    id: "crm-3",
    name: "David Park",
    message: "HubSpot + Slack AI workflow is live!",
    avatar: "/images/bento/avatar-2.png",
  },
];

const integrationCards = [
  {
    id: "int-1",
    title: "New integration",
    subtitle: "Connect your business tools seamlessly.",
    icons: [
      "/images/bento/tech-4.png",
      "/images/bento/tech-1.png",
      "/images/bento/tech-2.png",
    ],
  },
  {
    id: "int-2",
    title: "AI Pipeline Live",
    subtitle: "Automate lead scoring & instant replies.",
    icons: [
      "/images/bento/icon-slack.png",
      "/images/bento/icon-hubspot.png",
      "/images/bento/icon-gmail.png",
    ],
  },
  {
    id: "int-3",
    title: "Cloud Sync Ready",
    subtitle: "Zero-downtime CI/CD & scalable APIs.",
    icons: [
      "/images/bento/tech-2.png",
      "/images/bento/tech-3.png",
      "/images/bento/tech-5.png",
    ],
  },
];

const outerRingIcons = [
  "/images/bento/tech-1.png",
  "/images/bento/tech-5.png",
  "/images/bento/tech-6.png",
  "/images/bento/tech-7.png",
  "/images/bento/tech-8.png",
  "/images/bento/tech-3.png",
  "/images/bento/tech-2.png",
  "/images/bento/tech-4.png",
  "/images/bento/icon-slack.png",
  "/images/bento/icon-hubspot.png",
  "/images/bento/icon-gmail.png",
  "/images/bento/icon-intercom.png",
  "/images/bento/tech-1.png",
  "/images/bento/tech-5.png",
  "/images/bento/tech-7.png",
  "/images/bento/tech-8.png",
];

const innerRingIcons = [
  "/images/bento/icon-intercom.png",
  "/images/bento/tech-2.png",
  "/images/bento/tech-3.png",
  "/images/bento/icon-slack.png",
  "/images/bento/tech-4.png",
  "/images/bento/tech-6.png",
  "/images/bento/icon-hubspot.png",
  "/images/bento/tech-1.png",
  "/images/bento/icon-gmail.png",
  "/images/bento/tech-5.png",
];

function CursorPointerSvg() {
  return (
    <svg
      width="16"
      height="18"
      viewBox="0 0 16 18"
      fill="none"
      className="drop-shadow-md"
    >
      <path
        d="M1.5 1.5L6.5 15.5L9 9.5L14.5 7.5L1.5 1.5Z"
        fill="#111110"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

  // Interactive stacked swipe decks (CRM + New Integration)
  const [crmIndex, setCrmIndex] = useState(0);
  const [crmPaused, setCrmPaused] = useState(false);
  const crmTouchX = useRef<number | null>(null);

  const [intIndex, setIntIndex] = useState(0);
  const [intPaused, setIntPaused] = useState(false);
  const intTouchX = useRef<number | null>(null);

  useEffect(() => {
    if (crmPaused) return;
    const id = setInterval(
      () => setCrmIndex((prev) => (prev + 1) % crmCards.length),
      3800
    );
    return () => clearInterval(id);
  }, [crmPaused]);

  useEffect(() => {
    if (intPaused) return;
    const id = setInterval(
      () => setIntIndex((prev) => (prev + 1) % integrationCards.length),
      4200
    );
    return () => clearInterval(id);
  }, [intPaused]);

  const activeCrm = crmCards[crmIndex];
  const activeIntegration = integrationCards[intIndex];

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
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-base md:ml-24 lg:ml-40 xl:ml-48">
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
              <div className="relative z-10 flex flex-col justify-end p-5 sm:p-10 lg:col-span-5 lg:p-12">
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  End-to-End Product Development
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-brand-black/75 sm:text-base">
                  From the first concept to the final launch, we design and
                  develop web applications, mobile apps, and digital products
                  built around real business needs.
                </p>
              </div>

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
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="h-auto w-full object-contain object-bottom"
                  />
                </motion.div>
              </div>
            </div>
          </FadeUp>

          {/* Row 2: Two-Column Dark Blue-Glow Cards (1-to-1 Figma) */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Left Card: Design That Makes Sense */}
            <FadeUp delay={0.1}>
              <div className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#171715] p-7 transition-colors duration-300 hover:border-brand-blue/45 sm:min-h-[460px] sm:p-10">
                {/* Top rim highlight & Symmetric Blue Radial Glow (centered behind wireframe, zero hard edges) */}
                <div className="pointer-events-none absolute inset-x-12 top-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_34%,rgba(22,119,255,0.42)_0%,rgba(22,119,255,0.22)_38%,rgba(22,119,255,0.06)_64%,transparent_84%)]"
                />

                {/* Interactive Figma Canvas Frame + Live Multiplayer Cursors + 3D Avatars */}
                <div className="relative z-10 flex h-56 items-center justify-center sm:h-60">
                  {/* Figma Selection Box with 4 corner resize handles */}
                  <div className="relative h-44 w-[76%] max-w-[380px] border border-sky-400/60 bg-white/[0.03] p-3.5 backdrop-blur-[2px] sm:h-48 sm:p-4">
                    {/* 4 Corner Handles */}
                    <span className="absolute -left-1.5 -top-1.5 h-3 w-3 border border-sky-300 bg-sky-200" />
                    <span className="absolute -right-1.5 -top-1.5 h-3 w-3 border border-sky-300 bg-sky-200" />
                    <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border border-sky-300 bg-sky-200" />
                    <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border border-sky-300 bg-sky-200" />

                    {/* Subtle Inner Wireframe Blocks (top bar + 2 content blocks) */}
                    <div className="flex h-full flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="h-5 w-3/4 rounded-full bg-white/[0.06]" />
                        <div className="h-5 w-5 rounded-full bg-white/[0.06]" />
                      </div>
                      <div className="grid flex-1 grid-cols-12 gap-3">
                        <div className="col-span-7 rounded-xl bg-white/[0.06]" />
                        <div className="col-span-5 rounded-xl bg-white/[0.06]" />
                      </div>
                    </div>

                    {/* Animated Cursor 1: Mark Jeffery (Amber) */}
                    <motion.div
                      animate={{
                        x: [0, 34, 14, 0],
                        y: [0, -14, 10, 0],
                      }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute left-8 top-14 z-20 will-change-transform"
                    >
                      <CursorPointerSvg />
                      <span className="ml-2 -mt-1 inline-block rounded-full bg-[#FBBF24] px-3.5 py-1 text-[11px] font-semibold text-brand-black shadow-lg">
                        Mark Jeffery
                      </span>
                    </motion.div>

                    {/* Animated Cursor 2: Alexa Johnson (Purple) */}
                    <motion.div
                      animate={{
                        x: [0, -28, -8, 0],
                        y: [0, -18, 6, 0],
                      }}
                      transition={{
                        duration: 6.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.6,
                      }}
                      className="absolute -bottom-3 right-3 z-20 will-change-transform"
                    >
                      <CursorPointerSvg />
                      <span className="ml-2 -mt-1 inline-block rounded-full bg-[#9333EA] px-3.5 py-1 text-[11px] font-semibold text-white shadow-lg">
                        Alexa Johnson
                      </span>
                    </motion.div>
                  </div>

                  {/* Floating Large 3D Collaborator Avatars on Right */}
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -right-2 top-3 z-20 h-16 w-16 overflow-hidden rounded-full border-2 border-purple-300/40 bg-[#9B5DE5] shadow-xl sm:-right-4 sm:top-4 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                  >
                    <Image
                      src="/images/bento/avatar-1.png"
                      alt="Designer avatar"
                      width={96}
                      height={96}
                      sizes="96px"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{
                      duration: 5.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -right-4 top-16 z-20 h-16 w-16 overflow-hidden rounded-full border-2 border-amber-200/40 bg-[#F9C784] shadow-xl sm:-right-8 sm:top-20 sm:h-20 sm:w-20 lg:-right-10 lg:h-24 lg:w-24"
                  >
                    <Image
                      src="/images/bento/avatar-2.png"
                      alt="Product designer avatar"
                      width={96}
                      height={96}
                      sizes="96px"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </div>

                {/* Bottom Copy */}
                <div className="relative z-10 mt-6">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[32px]">
                    Design That Makes Sense
                  </h3>
                  <p className="mt-3 max-w-lg text-base font-light leading-[1.48] text-white/80 sm:text-lg lg:text-[19px]">
                    We create intuitive UI/UX experiences that combine
                    thoughtful design, seamless interactions, and user-focused
                    functionality.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Right Card: Intelligence Through Automation */}
            <FadeUp delay={0.16}>
              <div className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#171715] p-7 transition-colors duration-300 hover:border-brand-blue/45 sm:min-h-[460px] sm:p-10">
                {/* Figma Blue Eclipse Glow (bottom-center wash with small dark margin on left) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 left-1/2 w-[135%] max-w-[880px] -translate-x-[44%] opacity-90 select-none"
                >
                  <Image
                    src="/images/bento/bento-eclipse.png"
                    alt=""
                    width={773}
                    height={486}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full object-contain"
                  />
                </div>

                {/* App Icons + Tilted 3-Layer Stacked CRM Notification Deck */}
                <div className="relative z-10 flex min-h-[210px] flex-col justify-center gap-5 sm:h-60 sm:flex-row sm:items-center sm:gap-4">
                  {/* Row of 4 App Squircle Icons */}
                  <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                    {automationIcons.map((item, idx) => (
                      <motion.div
                        key={item.alt}
                        animate={{ y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                        transition={{
                          duration: 3.6 + idx * 0.35,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#232320] p-2.5 shadow-lg sm:h-14 sm:w-14 lg:h-16 lg:w-16 lg:p-3"
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={36}
                          height={36}
                          sizes="36px"
                          className="h-7 w-7 object-contain sm:h-8 sm:w-8 lg:h-9 lg:w-9"
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Interactive Swipeable 3-Layer Stacked CRM Notification Deck */}
                  <div
                    onMouseEnter={() => setCrmPaused(true)}
                    onMouseLeave={() => setCrmPaused(false)}
                    onClick={() =>
                      setCrmIndex((prev) => (prev + 1) % crmCards.length)
                    }
                    onTouchStart={(e) => {
                      crmTouchX.current = e.touches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                      const startX = crmTouchX.current;
                      const endX = e.changedTouches[0]?.clientX;
                      crmTouchX.current = null;
                      if (startX == null || endX == null) return;
                      const dx = endX - startX;
                      if (Math.abs(dx) > 32) {
                        setCrmIndex((prev) =>
                          dx < 0
                            ? (prev + 1) % crmCards.length
                            : (prev - 1 + crmCards.length) % crmCards.length
                        );
                      }
                    }}
                    title="Click or swipe to switch"
                    className="relative w-full shrink-0 cursor-pointer select-none touch-pan-y sm:-mr-20 sm:ml-auto sm:w-[340px] sm:-rotate-[5deg] lg:-mr-24 lg:w-[380px]"
                  >
                    {/* Back layer 2 */}
                    <div className="pointer-events-none absolute -top-4 left-5 right-0 h-20 rounded-2xl border border-white/[0.08] bg-[#21211e]/75" />
                    {/* Back layer 1 */}
                    <div className="pointer-events-none absolute -top-2 left-2.5 right-0 h-20 rounded-2xl border border-white/[0.1] bg-[#262623]/88" />
                    {/* Front Active Notification Card */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCrm.id}
                        initial={{ opacity: 0, y: -10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -36, scale: 0.94 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="relative flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#2d2d29]/95 px-4 py-4 shadow-2xl backdrop-blur-md sm:gap-4 sm:px-5 sm:py-5"
                      >
                        <Image
                          src={activeCrm.avatar}
                          alt={activeCrm.name}
                          width={56}
                          height={56}
                          sizes="56px"
                          className="h-11 w-11 shrink-0 rounded-full border border-white/20 object-cover sm:h-13 sm:w-13 lg:h-14 lg:w-14"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-white/65 sm:text-sm">
                            {activeCrm.name}
                          </p>
                          <p className="truncate text-sm font-semibold text-white sm:text-base lg:text-lg">
                            {activeCrm.message}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Bottom Copy */}
                <div className="relative z-10 mt-6">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[32px]">
                    Intelligence Through Automation
                  </h3>
                  <p className="mt-3 max-w-lg text-base font-light leading-[1.48] text-white/80 sm:text-lg lg:text-[19px]">
                    We streamline complex operations using AI agents, smart
                    integrations, and automated pipelines that save hours every
                    single day.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Row 3: Full-width Dark Card — Rotating Concentric Orbital Wheel + Tilted Integration Card */}
          <FadeUp delay={0.2}>
            <div className="relative grid min-h-[380px] overflow-hidden rounded-3xl border border-white/10 bg-[#171715] transition-colors duration-300 hover:border-brand-blue/40 sm:min-h-[420px] lg:min-h-[460px] lg:grid-cols-12">
              {/* Top subtle highlight & Figma Blue Eclipse bottom-right glow */}
              <div className="pointer-events-none absolute inset-x-24 top-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-12 w-[780px] max-w-full opacity-80 select-none"
              >
                <Image
                  src="/images/bento/bento-eclipse.png"
                  alt=""
                  width={773}
                  height={486}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="h-auto w-full object-contain"
                />
              </div>

              {/* Left: Large Bold Concentric Dual Orbital Wheel (Figma 1-to-1 scale) */}
              <div className="relative h-[300px] overflow-hidden sm:h-[360px] lg:col-span-5 lg:h-auto lg:min-h-[460px]">
                {/* Single Shared Concentric Pivot anchored near bottom-left */}
                <div className="pointer-events-none absolute -bottom-2 left-8 h-0 w-0 scale-[0.68] sm:-bottom-2 sm:left-12 sm:scale-[0.82] lg:bottom-0 lg:left-14 lg:scale-100">
                  {/* Outer Ring (16 large radially-tilted tiles rotating clockwise) */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 62,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute left-0 top-0 h-0 w-0 will-change-transform"
                  >
                    {outerRingIcons.map((src, i) => {
                      const angle = (i / outerRingIcons.length) * 360;
                      return (
                        <div
                          key={`outer-${i}`}
                          style={{
                            transform: `rotate(${angle}deg) translateY(-355px)`,
                          }}
                          className="absolute left-0 top-0 -ml-[51px] -mt-[51px] flex h-[102px] w-[102px] items-center justify-center rounded-[22px] border border-white/[0.08] bg-[#242422] p-4 shadow-[0_14px_32px_rgba(0,0,0,0.48)]"
                        >
                          <Image
                            src={src}
                            alt={`Tech ${i + 1}`}
                            width={56}
                            height={56}
                            sizes="56px"
                            className="h-14 w-14 object-contain"
                          />
                        </div>
                      );
                    })}
                  </motion.div>

                  {/* Inner Ring (10 large radially-tilted tiles rotating counter-clockwise) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 44,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute left-0 top-0 h-0 w-0 will-change-transform"
                  >
                    {innerRingIcons.map((src, i) => {
                      const angle = (i / innerRingIcons.length) * 360;
                      return (
                        <div
                          key={`inner-${i}`}
                          style={{
                            transform: `rotate(${angle}deg) translateY(-225px)`,
                          }}
                          className="absolute left-0 top-0 -ml-[48px] -mt-[48px] flex h-[96px] w-[96px] items-center justify-center rounded-[20px] border border-white/[0.08] bg-[#262624] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.42)]"
                        >
                          <Image
                            src={src}
                            alt={`Inner tech ${i + 1}`}
                            width={52}
                            height={52}
                            sizes="52px"
                            className="h-[52px] w-[52px] object-contain"
                          />
                        </div>
                      );
                    })}
                  </motion.div>
                </div>
              </div>

              {/* Right: Tilted "New integration" Floating Pill + Large Copy */}
              <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:py-12 lg:pb-14 lg:pl-2 lg:pr-12">
                {/* Interactive Swipeable Stacked "New integration" Deck */}
                <div
                  onMouseEnter={() => setIntPaused(true)}
                  onMouseLeave={() => setIntPaused(false)}
                  onClick={() =>
                    setIntIndex((prev) => (prev + 1) % integrationCards.length)
                  }
                  onTouchStart={(e) => {
                    intTouchX.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    const startX = intTouchX.current;
                    const endX = e.changedTouches[0]?.clientX;
                    intTouchX.current = null;
                    if (startX == null || endX == null) return;
                    const dx = endX - startX;
                    if (Math.abs(dx) > 32) {
                      setIntIndex((prev) =>
                        dx < 0
                          ? (prev + 1) % integrationCards.length
                          : (prev - 1 + integrationCards.length) %
                            integrationCards.length
                      );
                    }
                  }}
                  title="Click or swipe to switch"
                  className="relative mb-10 max-w-full cursor-pointer select-none touch-pan-y sm:ml-auto sm:-mr-16 sm:-rotate-[4.5deg] lg:-mr-20"
                >
                  {/* Subtle stacked back layers */}
                  <div className="pointer-events-none absolute -top-3.5 left-5 right-3 h-24 rounded-[22px] border border-white/[0.06] bg-[#22221f]/70" />
                  <div className="pointer-events-none absolute -top-1.5 left-2.5 right-1.5 h-24 rounded-[22px] border border-white/[0.08] bg-[#262623]/85" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIntegration.id}
                      initial={{ opacity: 0, y: -10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -36, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex flex-wrap items-center gap-4 rounded-[22px] border border-white/15 bg-[#2a2a27]/95 px-5 py-4 shadow-2xl backdrop-blur-md sm:flex-nowrap sm:gap-5 sm:px-6 sm:py-5 lg:px-7 lg:py-6"
                    >
                      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                        {activeIntegration.icons.map((src, idx) => (
                          <div
                            key={`${activeIntegration.id}-${idx}`}
                            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-2 shadow-sm sm:h-16 sm:w-16 sm:p-2.5 lg:h-[70px] lg:w-[70px] lg:p-3"
                          >
                            <Image
                              src={src}
                              alt={`Integration ${idx + 1}`}
                              width={42}
                              height={42}
                              sizes="42px"
                              className="h-7 w-7 object-contain sm:h-9 sm:w-9 lg:h-10 lg:w-10"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="min-w-0 pr-4 sm:pr-8">
                        <p className="text-base font-bold text-white sm:text-xl lg:text-[22px]">
                          {activeIntegration.title}
                        </p>
                        <p className="mt-1 text-sm text-white/75 sm:text-base lg:text-[17px]">
                          {activeIntegration.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-auto">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px] xl:text-[38px]">
                    Technology Built for What&apos;s Next
                  </h3>
                  <p className="mt-3.5 max-w-2xl text-base font-light leading-[1.48] text-white/80 sm:text-lg lg:text-[20px] xl:text-[22px]">
                    From the first concept to the final launch, we design and
                    develop web applications, mobile apps, and digital products
                    built around real business needs.
                  </p>
                </div>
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
