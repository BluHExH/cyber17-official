import type { Metadata } from "next";
import Link from "next/link";
import { getFounders, getVisibleMembers } from "@/data/members";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the Cyber 17 Official team — selected members and leadership.",
};

export default function TeamPage() {
  const founders = getFounders();
  const members = getVisibleMembers();

  return (
    <div className="py-16 lg:py-24">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            People
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text">
            Team
          </h1>
          <p className="mt-4 text-text-muted leading-relaxed">
            53+ members strong. Below are our founders and a selection of core team
            members. Full roster is managed internally and expanded through the admin
            panel.
          </p>
        </div>

        {/* Founders strip */}
        <h2 className="text-xl font-semibold text-text mb-6">Founders</h2>
        <div className="grid gap-5 sm:grid-cols-2 mb-16">
          {founders.map((m) => (
            <Link
              key={m.id}
              href={`/team/${m.slug}`}
              className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:border-cyan/30"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/5 text-lg font-bold text-cyan">
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <Badge variant="cyan" className="mb-1">
                    {m.role}
                  </Badge>
                  <h3 className="font-semibold text-text group-hover:text-cyan transition-colors">
                    {m.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Members */}
        <h2 className="text-xl font-semibold text-text mb-6">Selected Members</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <Link
              key={m.id}
              href={`/team/${m.slug}`}
              className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:border-violet/30"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated text-sm font-bold text-text-muted">
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-text group-hover:text-violet transition-colors">
                    {m.name}
                  </h3>
                  <p className="text-xs text-text-muted">{m.title || m.role}</p>
                </div>
              </div>
              <p className="text-sm text-text-muted line-clamp-2">{m.bio}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {m.skills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-surface-elevated px-2 py-0.5 text-[11px] text-text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
