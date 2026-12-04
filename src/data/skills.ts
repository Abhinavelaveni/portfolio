import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiThreedotjs,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiGithub,
  SiDocker,
  SiLinux,
  SiPostman,
  SiCodeigniter,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export type SkillCategory = "frontend" | "backend" | "database" | "devops";

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: IconType;
  color: string;
  note: string;
}

export const categoryMeta: Record<SkillCategory, { label: string; description: string }> = {
  frontend: {
    label: "Frontend",
    description: "Building responsive, interactive interfaces.",
  },
  backend: {
    label: "Backend",
    description: "APIs, business logic and server-side systems.",
  },
  database: {
    label: "Database",
    description: "Designing and managing structured data.",
  },
  devops: {
    label: "DevOps & Tools",
    description: "Version control, deployment and daily workflow.",
  },
};

export const skills: Skill[] = [
  { name: "HTML5", category: "frontend", icon: SiHtml5, color: "#E34F26", note: "Semantic, accessible markup" },
  { name: "CSS3", category: "frontend", icon: SiCss, color: "#1572B6", note: "Layout, animation, responsive design" },
  { name: "JavaScript", category: "frontend", icon: SiJavascript, color: "#F7DF1E", note: "ES6+ across every project" },
  { name: "TypeScript", category: "frontend", icon: SiTypescript, color: "#3178C6", note: "Typed React apps" },
  { name: "React", category: "frontend", icon: SiReact, color: "#61DAFB", note: "Primary UI library" },
  { name: "Next.js", category: "frontend", icon: SiNextdotjs, color: "#000000", note: "SSR/SSG React apps" },
  { name: "Tailwind CSS", category: "frontend", icon: SiTailwindcss, color: "#38BDF8", note: "Utility-first styling" },
  { name: "Bootstrap", category: "frontend", icon: SiBootstrap, color: "#7952B3", note: "Rapid prototyping" },
  { name: "Three.js", category: "frontend", icon: SiThreedotjs, color: "#000000", note: "Occasional 3D visuals" },

  { name: "Node.js", category: "backend", icon: SiNodedotjs, color: "#5FA04E", note: "REST APIs & services" },
  { name: "Express.js", category: "backend", icon: SiExpress, color: "#000000", note: "Lightweight API layer" },
  { name: "PHP", category: "backend", icon: SiPhp, color: "#777BB4", note: "Server-side scripting" },
  { name: "CodeIgniter", category: "backend", icon: SiCodeigniter, color: "#EE4323", note: "MVC apps at work" },

  { name: "MySQL", category: "database", icon: SiMysql, color: "#4479A1", note: "Relational data modelling" },
  { name: "MongoDB", category: "database", icon: SiMongodb, color: "#47A248", note: "Document-based storage" },
  { name: "SQLite", category: "database", icon: SiSqlite, color: "#003B57", note: "Lightweight local storage" },

  { name: "Git & GitHub", category: "devops", icon: SiGithub, color: "#181717", note: "Version control, daily use" },
  { name: "Docker", category: "devops", icon: SiDocker, color: "#2496ED", note: "Containerised environments" },
  { name: "Linux", category: "devops", icon: SiLinux, color: "#FCC624", note: "Primary dev environment" },
  { name: "Postman", category: "devops", icon: SiPostman, color: "#FF6C37", note: "API testing & docs" },
  { name: "VS Code", category: "devops", icon: VscVscode, color: "#007ACC", note: "Daily editor" },
];
