"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PillButton } from "@/components/ui/PillButton";
import { SITE_CONFIG } from "@/constants/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-brand-black/95 lg:bg-brand-black/80 lg:backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between sm:h-[86px]">
        <Link href="/" aria-label={SITE_CONFIG.name} className="flex items-center">
          <BrandLogo variant="dark" priority />
        </Link>

        {/* Center Floating Pill Nav — proportional 15px typography */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-2 backdrop-blur-md lg:flex xl:gap-2">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              item.href !== "/" &&
              !item.href.startsWith("/#") &&
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors xl:px-5 xl:text-[15px] ${
                  isActive
                    ? "bg-white/12 text-white"
                    : "text-white/75 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <PillButton href="/contact" variant="white" size="md">
            Start a Project
          </PillButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-brand-black/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex flex-col gap-2 py-5">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-white/80 hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3" onClick={() => setMobileOpen(false)}>
                <PillButton
                  href="/contact"
                  variant="white"
                  size="md"
                  className="w-full justify-between"
                >
                  Start a Project
                </PillButton>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
