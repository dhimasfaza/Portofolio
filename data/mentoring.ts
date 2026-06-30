import { MentoringItem } from "@/types";

export const mentoringData: MentoringItem[] = [
  {
    id: "mentor-1",
    position: "Cyber Security Lab Instructor",
    institution: "YOUR_INSTITUTION",
    duration: "Sep 2023 — Present",
    topics: ["Network Security Fundamentals", "Ethical Hacking Basics", "CTF Preparation"],
    responsibilities: [
      "Design hands-on lab exercises simulating real attack/defense scenarios",
      "Mentor a team of 6 students for regional CTF competitions",
      "Review and grade practical security assessments",
    ],
  },
  {
    id: "mentor-2",
    position: "Volunteer Mentor — Women in Cyber Security",
    institution: "YOUR_ORGANIZATION",
    duration: "Jan 2023 — Present",
    topics: ["Career Pathing in Security", "Resume & Interview Prep", "SOC Analyst Fundamentals"],
    responsibilities: [
      "1:1 mentoring sessions for early-career security professionals",
      "Co-host monthly study group covering Security+ exam objectives",
    ],
  },
];
