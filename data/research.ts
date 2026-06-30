import { ResearchItem } from "@/types";

export const researchData: ResearchItem[] = [
  {
    id: "research-1",
    title: "Detecting Lateral Movement in Hybrid Cloud Environments",
    summary:
      "Independent research exploring detection coverage gaps when attackers pivot between on-prem and cloud identity providers, with a proposed correlation model for SIEM rule authors.",
    technologies: ["MITRE ATT&CK", "Azure AD", "Splunk", "Python"],
    role: "Lead Researcher",
    documentationUrl: "https://github.com/YOUR_GITHUB/research-lateral-movement",
  },
  {
    id: "research-2",
    title: "Cost of Security Gates in CI/CD: A Developer Velocity Study",
    summary:
      "A small-scale study measuring how different policy gate strictness levels affect deployment frequency and developer satisfaction across three internal teams.",
    technologies: ["GitHub Actions", "OPA", "Survey Methodology"],
    role: "Co-Researcher",
    documentationUrl: "https://github.com/YOUR_GITHUB/research-cicd-velocity",
  },
];
