import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const statusVariant: Record<string, "cyan" | "violet" | "amber" | "default"> = {
  Active: "cyan",
  Beta: "violet",
  "Coming Soon": "amber",
  Archived: "default",
};

export function ProjectsPreview() {
  const projects = getFeaturedProjects();

  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container-main">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
              Work
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Featured Projects & Tools
            </h2>
            <p className="mt-4 text-text-muted leading-relaxed">
              Security tools, frameworks, and platforms built by the Cyber 17 team.
            </p>
          </div>
          <Link href="/projects">
            <Button variant="outline">All Projects</Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-cyan/25 hover:bg-surface-elevated/50"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <Badge variant={statusVariant[project.status] || "default"}>
                  {project.status}
                </Badge>
                <span className="text-xs text-text-muted">{project.category}</span>
              </div>

              <h3 className="text-lg font-semibold text-text group-hover:text-cyan transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-text-muted leading-relaxed">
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
    </section>
  );
}
