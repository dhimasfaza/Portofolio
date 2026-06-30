import { HeroData, NavLink, SocialLink } from "@/types";

export const heroData: HeroData = {
  name: "YOUR_NAME",
  title: "Cyber Security Analyst & DevSecOps Engineer",
  summary:
    "I secure infrastructure and ship pipelines without choosing between them — threat detection, cloud hardening, and CI/CD automation built to hold up under real adversaries, not just compliance checklists.",
  resumeUrl: "/resume.pdf",
  github: "https://github.com/YOUR_GITHUB",
  linkedin: "https://linkedin.com/in/YOUR_LINKEDIN",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/YOUR_GITHUB", icon: "Code2" },
  { label: "LinkedIn", href: "https://linkedin.com/in/YOUR_LINKEDIN", icon: "Briefcase" },
  { label: "Email", href: "mailto:YOUR_EMAIL@example.com", icon: "Mail" },
];
