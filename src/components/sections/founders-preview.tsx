import Link from "next/link";
import { getFounders } from "@/data/members";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function FoundersPreview() {
  const founders = getFounders();

  return (
    <section className="py-20 lg:py-28">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Founders & Vision
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed">
            The driving force behind Cyber 17 Official — setting the standard for
            excellence in offensive and defensive security research.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {founders.map((founder) => (
            <article
              key={founder.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-cyan/30 hover:shadow-[0_0_40px_rgba(34,211,238,0.08)]"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/5 text-2xl font-bold text-cyan">
                  {founder.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <Badge variant="cyan" className="mb-2">
                    {founder.role}
                  </Badge>
                  <h3 className="text-xl font-bold text-text group-hover:text-cyan transition-colors">
                    {founder.name}
                  </h3>
                  <p className="mt-3 text-sm text-text-muted leading-relaxed line-clamp-3">
                    {founder.bio}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {founder.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-surface-elevated px-2 py-1 text-xs text-text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/founders">
            <Button variant="outline">View Full Founder Profiles</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
