export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PillarItem {
  number: string;
  title: string;
  subtitle: string;
}

export interface ProjectItem {
  id: string;
  tabLabel: string;
  title: string;
  badge: string;
  description: string;
  accentFrom: string;
  accentTo: string;
  secondaryTitle: string;
  secondaryTag: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  accent: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  navLinks: NavItem[];
  services: ServiceItem[];
  processSteps: ProcessStep[];
  pillars: PillarItem[];
  projects: ProjectItem[];
  team: TeamMember[];
  faqs: FaqItem[];
}
