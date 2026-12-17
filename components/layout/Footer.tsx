import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG, SOCIAL_LINKS, WHATSAPP_CONFIG } from "@/constants/site";

export function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, "")}`;

  return (
    <footer className="border-t border-white/10 bg-[#121210] pt-16 pb-10">
      <Container>
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label={SITE_CONFIG.name} className="inline-flex">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/65">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/80 transition-colors hover:border-brand-blue hover:bg-brand-blue/15 hover:text-white"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-blue"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/45">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/45">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {SITE_CONFIG.services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/45">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Start a Project
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  +92 330 1270144
                </a>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>&copy; 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
