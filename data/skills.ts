import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "os",
    title: "Operating Systems",
    icon: "Terminal",
    skills: [
      { name: "Linux (Debian/RHEL)", level: 90 },
      { name: "Kali Linux", level: 92 },
      { name: "Windows Server", level: 78 },
      { name: "macOS", level: 70 },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: 88 },
      { name: "Bash / Shell", level: 90 },
      { name: "Go", level: 65 },
      { name: "TypeScript / JavaScript", level: 72 },
      { name: "PowerShell", level: 75 },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    icon: "Network",
    skills: [
      { name: "TCP/IP & Routing", level: 85 },
      { name: "Firewalls (pfSense/iptables)", level: 80 },
      { name: "VPN & Zero Trust", level: 75 },
      { name: "Network Segmentation", level: 78 },
    ],
  },
  {
    id: "security",
    title: "Cyber Security",
    icon: "ShieldCheck",
    skills: [
      { name: "Threat Detection & Response", level: 88 },
      { name: "Penetration Testing", level: 82 },
      { name: "Vulnerability Management", level: 85 },
      { name: "Security Hardening (CIS Benchmarks)", level: 80 },
      { name: "Digital Forensics", level: 65 },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    icon: "Cloud",
    skills: [
      { name: "AWS (IAM, VPC, GuardDuty)", level: 82 },
      { name: "Azure Security Center", level: 70 },
      { name: "Terraform", level: 78 },
      { name: "CI/CD (GitHub Actions, GitLab CI)", level: 80 },
      { name: "Ansible", level: 72 },
    ],
  },
  {
    id: "containers",
    title: "Containers",
    icon: "Container",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 75 },
      { name: "Container Image Scanning (Trivy)", level: 78 },
      { name: "Helm", level: 65 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", level: 75 },
      { name: "MySQL", level: 72 },
      { name: "MongoDB", level: 68 },
      { name: "Redis", level: 60 },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring Tools",
    icon: "Activity",
    skills: [
      { name: "Splunk", level: 80 },
      { name: "ELK Stack", level: 78 },
      { name: "Grafana / Prometheus", level: 75 },
      { name: "Wazuh", level: 72 },
    ],
  },
  {
    id: "sec-tools",
    title: "Security Tools",
    icon: "Wrench",
    skills: [
      { name: "Burp Suite", level: 85 },
      { name: "Nmap / Nessus", level: 88 },
      { name: "Metasploit", level: 78 },
      { name: "Wireshark", level: 82 },
      { name: "OWASP ZAP", level: 75 },
    ],
  },
];
