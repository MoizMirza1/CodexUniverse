import type { SiteConfig } from "@/types";

export const BRAND_COLORS = {
  matteBlack: "#181815",
  electricBlue: "#1677FF",
  pureWhite: "#FEFEFE",
} as const;

export const SITE_CONFIG: SiteConfig = {
  name: "Codex Universe",
  tagline: "Digital Agency & Software Studio",
  description:
    "Codex Universe builds modern web applications, mobile apps, and Figma-crafted digital experiences using Next.js and the MERN stack.",
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    {
      id: "web-dev",
      title: "Web & Software Development",
      description:
        "Full-stack applications built with Next.js, TypeScript, and the MERN stack.",
    },
    {
      id: "mobile-apps",
      title: "Mobile Applications",
      description:
        "Cross-platform iOS and Android apps engineered for speed and reliability.",
    },
    {
      id: "ui-ux",
      title: "Figma UI/UX Design",
      description:
        "Clean, conversion-focused design systems and interactive prototypes.",
    },
  ],
};
