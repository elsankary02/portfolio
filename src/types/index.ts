export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "personal" | "professional";
  overview: string;
  role: string;
  keyFeatures: string[];
  technologies: string[];
  appStore?: string;
  googlePlay?: string;
  github?: string;
  image?: string;
  showcaseImage?: string;
  showcaseScale?: number;
  cardLight?: string;
  cardDark?: string;
  gradient: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
  logo?: string;
}

export interface Skill {
  name: string;
  level?: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Technology {
  name: string;
  category: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
