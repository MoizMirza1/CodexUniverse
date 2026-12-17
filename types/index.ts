export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  href?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  navLinks: NavItem[];
  services: ServiceItem[];
}
