import type { Metadata } from "next";
import { expertiseAreas } from "@/data/site";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Cyber 17 Official capabilities across Bug Bounty, Red Team, AI Security, and more.",
};

export default function ExpertisePage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text">
            Expertise
          </h1>
          <p className="mt-4 text-text-muted leading-relaxed">
            Our team operates across the full spectrum of modern cyber security —
            from offensive research to defensive engineering and intelligent tooling.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {expertiseAreas.map((area, i) => (
            <div
              key={area.title}
              className="rounded-2xl border border-border bg-surface p-8 transition-all hover:border-violet/30"
            >
              <div className="mb-4 font-mono text-sm text-violet">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h2 className="text-xl font-semibold text-text">{area.title}</h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
