import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { SITE_CONFIG } from "@/constants/site";

const COMPANY_LINKS = [
  { label: "Our Services", href: "/services" },
  { label: "Our Products", href: "/products" },
  { label: "Case Studies", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const FOOTER_SERVICES = [
  "Mobile App Development",
  "AI-Powered Web Applications",
  "E-Commerce Development",
  "Website Development",
  "AI & Automation",
  "UI/UX Designing",
  "QA Engineering",
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C7.97 9.76 8.43 9.27 8.43 8.65C8.42 8.02 7.97 7.54 7.24 7.54C6.51 7.54 6.04 8.02 6.04 8.65C6.04 9.27 6.5 9.76 7.22 9.76H7.23ZM17.88 17.34V13.52C17.88 11.47 16.79 10.52 15.33 10.52C14.15 10.52 13.63 11.17 13.33 11.62V10.67H11.11C11.14 11.3 11.11 17.34 11.11 17.34H13.33V13.62C13.33 13.42 13.34 13.22 13.4 13.08C13.56 12.68 13.93 12.27 14.55 12.27C15.35 12.27 15.67 12.88 15.67 13.78V17.34H17.88Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M13.6 21V12.8H16.35L16.76 9.6H13.6V7.56C13.6 6.63 13.86 6 15.18 6H16.87V3.14C16.58 3.1 15.57 3 14.4 3C11.96 3 10.29 4.49 10.29 7.23V9.6H7.53V12.8H10.29V21H13.6Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M7.8 3H16.2C18.85 3 21 5.15 21 7.8V16.2C21 18.85 18.85 21 16.2 21H7.8C5.15 21 3 18.85 3 16.2V7.8C3 5.15 5.15 3 7.8 3ZM12 7.6A4.4 4.4 0 1 0 12 16.4A4.4 4.4 0 0 0 12 7.6ZM12 9.4A2.6 2.6 0 1 1 12 14.6A2.6 2.6 0 0 1 12 9.4ZM16.75 6.2A1.05 1.05 0 1 0 16.75 8.3A1.05 1.05 0 0 0 16.75 6.2Z" />
    </svg>
  );
}

function XTwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M18.244 3H21.308L14.614 10.651L22.488 21.06H16.322L11.493 14.746L5.967 21.06H2.901L10.061 12.876L2.507 3H8.83L13.195 8.771L18.244 3ZM17.169 19.226H18.867L7.908 4.738H6.086L17.169 19.226Z" />
    </svg>
  );
}

const FOOTER_SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/codexuniverse",
    icon: LinkedInIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/codexuniverse",
    icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/codexuniverse",
    icon: InstagramIcon,
  },
  {
    name: "Twitter",
    href: "https://x.com/codexuniverse",
    icon: XTwitterIcon,
  },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#121210] pt-14 sm:pt-20">
      <Container>
        {/* Row 1: Pure-White Codex Logo + Right-Aligned Mission Statement */}
        <div className="grid items-center gap-6 border-b border-white/[0.08] pb-10 sm:pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Link href="/" aria-label={SITE_CONFIG.name} className="inline-flex">
              <Image
                src="/images/brand/codex-white.svg"
                alt={SITE_CONFIG.name}
                width={274}
                height={83}
                unoptimized
                className="h-11 w-auto object-contain sm:h-14 lg:h-16"
              />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-[15px]">
              We Design, Develop, And Deliver Innovative Digital Solutions — From
              AI-Powered Applications To Seamless Web Experiences — Helping
              Businesses Turn Ideas Into Reality.
            </p>
          </div>
        </div>

        {/* Row 2: 4-Column Main Footer Grid */}
        <div className="grid gap-10 border-b border-white/[0.08] py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white/45 sm:text-[15px]">
              Company
            </h3>
            <ul className="mt-5 space-y-3.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-light text-white/85 transition-colors hover:text-white sm:text-[15px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-white/45 sm:text-[15px]">
              Services
            </h3>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_SERVICES.map((title) => (
                <li key={title}>
                  <Link
                    href="/services"
                    className="text-sm font-light text-white/85 transition-colors hover:text-white sm:text-[15px]"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Get In Touch */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-white/45 sm:text-[15px]">
              Get In Touch
            </h3>
            <p className="mt-5 max-w-[290px] text-sm font-light leading-relaxed text-white/85 sm:text-[15px]">
              Have A Project In Mind? Let&apos;s Create Something Meaningful
              Together.
            </p>
            <div className="mt-8 sm:mt-10">
              <PillButton href="/contact" variant="white" size="md">
                Start Your Project
              </PillButton>
            </div>
          </div>

          {/* Column 4: Social Links (Stacked Rounded Cards) */}
          <div className="lg:col-span-2 lg:flex lg:justify-end">
            <div className="w-full max-w-[165px]">
              <h3 className="text-sm font-bold text-white/45 sm:text-[15px]">
                Social Links
              </h3>
              <ul className="mt-5 space-y-2.5">
                {FOOTER_SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-brand-blue hover:bg-brand-blue/15 hover:text-white"
                      >
                        <Icon />
                        <span>{social.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Row 3: Copyright & Policy Links */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-xs sm:flex-row sm:text-[13px]">
          <p className="font-medium text-white/90">
            &copy; 2026 {SITE_CONFIG.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-white/45">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/cookie-policy" className="transition-colors hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/refund-policy" className="transition-colors hover:text-white">
              Refund Policy
            </Link>
          </div>
        </div>
      </Container>

      {/* Row 4: Full-Bleed Blue Horizon Glow + Giant Bottom-Cropped Codex Emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-8 flex w-full select-none items-end justify-center overflow-hidden pt-8 sm:mt-10 sm:pt-12 lg:pt-16"
      >
        {/* Atmospheric Electric Blue Bottom Glow */}
        <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_85%_85%_at_50%_100%,rgba(22,119,255,0.48)_0%,rgba(14,72,190,0.26)_48%,transparent_84%)]" />

        <Container className="relative z-10 flex justify-center">
          <Image
            src="/images/brand/codex-dark.svg"
            alt=""
            width={287}
            height={87}
            unoptimized
            className="-mb-[4.2%] h-auto w-[96%] max-w-[1560px] object-contain"
          />
        </Container>
      </div>
    </footer>
  );
}
