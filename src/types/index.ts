export type MemberRole =
  | "Founder & CEO"
  | "Co-Founder & CEO"
  | "Lead"
  | "Senior"
  | "Member"
  | "Admin";

export type ProjectCategory =
  | "Security Tool"
  | "Red Team"
  | "OSINT"
  | "AI / LLM Security"
  | "Web AppSec"
  | "Full-stack"
  | "Other";

export type ProjectStatus = "Active" | "Beta" | "Archived" | "Coming Soon";

export interface SocialLinks {
  github?: string;
  telegram?: string;
  twitter?: string;
  linkedin?: string;
  website?: string;
}

export interface Member {
  id: string;
  name: string;
  slug: string;
  role: MemberRole;
  title?: string;
  bio: string;
  image?: string;
  skills: string[];
  socials: SocialLinks;
  isVisible: boolean;
  isFounder: boolean;
  order: number;
  joinedAt?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: ProjectCategory;
  techStack: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  status: ProjectStatus;
  isFeatured: boolean;
  order: number;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  motto: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  contactEmail?: string;
  telegram?: string;
  github?: string;
  twitter?: string;
}
