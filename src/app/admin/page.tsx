import type { Metadata } from "next";
import Link from "next/link";
import { members } from "@/data/members";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminDashboard() {
  const visibleMembers = members.filter((m) => m.isVisible).length;
  const featuredProjects = projects.filter((p) => p.isFeatured).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-surface">
        <div className="container-main flex h-14 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-xs font-bold text-cyan">
              C17
            </div>
            <span className="text-sm font-semibold text-text">Admin Panel</span>
          </div>
          <Link href="/" className="text-sm text-text-muted hover:text-cyan">
            ← Back to Site
          </Link>
        </div>
      </div>

      <div className="container-main py-10">
        <h1 className="text-2xl font-bold text-text mb-2">Dashboard</h1>
        <p className="text-text-muted text-sm mb-8">
          Manage members, projects, and site content. Full auth + database integration
          coming in next phase.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="text-2xl font-bold text-cyan">{members.length}</div>
            <div className="text-xs text-text-muted mt-1">Total Members</div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="text-2xl font-bold text-violet">{visibleMembers}</div>
            <div className="text-xs text-text-muted mt-1">Visible on Site</div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="text-2xl font-bold text-amber">{projects.length}</div>
            <div className="text-xs text-text-muted mt-1">Projects</div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="text-2xl font-bold text-success">{featuredProjects}</div>
            <div className="text-xs text-text-muted mt-1">Featured</div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-semibold text-text mb-2">Members</h2>
            <p className="text-sm text-text-muted mb-4">
              Add, edit, hide/show member profiles and control order.
            </p>
            <span className="text-xs text-cyan">Schema ready · UI next phase</span>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-semibold text-text mb-2">Projects</h2>
            <p className="text-sm text-text-muted mb-4">
              Manage tools, status, tech stack, and featured flags.
            </p>
            <span className="text-xs text-cyan">Schema ready · UI next phase</span>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-semibold text-text mb-2">Site Settings</h2>
            <p className="text-sm text-text-muted mb-4">
              Hero text, motto, social links, SEO defaults.
            </p>
            <span className="text-xs text-cyan">Schema ready · UI next phase</span>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-amber/20 bg-amber/5 p-5 text-sm text-text-muted">
          <strong className="text-amber">Note:</strong> This is the foundation admin
          shell. Connect PostgreSQL + Drizzle, add Better Auth, and build CRUD forms to
          make it fully operational. All data models are already defined in{" "}
          <code className="text-cyan">src/db/schema.ts</code> and{" "}
          <code className="text-cyan">src/data/</code>.
        </div>
      </div>
    </div>
  );
}
