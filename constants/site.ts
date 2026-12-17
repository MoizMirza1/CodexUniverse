import type { SiteConfig } from "@/types";

export const BRAND_COLORS = {
  matteBlack: "#181815",
  electricBlue: "#1677FF",
  pureWhite: "#FEFEFE",
} as const;

/**
 * Meta Business Suite / WhatsApp Business config.
 * Replace `phoneNumber` with your WhatsApp Business number in international
 * format WITHOUT '+' or spaces (e.g. "923001234567").
 */
export const WHATSAPP_CONFIG = {
  phoneNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923301270144",
  displayName: "Codex Universe",
  statusText: "Typically replies within minutes",
  welcomeMessage:
    "Hi there! 👋 Welcome to Codex Universe. Tell us about your website, mobile app, or UI/UX project — we'll reply directly on WhatsApp.",
  quickReplies: [
    "Build a Next.js Website",
    "Mobile App Development",
    "Figma UI/UX Design",
    "AI & Workflow Automation",
  ],
} as const;

export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/codexuniverse",
    handle: "@codexuniverse",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/codexuniverse",
    handle: "Codex Universe",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/codexuniverse",
    handle: "Codex Universe",
  },
] as const;

export const SITE_CONFIG: SiteConfig = {
  name: "Codex Universe",
  tagline: "Digital Agency & Software Studio",
  description:
    "We design, develop, and deliver innovative digital solutions — from AI-powered applications to seamless web experiences — helping businesses turn ideas into reality.",
  navLinks: [
    { label: "Services", href: "/#services" },
    { label: "Products", href: "/#possibilities" },
    { label: "Case Studies", href: "/#projects" },
    { label: "About", href: "/#why-us" },
    { label: "Career", href: "/#team" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    {
      id: "mobile-app",
      title: "Mobile App Development",
      description:
        "Building intuitive, high-performance mobile applications for iOS and Android.",
    },
    {
      id: "ai-web",
      title: "AI-Powered Web Applications",
      description:
        "Developing intelligent web platforms that solve complex business challenges.",
    },
    {
      id: "ui-ux",
      title: "UI/UX Design",
      description:
        "Creating user-centered digital experiences with intuitive interfaces and seamless interactions.",
    },
    {
      id: "website-dev",
      title: "Website Development",
      description:
        "Building responsive, modern websites using Next.js, WordPress, Webflow, Framer and custom technologies.",
    },
    {
      id: "qa-engineering",
      title: "QA Engineering",
      description:
        "Ensuring product quality, reliability, and consistency through structured testing.",
    },
    {
      id: "ai-automation",
      title: "AI & Workflow Automation",
      description:
        "Automating repetitive processes and streamlining business workflows using AI and n8n.",
    },
    {
      id: "social-media",
      title: "Social Media Management",
      description:
        "Helping brands build their digital presence through strategic social media management.",
    },
    {
      id: "ecommerce",
      title: "E-commerce Development",
      description:
        "Creating scalable online stores with Shopify and custom e-commerce solutions.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Discovery & Research",
      description:
        "Every successful digital product starts with a clear direction. Our structured approach brings strategy, design, and technology together to transform ideas into meaningful digital solutions.",
    },
    {
      number: "02",
      title: "Strategy & Planning",
      description:
        "We begin by understanding your business, target audience, goals, and challenges. Through research and discussion, we identify your requirements and establish a clear foundation for the project.",
    },
    {
      number: "03",
      title: "Design & Development",
      description:
        "Our team transforms the planned concepts into practical digital experiences. From intuitive interfaces to functional applications, we focus on usability, performance, and scalability throughout development.",
    },
    {
      number: "04",
      title: "Testing & Delivery",
      description:
        "Before launch, we carefully test the product to identify issues, improve functionality, and ensure quality. Once everything is ready, we deliver the final solution and help you move forward with confidence.",
    },
  ],
  pillars: [
    {
      number: "01",
      title: "Strategy",
      subtitle: "Purpose-driven planning",
    },
    {
      number: "02",
      title: "Design",
      subtitle: "Thoughtful experiences",
    },
    {
      number: "03",
      title: "Technology",
      subtitle: "Modern solutions",
    },
  ],
  projects: [
    {
      id: "recruitiq",
      tabLabel: "RecruitIQ",
      title: "JASCO",
      badge: "Digital Innovation",
      description:
        "JASCO delivers intelligent solutions by combining modern platforms, data-driven insights, and scalable technology to help businesses operate smarter and faster.",
      image: "/images/projects/project-1-jasco.png",
      secondaryImage: "/images/projects/project-2-enterprise.png",
      tertiaryImage: "/images/projects/project-3-dashboard.png",
    },
    {
      id: "medicore",
      tabLabel: "MediCore",
      title: "MEDICORE",
      badge: "Healthcare Tech",
      description:
        "Streamlined clinical workflow and patient portal built on Next.js with real-time scheduling, HIPAA-ready architecture, and automated triage.",
      image: "/images/projects/project-2-enterprise.png",
      secondaryImage: "/images/projects/project-3-dashboard.png",
      tertiaryImage: "/images/projects/project-1-jasco.png",
    },
    {
      id: "edunex",
      tabLabel: "EduNex",
      title: "EDUNEX",
      badge: "EdTech Platform",
      description:
        "Interactive learning management platform with AI-assisted assessments, live classrooms, and cohort analytics for modern academies.",
      image: "/images/projects/project-3-dashboard.png",
      secondaryImage: "/images/projects/project-1-jasco.png",
      tertiaryImage: "/images/projects/project-2-enterprise.png",
    },
    {
      id: "datapulse",
      tabLabel: "DataPulse",
      title: "DATAPULSE",
      badge: "Analytics & AI",
      description:
        "Unified telemetry and predictive revenue intelligence dashboard engineered with high-throughput pipelines and real-time visualization.",
      image: "/images/projects/project-1-jasco.png",
      secondaryImage: "/images/projects/project-3-dashboard.png",
      tertiaryImage: "/images/projects/project-2-enterprise.png",
    },
    {
      id: "finova",
      tabLabel: "Finova",
      title: "FINOVA",
      badge: "Fintech Mobile",
      description:
        "Next-generation treasury and multi-currency expense app designed in Figma and engineered for instant settlement and zero friction.",
      image: "/images/projects/project-2-enterprise.png",
      secondaryImage: "/images/projects/project-1-jasco.png",
      tertiaryImage: "/images/projects/project-3-dashboard.png",
    },
  ],
  team: [
    {
      id: "miguel",
      name: "MIGUEL TORRES",
      role: "Lead Product Architect",
      bio: "Miguel Torres brings over 10 years of experience in residential and commercial digital projects, ensuring every design is functional, compliant, and aesthetically pleasing.",
      photo: "/images/team/member-1.png",
    },
    {
      id: "alex",
      name: "ALEX CHEN",
      role: "Principal UI/UX Designer",
      bio: "Alex leads design systems and Figma prototyping at Codex Universe, turning complex product workflows into crisp, intuitive interfaces that convert.",
      photo: "/images/team/member-2.png",
    },
    {
      id: "daniel",
      name: "DANIEL BROOKS",
      role: "Head of Mobile Engineering",
      bio: "Daniel specializes in cross-platform mobile applications and native performance tuning, shipping smooth iOS and Android experiences for high-growth startups.",
      photo: "/images/team/member-3.png",
    },
    {
      id: "marcus",
      name: "MARCUS COLE",
      role: "AI & Automation Lead",
      bio: "Marcus designs intelligent LLM workflows, RAG pipelines, and n8n automations that eliminate repetitive manual operations for modern enterprises.",
      photo: "/images/team/member-4.png",
    },
    {
      id: "tariq",
      name: "TARIQ REHMAN",
      role: "Senior Next.js & MERN Engineer",
      bio: "Tariq architects high-speed Next.js frontends and resilient Node.js backends, focused on clean TypeScript codebases and rock-solid production deployments.",
      photo: "/images/team/member-5.png",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "What Services Does CodexUniverse Offer?",
      answer:
        "We offer a complete range of digital solutions, including Web and Mobile App Development, UI/UX Design, AI-Powered Applications, Workflow Automation, Quality Assurance, E-Commerce Development, and Digital Services.",
    },
    {
      id: "faq-2",
      question: "What Types Of Businesses Do You Work With?",
      answer:
        "We partner with ambitious startups, growing SMBs, and established enterprises across SaaS, fintech, healthcare, e-commerce, and AI-driven industries.",
    },
    {
      id: "faq-3",
      question: "How Does Your Project Development Process Work?",
      answer:
        "We follow a transparent four-stage process: Discovery & Research, Strategy & Planning, Design & Development, and Testing & Delivery — with weekly demos and clear milestones.",
    },
    {
      id: "faq-4",
      question: "How Much Does A Project Cost?",
      answer:
        "Pricing depends on scope, timeline, and technical complexity. We offer both fixed-scope project engagements and dedicated monthly engineering pods tailored to your budget.",
    },
    {
      id: "faq-5",
      question: "Can You Work With An Existing Project?",
      answer:
        "Yes! We frequently audit, modernize, scale, and add new features to existing Next.js, React, MERN, and mobile codebases without disrupting live users.",
    },
    {
      id: "faq-6",
      question: "Which Technologies Do You Work With?",
      answer:
        "Our core stack includes Next.js, React, TypeScript, Tailwind CSS, Node.js, MongoDB, PostgreSQL, React Native, Flutter, Figma, OpenAI/LLM integrations, and n8n workflow automation.",
    },
  ],
};
