"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PillButton } from "@/components/ui/PillButton";
import { SITE_CONFIG } from "@/constants/site";

function parseColorLightness(bg: string): { isLight: boolean; alpha: number } | null {
  if (!bg || bg === "transparent") return null;

  // rgb(r, g, b) / rgba(r, g, b, a) / rgb(r g b / a)
  const rgbMatch = bg.match(
    /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/i
  );
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    const rawAlpha = rgbMatch[4];
    const alpha =
      rawAlpha === undefined
        ? 1
        : rawAlpha.endsWith("%")
          ? parseFloat(rawAlpha) / 100
          : Number(rawAlpha);
    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
    return { isLight: brightness > 160, alpha };
  }

  // oklch(L C H / a)
  const oklchMatch = bg.match(
    /oklch\(\s*([\d.]+%?)\s+[\d.]+\s+[\d.]+(?:\s*\/\s*([\d.]+%?))?\s*\)/i
  );
  if (oklchMatch) {
    const rawL = oklchMatch[1];
    const l = rawL.endsWith("%") ? parseFloat(rawL) / 100 : Number(rawL);
    const rawAlpha = oklchMatch[2];
    const alpha =
      rawAlpha === undefined
        ? 1
        : rawAlpha.endsWith("%")
          ? parseFloat(rawAlpha) / 100
          : Number(rawAlpha);
    return { isLight: l > 0.68, alpha };
  }

  return null;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLogoOverLight, setIsLogoOverLight] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    const detectLogoBackground = () => {
      const logoEl = logoRef.current;
      const headerEl = headerRef.current;
      if (!logoEl || !headerEl) return;

      const rect = logoEl.getBoundingClientRect();
      // Sample over the "odex" wordmark portion of the logo
      const sampleX = rect.left + rect.width * 0.65;
      const sampleY = rect.top + rect.height * 0.55;

      const elements = document.elementsFromPoint(sampleX, sampleY);
      let overLight = false;

      for (const el of elements) {
        if (headerEl.contains(el)) continue;
        const bg = window.getComputedStyle(el).backgroundColor;
        const parsed = parseColorLightness(bg);
        if (parsed && parsed.alpha >= 0.35) {
          overLight = parsed.isLight;
          break;
        }
      }

      setIsLogoOverLight((prev) => (prev === overLight ? prev : overLight));
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        detectLogoBackground();
      });
    };

    detectLogoBackground();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      <Container className="flex h-20 items-center justify-between sm:h-[86px]">
        <Link
          ref={logoRef}
          href="/"
          aria-label={SITE_CONFIG.name}
          className="pointer-events-auto relative flex items-center"
        >
          <BrandLogo
            variant="dark"
            priority
            className={`transition-opacity duration-200 ${
              isLogoOverLight ? "opacity-0" : "opacity-100"
            }`}
          />
          <BrandLogo
            variant="light"
            priority
            className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
              isLogoOverLight ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Center Floating Pill Nav — proportional 15px typography */}
        <nav className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/12 bg-brand-black/55 px-2.5 py-2 backdrop-blur-md lg:flex xl:gap-2">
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

        <div className="pointer-events-auto hidden lg:block">
          <PillButton href="/contact" variant="white" size="md">
            Start a Project
          </PillButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-brand-black/55 text-white backdrop-blur-md lg:hidden cursor-pointer"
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
            className="pointer-events-auto overflow-hidden border-t border-white/10 bg-brand-black/95 backdrop-blur-xl lg:hidden"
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
