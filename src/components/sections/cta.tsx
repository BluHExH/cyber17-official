import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-surface px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-96 rounded-full bg-cyan/10 blur-[80px]" />
          </div>

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Ready to work with Cyber 17?
            </h2>
            <p className="mt-4 text-text-muted max-w-xl mx-auto">
              Whether you need elite security research, custom tooling, red team
              engagement, or collaboration — we&apos;re ready.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg">Get in Touch</Button>
              </Link>
              <Link href="/team">
                <Button size="lg" variant="outline">
                  Meet the Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
