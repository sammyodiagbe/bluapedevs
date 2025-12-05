export interface Service {
  id: string;
  name: string;
  icon: string;
  description: string;
  shortDescription: string;
  features: string[];
  useCases: string[];
  technologies: string[];
  typicalTimeline: string;
}

export interface ServiceRequest {
  serviceTypes: string[];
  projectDetails: string;
  existingWebsite?: string;
  timeline: string;
  budgetRange?: string;
  contactInfo: {
    name: string;
    email: string;
    company?: string;
    phone?: string;
  };
  additionalNotes?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  services: string[];
  thumbnail: string;
  technologies: string[];
  url?: string;
  year: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  company?: string;
  service: string;
  quote: string;
  rating: number;
  projectType: string;
}

export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export type FAQCategory =
  | "General"
  | "Pricing"
  | "Process"
  | "Technical"
  | "Support";
