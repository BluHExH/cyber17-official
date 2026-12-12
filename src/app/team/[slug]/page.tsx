import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMemberBySlug, members } from "@/data/members";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return members.filter((m) => m.isVisible).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) return { title: "Member Not Found" };
  return {
    title: member.name,
    description: member.bio,
  };
}

export default async function MemberPage({ params }: Props) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) notFound();

  return (
    <div className="py-16 lg:py-24">
      <div className="container-main max-w-3xl">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-cyan mb-8"
        >
          ← Back to Team
        </Link>

        <div className="rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/5 text-2xl font-bold text-cyan">
              {member.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <Badge variant={member.isFounder ? "cyan" : "violet"} className="mb-2">
                {member.role}
              </Badge>
              <h1 className="text-3xl font-bold text-text">{member.name}</h1>
              {member.title && (
                <p className="mt-1 text-text-muted">{member.title}</p>
              )}
            </div>
          </div>

          <p className="mt-8 text-text-muted leading-relaxed">{member.bio}</p>

          <div className="mt-8">
            <h2 className="text-xs font-medium uppercase tracking-wider text-text-muted mb-3">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill) => (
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
    </div>
  );
}
