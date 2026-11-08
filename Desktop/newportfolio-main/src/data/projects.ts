export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  status: "Live" | "In progress" | "Completed";
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  challenges: string;
  results: string;
  demoUrl?: string;
  githubUrl?: string;
  accent: string;
}

export const projects: Project[] = [
  {
    id: "taxmate",
    title: "Taxmate",
    category: "Personal tax assistant",
    year: "2024",
    status: "Completed",
    summary:
      "A practical web-based assistant for personal tax guidance, designed to make routine financial information easier to navigate and understand.",
    overview:
      "Taxmate is a web assistant that walks everyday users through personal tax basics without the jargon of official portals.",
    problem:
      "Most people find personal tax information scattered, dense, and hard to act on without hiring help.",
    solution:
      "Built a guided, form-driven interface that collects a user's situation and surfaces relevant, plain-language guidance and reminders.",
    features: [
      "Step-by-step guided intake flow",
      "Plain-language explanations for common tax scenarios",
      "Persistent user data via MongoDB",
      "Responsive layout for mobile use",
    ],
    stack: ["HTML & CSS", "JavaScript", "Node.js", "MongoDB"],
    challenges:
      "Keeping the guidance accurate and genuinely simple, without oversimplifying to the point of being misleading, took several rounds of content revision.",
    results:
      "Delivered a working assistant that a non-technical user can complete end-to-end without external help.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#b8912f",
  },
  {
    id: "wa-bot",
    title: "WA Bot",
    category: "Automated WhatsApp bot",
    year: "2024",
    status: "Live",
    summary:
      "An automated WhatsApp experience for quick business communication and lead handling with lightweight workflows and fast responses.",
    overview:
      "A WhatsApp automation layer that helps small businesses respond to leads instantly, even outside working hours.",
    problem:
      "Small businesses were losing leads to slow manual replies on WhatsApp, especially outside business hours.",
    solution:
      "Integrated the WhatsApp Business API with a Node.js service that triggers scripted, lightweight conversational flows and routes qualified leads to the owner.",
    features: [
      "Automated first-response flows",
      "Lead qualification via structured prompts",
      "MongoDB-backed conversation logging",
      "Simple handoff to a human when needed",
    ],
    stack: ["JavaScript", "Node.js", "WhatsApp API", "MongoDB"],
    challenges:
      "Handling WhatsApp API rate limits and message-template approval constraints while keeping conversations feeling natural.",
    results:
      "Reduced first-response time for client leads from hours to seconds during off-hours.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#7c5cff",
  },
  {
    id: "hybrid-communications",
    title: "Hybrid Communications",
    category: "Broadband services website",
    year: "2024",
    status: "Live",
    summary:
      "A clean business website for broadband services that highlights the offer clearly and keeps the experience simple for visitors.",
    overview:
      "A marketing and service website for a broadband provider, built to communicate plans clearly and drive enquiries.",
    problem:
      "The business needed an online presence that explained plans and coverage without overwhelming visitors.",
    solution:
      "Built on WordPress with custom PHP and JavaScript for plan comparison and contact flows, keeping the CMS editable for non-technical staff.",
    features: [
      "Plan comparison layout",
      "Contact and enquiry forms",
      "CMS-editable content for the team",
      "Mobile-first responsive design",
    ],
    stack: ["WordPress", "HTML & CSS", "JavaScript", "PHP"],
    challenges:
      "Balancing a fully custom design with WordPress's editing constraints so staff could update content safely.",
    results: "Gave the business a clear, professional web presence for prospective customers.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#22a37b",
  },
];
