"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/founders", label: "Founders" },
  { href: "/team", label: "Team" },
  { href: "/projects", label: "Projects" },
  { href: "/expertise", label: "Expertise" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container-main flex h-16 items-center justify-between lg:h-18">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan font-bold text-sm tracking-tight group-hover:bg-cyan/20 transition-colors">
            C17
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-wide text-text">
              Cyber 17
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted">
              Official
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-text-muted hover:text-text transition-colors rounded-lg hover:bg-surface"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden sm:block">
            <Button size="sm" variant="primary">
              Hire Us
            </Button>
          </Link>

          <button
            type="button"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-muted hover:text-text hover:border-border-strong"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden border-t border-border bg-surface overflow-hidden transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-main flex flex-col py-4 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 text-sm text-text-muted hover:text-text rounded-lg hover:bg-surface-elevated"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-2">
            <Button className="w-full" size="md">
              Hire Us
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
