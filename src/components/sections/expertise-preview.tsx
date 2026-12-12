import Link from "next/link";
import { expertiseAreas } from "@/data/site";
import { Button } from "@/components/ui/button";

export function ExpertisePreview() {
  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            What We Do
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed">
            From offensive operations to advanced tooling and AI security — our
            expertise spans the full spectrum of modern cyber defense and research.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseAreas.map((area, i) => (
            <div
              key={area.title}
              className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-violet/30"
            >
              <div className="mb-3 text-xs font-mono text-violet">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base font-semibold text-text">{area.title}</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/expertise">
            <Button variant="outline">Explore Expertise</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
