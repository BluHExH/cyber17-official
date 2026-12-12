import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteSettings, stats } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-violet/5 blur-[100px]" />
      </div>

      <div className="container-main relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/5 px-4 py-1.5 text-xs font-medium text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-glow" />
            Available for engagements & collaboration
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
            <span className="text-text">{siteSettings.heroTitle}</span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl font-medium tracking-[0.15em] text-cyan uppercase">
            {siteSettings.motto}
          </p>

          <p className="mt-6 text-base sm:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            {siteSettings.heroSubtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/founders">
              <Button size="lg">Meet the Founders</Button>
            </Link>
            <Link href="/projects">
              <Button size="lg" variant="outline">
                View Projects
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4 border-y border-border py-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-cyan tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-text-muted uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
