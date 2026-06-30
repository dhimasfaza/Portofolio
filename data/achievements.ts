import { Achievement } from "@/types";

export const achievementsData: Achievement[] = [
  {
    id: "ach-1",
    type: "Award",
    title: "1st Place — National Capture the Flag Championship",
    description: "Led a 4-person team to first place in a 48-hour jeopardy-style CTF covering web, crypto, and forensics challenges.",
    date: "2024",
    organizer: "YOUR_ORGANIZATION",
  },
  {
    id: "ach-2",
    type: "Conference",
    title: "Speaker — Securing CI/CD Pipelines at Scale",
    description: "Presented a talk on embedding policy-as-code into CI/CD pipelines to an audience of 200+ engineers.",
    date: "2024",
    organizer: "YOUR_CONFERENCE",
  },
  {
    id: "ach-3",
    type: "Lab",
    title: "Home SOC Lab — Detection Engineering Sandbox",
    description: "Built a self-hosted lab simulating a small enterprise network with Wazuh, ELK, and simulated attacker traffic for rule testing.",
    date: "2023",
  },
  {
    id: "ach-4",
    type: "Organization",
    title: "Founding Member — Campus Cyber Security Club",
    description: "Co-founded a student security club that grew to 80+ members and hosts monthly CTF practice sessions.",
    date: "2021",
    organizer: "YOUR_INSTITUTION",
  },
];
