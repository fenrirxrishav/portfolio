export interface SiteConfig {
  title: string;
  url: string;
  email: string;
  github: string;
}

export interface HeroConfig {
  title: string;
  subtitle: string;
  short: string;
}

export interface AboutConfig {
  paragraphs: string[];
}

export interface Project {
  title: string;
  year: number;
  description: string;
  tags: string[];
  github?: string;
}

export interface JourneyItem {
  title: string;
  period: string;
  details?: string;
}

export interface SkillsConfig {
  programming: string[];
  ml_and_data: string[];
  cv_and_realtime: string[];
  web: string[];
}

export interface SiteData {
  site: SiteConfig;
  hero: HeroConfig;
  about: AboutConfig;
  projects: Project[];
  journey: JourneyItem[];
  skills: SkillsConfig;
  contact: {
    email: string;
    github: string;
  };
}