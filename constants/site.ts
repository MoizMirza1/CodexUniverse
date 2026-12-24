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
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Case Studies", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Career", href: "/careers" },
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
      id: "university-app",
      tabLabel: "UniversityApp",
      title: "UNIVERSITY APP",
      badge: "EdTech & Admin Portal",
      description:
        "Comprehensive university management and admin dashboard featuring real-time student enrollment trends, course distribution analytics, faculty & department management, and academic workflows.",
      image: "/images/projects/project-university-app.png",
      secondaryImage: "/images/projects/project-youmovies.jpg",
      tertiaryImage: "/images/projects/project-ai-job-hunter.png",
      liveUrl: "https://university-app-plum.vercel.app/admin",
    },
    {
      id: "youmovies",
      tabLabel: "YouMovies",
      title: "YOUMOVIES",
      badge: "Streaming Platform",
      description:
        "Cinematic movie and series streaming web platform built with TMDB integration, 4K Ultra HD & Dolby Atmos metadata badges, genre discovery, and an immersive featured hero experience.",
      image: "/images/projects/project-youmovies.jpg",
      secondaryImage: "/images/projects/project-ai-job-hunter.png",
      tertiaryImage: "/images/projects/project-kanban-board.jpg",
      liveUrl:
        "https://youmovie-frontend-git-master-moizmirza1s-projects.vercel.app/",
    },
    {
      id: "ai-job-hunter",
      tabLabel: "AI Job Hunter",
      title: "AI JOB HUNTER",
      badge: "AI & Mail Automation",
      description:
        "Autonomous career agent and Gmail OAuth mail automation platform that continuously monitors LinkedIn, Hacker News, and Remotive, matches verified roles, and dispatches tailored applications with safety guardrails.",
      image: "/images/projects/project-ai-job-hunter.png",
      secondaryImage: "/images/projects/project-kanban-board.jpg",
      tertiaryImage: "/images/projects/project-university-app.png",
      liveUrl: "https://mail-automation-sooty.vercel.app/",
    },
    {
      id: "kanban-board",
      tabLabel: "Kanban Board",
      title: "KANBAN TASK BOARD",
      badge: "Productivity & SaaS",
      description:
        "Modern glassmorphic drag-and-drop task management board built for agile teams to organize To Do, In Progress, and Done pipelines with instant task creation and smooth column workflows.",
      image: "/images/projects/project-kanban-board.jpg",
      secondaryImage: "/images/projects/project-university-app.png",
      tertiaryImage: "/images/projects/project-youmovies.jpg",
      liveUrl:
        "https://task-management-board-kappa.vercel.app/board/otsxnYQGYoKNLNzZKyyC",
    },
    {
      id: "jasco",
      tabLabel: "JASCO",
      title: "JASCO",
      badge: "Digital Innovation",
      description:
        "JASCO delivers intelligent solutions by combining modern platforms, data-driven insights, and scalable technology to help businesses operate smarter and faster.",
      image: "/images/projects/project-1-jasco.png",
      secondaryImage: "/images/projects/project-university-app.png",
      tertiaryImage: "/images/projects/project-youmovies.jpg",
    },
  ],
  team: [
    {
      id: "moiz",
      name: "MOIZ MIRZA",
      role: "Senior Full-Stack Developer & Team Lead",
      bio: "Moiz Mirza leads engineering, product architecture, and team management at Codex Universe — combining senior full-stack development, creative design concepts, and Meta Business & workflow automation to ship scalable digital products.",
      photo: "/images/team/member-1.png",
    },
    {
      id: "anas",
      name: "ANAS SHAFIQ",
      role: "Full-Stack, DevOps & SEO Specialist",
      bio: "Anas Shafiq bridges modern web engineering with organic growth — specializing in full-stack & WordPress development, technical SEO, DevOps pipelines, and reliable cloud & hosting infrastructure management.",
      photo: "/images/team/member-2.png",
    },
    {
      id: "taha",
      name: "TAHA KHAN",
      role: "UI/UX & Brand Graphic Designer",
      bio: "Taha Khan crafts intuitive UI/UX interfaces, Figma design systems, social media post creatives, and cohesive brand graphics that turn complex ideas into memorable visual experiences.",
      photo: "/images/team/member-3.png",
    },
    {
      id: "huzaifa",
      name: "HUZAIFA ALI",
      role: "QA Engineer, Mobile Frontend & Growth",
      bio: "Huzaifa Ali guarantees product quality and reliability through structured QA testing while building responsive mobile frontends and driving client marketing and sales growth.",
      photo: "/images/team/member-4.png",
    },
    {
      id: "farhan",
      name: "FARHAN",
      role: "Junior Developer & Content Manager",
      bio: "Farhan supports web development tasks across client projects while managing consistent social media content posting, scheduling, and digital publishing workflows.",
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
