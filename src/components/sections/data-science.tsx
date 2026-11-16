"use client";

import {
  ArrowUpRight,
  BarChart3,
  Grid3x3,
  Map as MapIcon,
  ScatterChart,
  Thermometer,
} from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechTag } from "@/components/ui/tech-tag";
import { dataVizProjects } from "@/data/projects";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";
import { cn } from "@/lib/utils";

const icons = [BarChart3, Thermometer, MapIcon, Grid3x3, ScatterChart];

/** Mise en page bento : les deux premières cartes sont plus larges. */
const spans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function DataScience() {
  const t = useT();
  const l = useL();

  return (
    <section id="data-science" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow={t.dataScience.eyebrow}
          title={t.dataScience.title}
          description={t.dataScience.description}
        />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {dataVizProjects.map((project, i) => {
            const Icon = icons[i % icons.length];
            return (
              <RevealItem
                key={project.repo}
                className={cn("h-full", spans[i] ?? "lg:col-span-2")}
              >
                <a
                  href={`${site.socials.github}/${project.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                        <Icon className="size-5" />
                      </span>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover/spot:translate-x-0.5 group-hover/spot:-translate-y-0.5 group-hover/spot:text-primary" />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">
                      {l(project.name)}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {l(project.description)}
                    </p>
                    <div className="relative mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <TechTag key={tech} label={tech} />
                      ))}
                    </div>
                  </SpotlightCard>
                </a>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
