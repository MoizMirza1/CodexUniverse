"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Hash,
  Mail,
  MessageSquare,
  MousePointer2,
  PenTool,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";

const techOrbitIcons = [
  { Icon: PenTool, label: "Figma" },
  { Icon: Code2, label: "Next.js" },
  { Icon: Cloud, label: "AWS" },
  { Icon: Bot, label: "OpenAI" },
  { Icon: Database, label: "MongoDB" },
  { Icon: Cpu, label: "Node.js" },
  { Icon: Workflow, label: "n8n" },
  { Icon: Globe, label: "Web" },
];

export function PossibilitiesSection() {
  return (
    <section id="possibilities" className="section-padding overflow-x-clip bg-brand-black">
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
          {/* Row 1: Full-width White Card */}
          <FadeUp delay={0.05}>
            <div className="relative grid overflow-hidden rounded-3xl bg-brand-white p-6 text-brand-black shadow-2xl sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="relative z-10 lg:col-span-5">
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                  End-to-End Product Development
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-black/65">
                  From the first concept to the final launch, we design and
                  develop web applications, mobile apps, and digital products
                  built around real business needs.
                </p>
              </div>

              {/* Interactive Mockup Placeholder (replace with Figma export anytime) */}
              <div className="relative mt-8 flex min-h-[220px] items-center justify-center lg:col-span-7 lg:mt-0">
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-brand-blue/20 blur-3xl" />

                {/* Floating Analytics Card */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20 -mr-6 hidden rounded-2xl bg-[#181815] p-4 text-white shadow-xl sm:block"
                >
                  <p className="text-[10px] text-white/50">Time Saved</p>
                  <p className="mt-1 text-lg font-bold text-white">+24.8%</p>
                  <div className="mt-2.5 flex items-end gap-1.5">
                    {[35, 50, 42, 68, 85, 100].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h * 0.28}px` }}
                        className="w-2 rounded-full bg-brand-blue"
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Phone UI Placeholder */}
                <motion.div
                  whileHover={{ y: -4, rotate: -1 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 w-52 sm:w-60 rounded-[28px] border-[5px] border-[#181815] bg-[#141412] p-4 text-white shadow-2xl"
                >
                  <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-white/20" />
                  <p className="text-[11px] text-white/55">Good Morning,</p>
                  <p className="text-sm font-semibold">Codex Studio 👋</p>
                  <div className="mt-3 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 p-3">
                    <div className="flex items-center justify-between text-[10px] text-white/80">
                      <span>Sprint Progress</span>
                      <span className="font-semibold text-white">78%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                      <div className="h-full w-[78%] rounded-full bg-white" />
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-6 rounded-lg bg-white/[0.06]" />
                    <div className="h-6 w-3/4 rounded-lg bg-white/[0.06]" />
                  </div>
                </motion.div>

                {/* Floating Task Completed Badge */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute right-1 bottom-2 z-20 flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 shadow-lg sm:static sm:-ml-6 sm:mt-24 sm:px-3.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand-blue" />
                  <div>
                    <p className="text-[11px] font-semibold text-brand-black">
                      Task Completed
                    </p>
                    <p className="text-[9px] text-brand-black/50">Just now</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </FadeUp>

          {/* Row 2: Two-Column Dark Blue-Glow Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Left: Design That Makes Sense */}
            <FadeUp delay={0.1}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#162747]/70 via-[#191b22] to-[#161614] p-7 sm:p-8">
                <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-brand-blue/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                {/* Figma Canvas Visual Placeholder */}
                <div className="relative mb-8 flex h-44 items-center justify-center rounded-2xl border border-white/10 bg-brand-black/40 p-4">
                  <div className="relative h-24 w-48 rounded-lg border border-dashed border-brand-blue/60 bg-brand-blue/10 p-3">
                    <span className="inline-block rounded bg-amber-400 px-2 py-0.5 text-[10px] font-semibold text-black">
                      Auto Layout
                    </span>
                    <motion.div
                      animate={{ x: [0, 26, 10, 0], y: [0, 12, -6, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute right-4 bottom-3 flex items-center gap-1"
                    >
                      <MousePointer2 className="h-4 w-4 fill-brand-blue text-brand-blue" />
                      <span className="rounded bg-brand-blue px-1.5 py-0.5 text-[9px] font-medium text-white">
                        UI/UX
                      </span>
                    </motion.div>
                  </div>

                  {/* Floating collaborator avatars */}
                  <div className="absolute right-4 top-4 flex -space-x-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-black bg-purple-500 text-[10px] font-bold text-white">
                      AK
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-black bg-amber-500 text-[10px] font-bold text-black">
                      MR
                    </span>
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
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1a1c22] via-[#191d28] to-[#12264d]/75 p-7 sm:p-8">
                <div className="pointer-events-none absolute -bottom-16 right-8 h-48 w-64 rounded-full bg-brand-blue/30 blur-3xl" />

                {/* Automation Workflow Visual Placeholder */}
                <div className="relative mb-8 flex h-44 flex-col justify-center gap-4 rounded-2xl border border-white/10 bg-brand-black/40 p-5">
                  <div className="flex items-center gap-3">
                    {[Hash, Workflow, Mail, Sparkles].map((Icon, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -3, scale: 1.06 }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/85"
                      >
                        <Icon className="h-4 w-4 text-brand-blue" />
                      </motion.div>
                    ))}
                  </div>
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#20201d] px-4 py-3"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0 text-brand-blue" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-white/45">AI Workflow Agent</p>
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

          {/* Row 3: Full-width Dark Tech Stack Card */}
          <FadeUp delay={0.2}>
            <div className="relative grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#16181f] via-[#151d2e] to-[#112447]/80 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-8">
              {/* Orbiting Tech Stack Visual */}
              <div className="relative flex flex-wrap items-center gap-3 lg:col-span-5">
                {techOrbitIcons.map(({ Icon, label }, idx) => (
                  <motion.div
                    key={label}
                    animate={{ y: [0, idx % 2 === 0 ? -5 : 5, 0] }}
                    transition={{
                      duration: 3.5 + idx * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-brand-black/75 shadow-lg"
                    title={label}
                  >
                    <Icon className="h-5 w-5 text-white/85" />
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 lg:col-span-7 lg:mt-0">
                <div className="mb-5 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-blue text-xs font-bold text-white">
                    AI
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      New Integration Ready
                    </p>
                    <p className="text-[11px] text-white/55">
                      Connect your stack with zero friction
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
        <FadeUp delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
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
