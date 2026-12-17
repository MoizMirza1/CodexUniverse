import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-black py-10">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <Link href="/" aria-label={SITE_CONFIG.name}>
          <BrandLogo variant="dark" />
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {SITE_CONFIG.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-white/45">
          &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
