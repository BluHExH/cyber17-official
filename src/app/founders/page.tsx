import type { Metadata } from "next";
import { getFounders } from "@/data/members";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Founders",
  description: "Meet the founders of Cyber 17 Official — HA C KE and Sk Sumon BBH.",
};

export default function FoundersPage() {
  const founders = getFounders();

  return (
    <div className="py-16 lg:py-24">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            Leadership
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text">
            Founders
          </h1>
          <p className="mt-4 text-text-muted leading-relaxed">
            The visionaries who built Cyber 17 Official and continue to lead its
            direction across research, tooling, and operations.
          </p>
        </div>

        <div className="space-y-10">
          {founders.map((founder) => (
            <article
              key={founder.id}
              className="rounded-3xl border border-border bg-surface overflow-hidden"
            >
              <div className="grid md:grid-cols-[280px_1fr]">
                <div className="flex items-center justify-center bg-surface-elevated p-10 md:p-12 border-b md:border-b-0 md:border-r border-border">
                  <div className="flex h-36 w-36 items-center justify-center rounded-3xl border border-cyan/25 bg-cyan/5 text-4xl font-bold text-cyan">
                    {founder.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  <Badge variant="cyan" className="mb-3">
                    {founder.role}
                  </Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold text-text">
                    {founder.name}
                  </h2>
                  {founder.title && (
                    <p className="mt-1 text-text-muted">{founder.title}</p>
                  )}

                  <p className="mt-6 text-text-muted leading-relaxed">
                    {founder.bio}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-medium uppercase tracking-wider text-text-muted mb-3">
                      Core Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {founder.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-sm text-text"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
