export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  status: "live" | "coming-soon";
  demoUrl?: string;
  githubUrl?: string;
  image?: string;
  gradient: string;
}

export interface Technology {
  name: string;
  icon: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
  isCounter: boolean;
  target?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  initials: string;
}

export interface BlogPost {
  id: string;
  slug: string;  // ✅ Added slug field
  category: string;
  title: string;
  date: string;
  readTime: string;
  emoji: string;
  gradient: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}