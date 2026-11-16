"use client";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/data/projects";
import { useT } from "@/i18n/dictionary";

export function FeaturedProjects() {
  const t = useT();

  return (
    <section id="projets" className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <RevealGroup className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <RevealItem key={project.slug} className="h-full">
              <ProjectCard project={project} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
