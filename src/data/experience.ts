export interface ExperienceItem {
  company: string;
  position: string;
  date: string;
  description: string;
  stack: string[];
  achievements: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Hybrid Communications",
    position: "Frontend Developer",
    date: "2025 — Present",
    description:
      "Building and maintaining enterprise web applications on the CodeIgniter MVC framework — responsive interfaces, reusable components, and REST API integrations, working closely with backend developers to ship scalable business solutions.",
    stack: ["CodeIgniter", "PHP", "JavaScript", "Bootstrap", "jQuery", "MySQL", "REST API"],
    achievements: [
      "Delivered the company's public-facing website end-to-end",
      "Built reusable UI components across CodeIgniter-based internal tools",
      "Integrated REST APIs and optimized page performance",
    ],
  },
  {
    company: "Independent",
    position: "Freelance Web Developer",
    date: "2024 — Present",
    description:
      "Designing and building websites and automation tools for clients who need a practical, working online presence — from first layout to final launch.",
    stack: ["React", "Node.js", "MongoDB", "WordPress"],
    achievements: [
      "Shipped Taxmate and WA Bot as independent client projects",
      "Owned the full lifecycle: requirements, build, deployment, handover",
      "Worked directly with non-technical clients to scope and deliver",
    ],
  },
];

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  focus: string;
}

export const education: EducationItem[] = [
  {
    institution: "Jyothismathi Institute Of Technology & Science",
    degree: "B.Tech, Computer Science — Artificial Intelligence & Machine Learning",
    duration: "2023 — 2027",
    focus: "AI/ML fundamentals, programming, and modern software development",
  },
];

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export const stats: Stat[] = [
  { label: "Years building", value: 1, suffix: "+" },
  { label: "Projects shipped", value: 8, suffix: "" },
  { label: "Client-focused builds", value: 100, suffix: "%" },
  { label: "Service areas", value: 4, suffix: "" },
];

export const philosophy = [
  {
    title: "Keep it practical",
    text: "The best solutions solve a clear problem without unnecessary complexity or over-engineering.",
  },
  {
    title: "Design with purpose",
    text: "Good visuals and strong structure should help the user move forward with confidence.",
  },
  {
    title: "Build for real use",
    text: "Every project is shaped around how people will actually experience the result, not just how it looks on paper.",
  },
];
