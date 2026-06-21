import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "omnilife-app",
    name: "OmniLife App",
    description:
      "An integrated financial, business, and health management platform — the flagship OmniLife ecosystem app built for modern life.",
    tags: ["React Native", "Supabase", "TypeScript", "AI"],
    status: "live",
    demoUrl: "#",
    githubUrl: "#",
    gradient: "linear-gradient(135deg,#7c3aed,#06b6d4)",
  },
  {
    id: "pl-legacy",
    name: "Paul & Liz Legacy Holdings",
    description:
      "A professional corporate website for a holdings company — modern design, service showcases, and lead generation funnels.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    status: "live",
    demoUrl: "#",
    githubUrl: "#",
    gradient: "linear-gradient(135deg,#1e3a5f,#2563eb)",
  },
  {
    id: "inventory-system",
    name: "Inventory Management System",
    description:
      "A full-featured inventory and stock management platform for SMEs — real-time tracking, alerts, and reporting dashboards.",
    tags: ["React", "Node.js", "PostgreSQL"],
    status: "coming-soon",
    gradient: "linear-gradient(135deg,#1a1a2e,#16213e)",
  },
  {
    id: "pos-erp",
    name: "POS & ERP System",
    description:
      "An enterprise-grade Point of Sale and Resource Planning platform for retail and hospitality businesses.",
    tags: ["TypeScript", "Supabase", "PWA"],
    status: "coming-soon",
    gradient: "linear-gradient(135deg,#1a1a2e,#16213e)",
  },
];