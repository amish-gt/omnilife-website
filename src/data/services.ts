import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "web-dev",
    icon: "🌐",
    title: "Website Development",
    description:
      "Corporate websites, portfolios, landing pages, and business websites built for performance, SEO, and conversions.",
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    id: "mobile-dev",
    icon: "📱",
    title: "Mobile App Development",
    description:
      "Cross-platform Android and iOS applications with beautiful UI and rock-solid performance.",
    tags: ["React Native", "Expo"],
  },
  {
    id: "custom-software",
    icon: "⚙️",
    title: "Custom Software",
    description:
      "Tailored business systems — ERP, POS, inventory management, CRMs, and bespoke platforms for your workflow.",
    tags: ["Node.js", "Supabase"],
  },
  {
    id: "ui-ux",
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Modern, intuitive interfaces that delight users and drive engagement, from prototypes to full design systems.",
    tags: ["Figma", "Framer"],
  },
  {
    id: "ai-solutions",
    icon: "🤖",
    title: "AI Solutions",
    description:
      "Intelligent automation, AI-powered apps, chatbots, and smart business integrations.",
    tags: ["OpenAI", "Anthropic"],
  },
  {
    id: "cloud-hosting",
    icon: "☁️",
    title: "Cloud & Hosting",
    description:
      "Reliable deployment, maintenance, CI/CD pipelines, monitoring, and cloud infrastructure management.",
    tags: ["Vercel", "Firebase", "AWS"],
  },
];