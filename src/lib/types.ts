export interface MockupScreen {
  appName: string;
  gradient: string;
  accentColor: string;
  screenImage?: string;
}

export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  description: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  mockupScreens: MockupScreen[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: ProjectCategory[];
  gradient: string;
}

export type ProjectCategory = "todos" | "flutter" | "mobile" | "web";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
