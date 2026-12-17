"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { WHATSAPP_CONFIG } from "@/constants/site";

type ProductCategory = "All" | "AI & Automation" | "SaaS Platforms" | "Starter Kits";

interface AgencyProduct {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, "All">;
  status: "Live" | "Beta" | "Coming Soon";
  description: string;
  image: string;
  highlights: string[];
  stack: string[];
}

const CATEGORIES: ProductCategory[] = [
  "All",
  "AI & Automation",
  "SaaS Platforms",
  "Starter Kits",
];

const PRODUCTS: AgencyProduct[] = [
  {
    id: "codexflow-ai",
    name: "CodexFlow AI",
    tagline: "Meta WhatsApp & CRM Lead Automation Engine",
    category: "AI & Automation",
    status: "Beta",
    description:
      "Capture website inquiries, qualify leads automatically with AI, and sync conversations straight into Meta Business Suite and your CRM.",
    image: "/images/bento/product-dev-mockup.png",
    highlights: [
      "Instant WhatsApp Business auto-qualification",
      "n8n & HubSpot / Slack webhook pipelines",
      "Real-time lead analytics dashboard",
    ],
    stack: ["Next.js", "OpenAI", "n8n", "Meta API"],
  },
  {
    id: "recruitiq",
    name: "RecruitIQ",
    tagline: "Smart Hiring & Candidate Pipeline Platform",
    category: "SaaS Platforms",
    status: "Live",
    description:
      "End-to-end recruitment platform with AI resume scoring, automated interview scheduling, and collaborative hiring scorecards.",
    image: "/images/projects/project-1-jasco.png",
    highlights: [
      "AI-assisted candidate shortlisting",
      "Multi-stage Kanban hiring pipelines",
      "Automated email & WhatsApp reminders",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Node.js"],
  },
  {
    id: "datapulse-bi",
    name: "DataPulse BI",
    tagline: "Unified Agency & SaaS Telemetry Dashboard",
    category: "SaaS Platforms",
    status: "Beta",
    description:
      "Monitor revenue, traffic, conversion funnels, and client KPIs in one dark-mode executive command center.",
    image: "/images/projects/project-3-dashboard.png",
    highlights: [
      "Live KPI widgets & cohort reporting",
      "Multi-tenant client portal access",
      "Exportable weekly PDF briefs",
    ],
    stack: ["Next.js", "Tailwind", "PostgreSQL", "Charts"],
  },
  {
    id: "launchkit-next",
    name: "Codex LaunchKit",
    tagline: "Production Next.js + MERN Accelerator",
    category: "Starter Kits",
    status: "Coming Soon",
    description:
      "Our battle-tested agency boilerplate with auth, role-based dashboards, SEO, Framer Motion presets, and Vercel-ready CI/CD.",
    image: "/images/projects/project-2-enterprise.png",
    highlights: [
      "Clean App Router + TypeScript architecture",
      "Pre-built UI primitives & dark design tokens",
      "Zero-config SEO, sitemap & Meta tracking",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind v4"],
  },
  {
    id: "metasync-crm",
    name: "MetaSync Bot",
    tagline: "24/7 WhatsApp & Instagram Auto-Responder",
    category: "AI & Automation",
    status: "Live",
    description:
      "Instant AI replies for Instagram DMs, Facebook Messenger, and WhatsApp Business inquiries with smart handoff to your sales team.",
    image: "/images/projects/project-1-jasco.png",
    highlights: [
      "Unified Meta Business Suite inbox sync",
      "Instant quote & appointment booking flows",
      "Custom brand tone training",
    ],
    stack: ["Meta API", "WhatsApp", "n8n"],
  },
  {
    id: "ui-motion-kit",
    name: "Codex UI Kit",
    tagline: "Dark Agency Figma + Framer Motion Blocks",
    category: "Starter Kits",
    status: "Coming Soon",
    description:
      "50+ dark-mode SaaS & agency sections crafted in Figma and coded in Tailwind CSS + Framer Motion for rapid shipping.",
    image: "/images/projects/project-3-dashboard.png",
    highlights: [
      "100% responsive 320px to 4K layouts",
      "Copy-paste TypeScript + Tailwind components",
      "GPU-accelerated parallax & micro-interactions",
    ],
    stack: ["Figma", "Tailwind v4", "Framer Motion"],
  },
];

const statusStyles: Record<AgencyProduct["status"], string> = {
  Live: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  Beta: "border-brand-blue/45 bg-brand-blue/20 text-sky-300",
  "Coming Soon": "border-white/20 bg-white/[0.06] text-white/75",
};

export function ProductsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const cleanPhone = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, "");

  return (
    <div className="space-y-12">
      {/* Flagship Spotlight Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-brand-blue/35 bg-gradient-to-br from-[#162747]/70 via-[#15171d] to-[#131311] p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-blue/35 blur-[95px]"
        />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/40 bg-brand-blue/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              Flagship Product
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              CodexFlow AI — Automate Leads From Click to Close.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75 sm:text-base">
              Built in-house by Codex Universe to connect your website, WhatsApp
              Business, Meta Business Suite, and CRM into one intelligent
              conversion engine.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <PillButton href="/contact" variant="white" size="md">
                Request Live Demo
              </PillButton>
              <PillButton
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  "Hi Codex Universe! I'd like a demo of CodexFlow AI."
                )}`}
                variant="outline-dark"
                size="md"
              >
                Chat on WhatsApp
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-brand-white p-4 shadow-2xl">
              <Image
                src="/images/bento/product-dev-mockup.png"
                alt="CodexFlow AI Dashboard Preview"
                width={900}
                height={520}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className="relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer"
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeProductCategory"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-brand-blue"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    isSelected
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {category}
                </span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-medium text-white/50">
          <Layers className="h-4 w-4 text-brand-blue" />
          Showing {filtered.length} product{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* Filtered Product Cards Grid — Compact 3-Column Layout */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((product) => {
            const demoUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
              `Hi Codex Universe! I'm interested in ${product.name}.`
            )}`;
            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151513] transition-colors duration-300 hover:border-brand-blue/50"
              >
                {/* Visual Preview */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#111110]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#151513]" />

                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-brand-black/75 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                      {product.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
                        statusStyles[product.status]
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                </div>

                {/* Compact Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-brand-blue sm:text-sm">
                      {product.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {product.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-white/80 sm:text-[13px]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack Pills + Action */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-brand-blue sm:text-sm"
                    >
                      <span>Get Access</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
