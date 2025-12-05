import { PortfolioItem } from "@/lib/types";

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with inventory management, payment processing, and admin dashboard.",
    services: ["web-development"],
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    thumbnail: "/placeholder-project-1.jpg",
    year: "2024",
  },
  {
    id: "2",
    title: "AI-Powered Customer Support",
    description:
      "Intelligent chatbot system that handles customer inquiries and integrates with existing CRM.",
    services: ["ai-integration", "web-development"],
    technologies: ["OpenAI API", "React", "Node.js", "WebSocket"],
    thumbnail: "/placeholder-project-2.jpg",
    year: "2024",
  },
  {
    id: "3",
    title: "Fitness Tracking Mobile App",
    description:
      "Cross-platform mobile app for tracking workouts, nutrition, and progress with social features.",
    services: ["mobile-development"],
    technologies: ["React Native", "Firebase", "Expo", "Redux"],
    thumbnail: "/placeholder-project-3.jpg",
    year: "2023",
  },
  {
    id: "4",
    title: "Marketing Automation Suite",
    description:
      "Automated workflow connecting CRM, email marketing, and social media platforms.",
    services: ["automations", "ai-integration"],
    technologies: ["Make.com", "Zapier", "Python", "REST APIs"],
    thumbnail: "/placeholder-project-4.jpg",
    year: "2024",
  },
  {
    id: "5",
    title: "SaaS Platform Redesign",
    description:
      "Complete UI/UX overhaul and performance optimization of an existing SaaS product.",
    services: ["website-improvement", "web-development"],
    technologies: ["React", "TypeScript", "Figma", "Vercel"],
    thumbnail: "/placeholder-project-5.jpg",
    year: "2023",
  },
  {
    id: "6",
    title: "Real Estate Portal",
    description:
      "Property listing platform with advanced search, filters, and virtual tour integration.",
    services: ["web-development"],
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Mapbox"],
    thumbnail: "/placeholder-project-6.jpg",
    year: "2024",
  },
];
