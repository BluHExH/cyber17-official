import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "C17 Recon Framework",
    slug: "c17-recon-framework",
    description:
      "Modular reconnaissance framework designed for authorized security assessments. Combines passive and active techniques with clean reporting.",
    category: "OSINT",
    techStack: ["Python", "AsyncIO", "CLI"],
    status: "Active",
    isFeatured: true,
    order: 1,
    githubUrl: "#",
  },
  {
    id: "2",
    title: "ShadowGuard AI",
    slug: "shadowguard-ai",
    description:
      "Offline-first AI security layer for detecting prompt injection, jailbreaks, and sensitive data leakage in LLM applications.",
    category: "AI / LLM Security",
    techStack: ["Python", "TypeScript", "Local Models"],
    status: "Beta",
    isFeatured: true,
    order: 2,
    githubUrl: "#",
  },
  {
    id: "3",
    title: "Nexus Web Scanner",
    slug: "nexus-web-scanner",
    description:
      "High-performance web vulnerability scanner focused on modern SPA and API-heavy applications.",
    category: "Web AppSec",
    techStack: ["Go", "React", "PostgreSQL"],
    status: "Active",
    isFeatured: true,
    order: 3,
    githubUrl: "#",
  },
  {
    id: "4",
    title: "C17 Command Center",
    slug: "c17-command-center",
    description:
      "Internal operations dashboard for team coordination, engagement tracking, and knowledge management.",
    category: "Full-stack",
    techStack: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL"],
    status: "Coming Soon",
    isFeatured: false,
    order: 4,
  },
];

export function getFeaturedProjects() {
  return projects.filter((p) => p.isFeatured).sort((a, b) => a.order - b.order);
}

export function getAllProjects() {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
