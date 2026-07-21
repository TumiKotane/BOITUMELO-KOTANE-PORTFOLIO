export interface NavLink {
  label: string;
  sectionId: string;
}

export type SkillCategory =
  | "Languages"
  | "Frameworks"
  | "Databases"
  | "AI/ML"
  | "Payments"
  | "DevOps"
  | "Tools";

export interface Skill {
  name: string;
  icon: string;
  category: SkillCategory;
}

export interface Project {
  title: string;
  description: string;
  techTags: string[];
  imageUrl: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface TimelineItem {
  type: "work" | "education";
  title: string;
  organization: string;
  dateRange: string;
  description: string;
}

export interface ContactLink {
  type: "email" | "phone" | "github" | "linkedin";
  label: string;
  href: string;
  icon: string;
  opensInNewTab: boolean;
}
