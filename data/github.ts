import { Repository } from "@/types";

export const repositoriesData: Repository[] = [
  {
    id: "repo-1",
    name: "secure-cicd-template",
    description: "Reusable GitHub Actions pipeline template with embedded SAST, SCA, and container scanning gates.",
    language: "YAML",
    stars: 0,
    forks: 0,
    technologies: ["GitHub Actions", "Trivy", "Semgrep", "OPA"],
    url: "https://github.com/YOUR_GITHUB/secure-cicd-template",
  },
  {
    id: "repo-2",
    name: "siem-pipeline",
    description: "Self-hosted SIEM pipeline with MITRE ATT&CK-mapped detection rules.",
    language: "Python",
    stars: 0,
    forks: 0,
    technologies: ["Elastic Stack", "Wazuh", "Kafka"],
    url: "https://github.com/YOUR_GITHUB/siem-pipeline",
  },
  {
    id: "repo-3",
    name: "pentest-toolkit",
    description: "Recon and enumeration automation scripts for internal network penetration tests.",
    language: "Python",
    stars: 0,
    forks: 0,
    technologies: ["Python", "Nmap", "Ansible"],
    url: "https://github.com/YOUR_GITHUB/pentest-toolkit",
  },
  {
    id: "repo-4",
    name: "terraform-security-modules",
    description: "Hardened, policy-as-code-validated Terraform modules for common AWS resources.",
    language: "HCL",
    stars: 0,
    forks: 0,
    technologies: ["Terraform", "AWS", "OPA"],
    url: "https://github.com/YOUR_GITHUB/terraform-security-modules",
  },
];

export { };
