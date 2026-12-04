import {
  FaHtml5,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaKey,
  FaLock,
  FaGlobe,
  FaPalette,
  FaRobot,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiVercel,
  SiStripe,
} from "react-icons/si";

const ALL = ["EduManage", "StartupForge", "DevPilot AI"];

export const skillCategories = [
  {
    title: "Frontend Development",
    description: "Creating modern, responsive user interfaces",
    skills: [
      { name: "HTML & CSS", icon: FaHtml5, usedIn: ALL },
      { name: "JavaScript", icon: FaJs, usedIn: ALL },
      { name: "React", icon: FaReact, usedIn: ALL },
      { name: "Next.js", icon: SiNextdotjs, usedIn: ALL },
      { name: "Tailwind CSS", icon: SiTailwindcss, usedIn: ALL },
      // One chip for both UI libraries; `note` replaces the default usage text.
      {
        name: "DaisyUI / HeroUI",
        icon: FaPalette,
        usedIn: ALL,
        note: "DaisyUI: EduManage · HeroUI: StartupForge, DevPilot AI",
      },
    ],
  },
  {
    title: "Backend & Database",
    description: "Building secure APIs and managing data",
    skills: [
      { name: "Node.js", icon: FaNodeJs, usedIn: ALL },
      { name: "Express.js", icon: SiExpress, usedIn: ALL },
      { name: "MongoDB", icon: SiMongodb, usedIn: ALL },
      { name: "REST API", icon: FaGlobe, usedIn: ALL },
      { name: "JWT", icon: FaKey, usedIn: ALL },
      { name: "Better Auth", icon: FaLock, usedIn: ALL },
    ],
  },
  {
    title: "Tools & Integrations",
    description: "Payments, AI and delivery tools",
    skills: [
      { name: "Git", icon: FaGitAlt, usedIn: ALL },
      { name: "GitHub", icon: FaGithub, usedIn: ALL },
      { name: "Postman", icon: SiPostman, usedIn: ALL },
      { name: "Vercel", icon: SiVercel, usedIn: ALL },
      { name: "Stripe", icon: SiStripe, usedIn: ["StartupForge", "DevPilot AI"] },
      // If you have SiGooglegemini in your react-icons version, you can swap this icon.
      { name: "Gemini AI", icon: FaRobot, usedIn: ["DevPilot AI"] },
    ],
  },
];

export const learningSkills = ["TypeScript", "MySQL"];

