import { Hero } from "@/components/sections/hero";
import { FoundersPreview } from "@/components/sections/founders-preview";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { ExpertisePreview } from "@/components/sections/expertise-preview";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FoundersPreview />
      <ProjectsPreview />
      <ExpertisePreview />
      <CTA />
    </>
  );
}
