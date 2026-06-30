import { ExperienceItem } from "@/types";

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    position: "DevSecOps Engineer",
    organization: "YOUR_COMPANY",
    duration: "Jan 2024 — Present",
    location: "Remote",
    responsibilities: [
      "Embed security checks (SAST/DAST/SCA) directly into CI/CD pipelines for 10+ services",
      "Maintain Terraform modules with policy-as-code guardrails using OPA/Conftest",
      "Lead incident response for cloud workloads and coordinate remediation with engineering teams",
    ],
    achievements: [
      "Reduced mean time to remediate critical vulnerabilities from 14 days to 3 days",
      "Cut pipeline security scan time by 40% by parallelizing scanning stages",
    ],
    technologies: ["AWS", "Terraform", "GitHub Actions", "Trivy", "OPA", "Docker", "Kubernetes"],
  },
  {
    id: "exp-2",
    position: "Security Operations Center (SOC) Analyst",
    organization: "YOUR_COMPANY",
    duration: "Jun 2022 — Dec 2023",
    location: "YOUR_LOCATION",
    responsibilities: [
      "Monitored and triaged security alerts across SIEM for a 24/7 SOC rotation",
      "Performed log analysis and threat hunting across endpoint and network telemetry",
      "Authored and refined detection rules to reduce alert fatigue",
    ],
    achievements: [
      "Reduced false-positive alert rate by 35% through tuned correlation rules",
      "Identified and contained a lateral-movement incident within 20 minutes of first alert",
    ],
    technologies: ["Splunk", "Wazuh", "Sysmon", "Nmap", "MITRE ATT&CK"],
  },
  {
    id: "exp-3",
    position: "Junior Penetration Tester (Intern)",
    organization: "YOUR_COMPANY",
    duration: "Jan 2022 — May 2022",
    location: "YOUR_LOCATION",
    responsibilities: [
      "Assisted senior testers on web application and internal network assessments",
      "Documented findings and proof-of-concepts for client reports",
    ],
    achievements: ["Discovered a critical IDOR vulnerability in a client-facing API"],
    technologies: ["Burp Suite", "OWASP ZAP", "Metasploit", "Python"],
  },
];
