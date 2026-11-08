import type { IconType } from "react-icons";
import { FiCode, FiLayers, FiServer, FiZap } from "react-icons/fi";

export interface Service {
  id: string;
  title: string;
  description: string;
  points: string[];
  icon: IconType;
}

export const services: Service[] = [
  {
    id: "svc-1",
    title: "Full Stack Web Development",
    description:
      "Building scalable, high-performance web applications using React, Node.js, PHP, CodeIgniter, and MySQL with modern architecture and clean code.",
    points: ["React.js & Next.js", "Node.js & Express", "PHP, CodeIgniter & MySQL"],
    icon: FiCode,
  },
  {
    id: "svc-2",
    title: "Custom CRM & ERP Solutions",
    description:
      "Developing complete business management systems including CRM, ERP, school management, ISP management, dashboards, and workflow automation.",
    points: ["Admin dashboards", "Role-based access control", "Reports & analytics"],
    icon: FiServer,
  },
  {
    id: "svc-3",
    title: "AI-Powered Applications",
    description:
      "Integrating AI models and automation into web applications for intelligent workflows, catalog generation, search, recommendations, and productivity tools.",
    points: ["LLM integration", "AI automation", "REST API integration"],
    icon: FiZap,
  },
  {
    id: "svc-4",
    title: "UI/UX & Interactive Web Design",
    description:
      "Creating modern, responsive interfaces with smooth animations and optimized, accessible user experiences.",
    points: ["Responsive UI", "Micro-interactions", "Performance optimization"],
    icon: FiLayers,
  },
];
