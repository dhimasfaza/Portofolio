export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface HeroData {
  name: string;
  title: string;
  summary: string;
  resumeUrl: string;
  github: string;
  linkedin: string;
}

export interface AboutData {
  biography: string[];
  objective: string;
  interests: string[];
  introduction: string;
}

export interface Skill {
  name: string;
  level: number; // 1-100
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  position: string;
  organization: string;
  duration: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  objectives: string[];
  technologies: string[];
  status: "Completed" | "In Progress" | "Maintained" | "Archived";
  architectureDiagram: string;
  gallery: ProjectImage[];
  githubUrl: string;
  documentationUrl: string;
  liveDemoUrl: string;
  keyFeatures: string[];
  challenges: string[];
  results: string[];
  lessonsLearned: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
  role: string;
  documentationUrl: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  logo?: string;
}

export interface MentoringItem {
  id: string;
  position: string;
  institution: string;
  duration: string;
  topics: string[];
  responsibilities: string[];
}

export interface Achievement {
  id: string;
  type: "Award" | "Conference" | "Lab" | "Organization";
  title: string;
  description: string;
  date: string;
  organizer?: string;
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  technologies: string[];
  url: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
  location: string;
}
