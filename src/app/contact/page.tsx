import type { Metadata } from "next";
import { siteSettings } from "@/data/site";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Cyber 17 Official for engagements, collaboration, or hiring.",
};

export default function ContactPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-main max-w-2xl">
        <div className="mb-12">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">
            Connect
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text">
            Contact
          </h1>
          <p className="mt-4 text-text-muted leading-relaxed">
            Ready for a security engagement, custom tool development, collaboration,
            or just want to talk? Reach out.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-8 space-y-6">
          <div>
            <h2 className="text-sm font-medium text-text-muted mb-1">Email</h2>
            <a
              href={`mailto:${siteSettings.contactEmail}`}
              className="text-lg text-cyan hover:underline"
            >
              {siteSettings.contactEmail}
            </a>
          </div>

          {siteSettings.telegram && (
            <div>
              <h2 className="text-sm font-medium text-text-muted mb-1">Telegram</h2>
              <a
                href={siteSettings.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-cyan hover:underline"
              >
                Join / Message us
              </a>
            </div>
          )}

          {siteSettings.github && (
            <div>
              <h2 className="text-sm font-medium text-text-muted mb-1">GitHub</h2>
              <a
                href={siteSettings.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-cyan hover:underline"
              >
                cyber17-official
              </a>
            </div>
          )}

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-text-muted mb-4">
              For formal engagement requests, include scope, timeline, and preferred
              contact channel. We respond to authorized and legitimate inquiries only.
            </p>
            <a href={`mailto:${siteSettings.contactEmail}`}>
              <Button size="lg">Send Email</Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
