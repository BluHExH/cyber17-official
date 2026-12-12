import Link from "next/link";
import { siteSettings } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-main py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan font-bold">
                C17
              </div>
              <div>
                <div className="font-semibold text-text">Cyber 17 Official</div>
                <div className="text-xs text-text-muted tracking-wider uppercase">
                  {siteSettings.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm text-text-muted max-w-md leading-relaxed">
              {siteSettings.motto}
            </p>
            <p className="mt-3 text-sm text-text-muted max-w-md">
              Elite cyber security collective focused on Bug Bounty, Red Team,
              tool development, and AI security research.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Navigate</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>
                <Link href="/about" className="hover:text-cyan transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/founders"
                  className="hover:text-cyan transition-colors"
                >
                  Founders
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-cyan transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-cyan transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/expertise"
                  className="hover:text-cyan transition-colors"
                >
                  Expertise
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-cyan transition-colors"
                >
                  Contact / Hire
                </Link>
              </li>
              {siteSettings.github && (
                <li>
                  <a
                    href={siteSettings.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan transition-colors"
                  >
                    GitHub
                  </a>
                </li>
              )}
              {siteSettings.telegram && (
                <li>
                  <a
                    href={siteSettings.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan transition-colors"
                  >
                    Telegram
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {year} Cyber 17 Official. All rights reserved.</p>
          <p className="tracking-wide">DEFEND · DISRUPT · DOMINATE</p>
        </div>
      </div>
    </footer>
  );
}
