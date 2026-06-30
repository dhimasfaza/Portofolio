import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "proj-1",
    title: "YOUR_PROJECT — Cloud-Native SIEM Pipeline",
    category: "Threat Detection",
    description:
      "A self-hosted SIEM pipeline that ingests logs from cloud and endpoint sources, normalizes them, and surfaces MITRE ATT&CK-mapped alerts in near real time.",
    objectives: [
      "Centralize log ingestion across multi-cloud environments",
      "Map detections to MITRE ATT&CK for coverage tracking",
      "Reduce alert noise through correlation rules",
    ],
    technologies: ["Elastic Stack", "Wazuh", "Kafka", "Docker", "Python"],
    status: "Maintained",
    architectureDiagram: "/images/projects/siem-architecture-placeholder.svg",
    gallery: [
      { src: "/images/projects/siem-1.svg", alt: "SIEM dashboard overview" },
      { src: "/images/projects/siem-2.svg", alt: "Alert correlation view" },
    ],
    githubUrl: "https://github.com/YOUR_GITHUB/siem-pipeline",
    documentationUrl: "https://github.com/YOUR_GITHUB/siem-pipeline/wiki",
    liveDemoUrl: "",
    keyFeatures: [
      "Real-time log normalization across 5+ source types",
      "ATT&CK technique tagging on every detection rule",
      "Dashboards for SOC triage and historical hunting",
    ],
    challenges: [
      "Handling inconsistent log schemas across cloud providers",
      "Keeping ingestion latency under 5 seconds at scale",
    ],
    results: [
      "Processed 2M+ events/day in staging environment",
      "Reduced manual log correlation effort by an estimated 60%",
    ],
    lessonsLearned: [
      "Schema-on-write normalization pays off long-term despite upfront cost",
      "Alert tuning is an ongoing process, not a one-time task",
    ],
  },
  {
    id: "proj-2",
    title: "YOUR_PROJECT — Secure CI/CD Pipeline Template",
    category: "DevSecOps",
    description:
      "A reusable GitHub Actions pipeline template that embeds SAST, dependency scanning, container scanning, and policy-as-code checks into every build.",
    objectives: [
      "Provide a drop-in secure pipeline for new services",
      "Block deployments that fail policy or contain critical CVEs",
      "Generate SBOMs for every release",
    ],
    technologies: ["GitHub Actions", "Trivy", "Semgrep", "OPA/Conftest", "Syft"],
    status: "Completed",
    architectureDiagram: "/images/projects/cicd-architecture-placeholder.svg",
    gallery: [
      { src: "/images/projects/cicd-1.svg", alt: "Pipeline stage overview" },
      { src: "/images/projects/cicd-2.svg", alt: "Policy gate failure example" },
    ],
    githubUrl: "https://github.com/YOUR_GITHUB/secure-cicd-template",
    documentationUrl: "https://github.com/YOUR_GITHUB/secure-cicd-template/blob/main/README.md",
    liveDemoUrl: "",
    keyFeatures: [
      "Plug-and-play workflow file adoptable in under 10 minutes",
      "Automatic SBOM generation on every release tag",
      "Configurable severity gates per environment",
    ],
    challenges: [
      "Balancing strict gates with developer velocity",
      "Supporting both monorepo and polyrepo structures",
    ],
    results: [
      "Adopted across 8 internal repositories",
      "Caught 3 critical CVEs before production deployment in first month",
    ],
    lessonsLearned: [
      "Developer buy-in matters more than gate strictness",
      "Clear failure messages reduce pipeline friction significantly",
    ],
  },
  {
    id: "proj-3",
    title: "YOUR_PROJECT — Internal Network Penetration Test Toolkit",
    category: "Offensive Security",
    description:
      "A collection of Python scripts and Ansible playbooks to automate recon, enumeration, and reporting during internal network penetration tests.",
    objectives: [
      "Speed up the recon phase of internal assessments",
      "Standardize report formatting across engagements",
    ],
    technologies: ["Python", "Nmap", "Ansible", "Markdown"],
    status: "In Progress",
    architectureDiagram: "/images/projects/pentest-architecture-placeholder.svg",
    gallery: [{ src: "/images/projects/pentest-1.svg", alt: "Toolkit CLI output" }],
    githubUrl: "https://github.com/YOUR_GITHUB/pentest-toolkit",
    documentationUrl: "https://github.com/YOUR_GITHUB/pentest-toolkit/wiki",
    liveDemoUrl: "",
    keyFeatures: [
      "Automated host discovery and service enumeration",
      "Auto-generated Markdown report skeletons",
    ],
    challenges: ["Avoiding false positives in automated service fingerprinting"],
    results: ["Cut recon time on a 200-host internal engagement from 2 days to 6 hours"],
    lessonsLearned: ["Automation should assist judgment, not replace manual verification"],
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projectsData.map((p) => p.category))),
];
