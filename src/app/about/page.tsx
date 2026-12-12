import type { Metadata } from "next";
import { siteSettings } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Cyber 17 Official — our mission, philosophy, and values.",
};

export default function AboutPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-main max-w-3xl">
        <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
          About
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text">
          Cyber 17 Official
        </h1>
        <p className="mt-2 text-lg text-cyan tracking-wide">
          {siteSettings.motto}
        </p>

        <div className="mt-10 space-y-6 text-text-muted leading-relaxed">
          <p className="text-lg text-text">{siteSettings.aboutText}</p>

          <p>
            We operate at the intersection of offensive security research, defensive
            engineering, and advanced tooling. Our members combine deep technical skill
            with disciplined process — whether hunting critical vulnerabilities,
            simulating real adversaries, or building the next generation of security
            platforms.
          </p>

          <h2 className="pt-6 text-2xl font-bold text-text">Our Philosophy</h2>
          <ul className="space-y-3 list-none">
            <li className="flex gap-3">
              <span className="text-cyan shrink-0">▸</span>
              <span>
                <strong className="text-text">Defend first.</strong> Every tool and
                engagement is designed to strengthen systems, not destroy them.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan shrink-0">▸</span>
              <span>
                <strong className="text-text">Excellence over hype.</strong> We ship
                real, tested capabilities — not demos.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan shrink-0">▸</span>
              <span>
                <strong className="text-text">Collective strength.</strong> 53+ members
                coordinated around shared standards and continuous learning.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan shrink-0">▸</span>
              <span>
                <strong className="text-text">Responsible power.</strong> Authorized
                testing only. Clear ethics. Full accountability.
              </span>
            </li>
          </ul>

          <h2 className="pt-6 text-2xl font-bold text-text">What We Focus On</h2>
          <p>
            Bug Bounty programs, Red Team operations, Web & API security, OSINT,
            AI/LLM application security, and building production-grade security tools
            used by researchers and defenders.
          </p>
        </div>
      </div>
    </div>
  );
}
