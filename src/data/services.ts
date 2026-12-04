import { Cabinet, Exploded, Phone, Phosphor } from "@lucasmarkes/hairline/react";

export interface Service {
  id: string;
  title: string;
  description: string;
  points: string[];
  figure: typeof Exploded;
}

export const services: Service[] = [
  {
    id: "svc-1",
    title: "Full Stack Web Development",
    description:
      "Building scalable, high-performance web applications using React, Node.js, PHP, CodeIgniter, and MySQL with modern architecture and clean code.",
    points: ["React.js & Next.js", "Node.js & Express", "PHP, CodeIgniter & MySQL"],
    figure: Exploded,
  },
  {
    id: "svc-2",
    title: "Custom CRM & ERP Solutions",
    description:
      "Developing complete business management systems including CRM, ERP, school management, ISP management, dashboards, and workflow automation.",
    points: ["Admin dashboards", "Role-based access control", "Reports & analytics"],
    figure: Cabinet,
  },
  {
    id: "svc-3",
    title: "AI-Powered Applications",
    description:
      "Integrating AI models and automation into web applications for intelligent workflows, catalog generation, search, recommendations, and productivity tools.",
    points: ["LLM integration", "AI automation", "REST API integration"],
    figure: Phosphor,
  },
  {
    id: "svc-4",
    title: "UI/UX & Interactive Web Design",
    description:
      "Creating modern, responsive interfaces with smooth animations and optimized, accessible user experiences.",
    points: ["Responsive UI", "Micro-interactions", "Performance optimization"],
    figure: Phone,
  },
];
