export type ProjectCategory = 'All' | 'AI & GenAI' | 'Full Stack' | 'Data & Analytics';

export interface SocialLinks {
  githubUrl: string;
  linkedinUrl: string;
  email?: string;
  secondaryEmail?: string;
  phone?: string;
  location: string;
}

export interface HeroHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'violet';
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  status: string;
  techStack: string[];
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  grade?: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  techStack: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  venue: string;
  year: string;
  abstract: string;
  link?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  issueDate?: string;
  credentialUrl?: string;
}

export interface ResumeConfig {
  pdfPath: string;
  fileName: string;
  isTemplatePlaceholder: boolean;
  lastUpdatedNote: string;
}

export interface ContactConfig {
  web3FormsAccessKey: string;
  availabilityNote: string;
  responseTimeNote: string;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    initials: string;
    headline: string;
    subheadline: string;
    badgeText: string;
    targetRoles: string[];
    aboutParagraphs: string[];
    focusAreas: {
      title: string;
      description: string;
    }[];
  };
  socials: SocialLinks;
  heroHighlights: HeroHighlight[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  research: ResearchItem[];
  certifications: CertificationItem[];
  resume: ResumeConfig;
  contact: ContactConfig;
}
