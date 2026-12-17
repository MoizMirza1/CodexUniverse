import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProductsShowcase } from "@/components/sections/ProductsShowcase";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Products & Labs",
  description:
    "Explore Codex Universe's in-house SaaS platforms, AI & WhatsApp automation tools, and production Next.js starter kits.",
};

export default function ProductsPage() {
  return (
    <div className="bg-brand-black">
      <section className="relative overflow-x-clip pb-16 pt-32 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/20 blur-[110px]"
        />

        <Container className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
            Codex Labs
          </span>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-outline-dark block">PROPRIETARY</span>
            <span className="mt-1 block text-white">PRODUCTS &amp; TOOLS</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            Alongside custom client work, we build in-house SaaS products, AI
            automation engines, and engineering accelerators designed to launch
            businesses faster.
          </p>

          <div className="mt-12">
            <ProductsShowcase />
          </div>
        </Container>
      </section>

      <CtaSection />
    </div>
  );
}
