import type { Metadata } from "next";
import { getAllProjects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Projects",
  description: "Security tools, frameworks, and platforms built by Cyber 17 Official.",
};

const statusVariant: Record<string, "cyan" | "violet" | "amber" | "default"> = {
  Active: "cyan",
  Beta: "violet",
  "Coming Soon": "amber",
  Archived: "default",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="py-16 lg:py-24">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            Work
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text">
            Projects & Tools
          </h1>
          <p className="mt-4 text-text-muted leading-relaxed">
            Production-grade security tools, recon frameworks, AI defenses, and
            operational platforms developed by the Cyber 17 team.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:border-cyan/25"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <Badge variant={statusVariant[project.status] || "default"}>
                  {project.status}
                </Badge>
                <span className="text-xs text-text-muted">{project.category}</span>
              </div>

              <h2 className="text-xl font-semibold text-text group-hover:text-cyan transition-colors">
                {project.title}
              </h2>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border px-2 py-0.5 text-[11px] text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
