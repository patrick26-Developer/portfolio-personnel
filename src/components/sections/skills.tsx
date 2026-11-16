"use client";

import {
  Code2,
  Database,
  Globe,
  Layers,
  LineChart,
  Sparkles,
  Wrench,
} from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { SkillCategoryKey } from "@/data/skills";
import { skillGroups, softSkills } from "@/data/skills";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";
import type { Localized } from "@/i18n/types";
import { TechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

const icons: Record<SkillCategoryKey, React.ElementType> = {
  frontend: Globe,
  backend: Layers,
  languages: Code2,
  databases: Database,
  dataScience: LineChart,
  aiTools: Sparkles,
  tools: Wrench,
};

/** Bento 3 colonnes : frontend et outils IA (catégories les plus fournies) s'élargissent. */
const spans: Partial<Record<SkillCategoryKey, string>> = {
  frontend: "lg:col-span-2",
  aiTools: "lg:col-span-2",
};

function isLocalized(item: string | Localized): item is Localized {
  return typeof item === "object";
}

export function Skills() {
  const t = useT();
  const l = useL();

  return (
    <section id="competences" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.category] ?? Code2;
            return (
              <RevealItem
                key={group.category}
                className={cn("h-full", spans[group.category])}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">
                    {t.skillCategories[group.category]}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => {
                      const label = isLocalized(item) ? l(item) : item;
                      const key = isLocalized(item) ? item.fr : item;
                      return (
                        <span
                          key={key}
                          className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-foreground/[0.04] px-2.5 text-xs font-medium text-foreground/85 ring-1 ring-foreground/8 ring-inset transition-colors hover:bg-primary/10 hover:text-primary"
                        >
                          <TechIcon label={label} className="size-3.5" />
                          {label}
                        </span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl p-6 ring-1 ring-foreground/8 sm:flex-row sm:items-baseline sm:gap-8">
          <h3 className="shrink-0 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {t.skills.qualities}
          </h3>
          <ul className="flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-foreground/85">
            {softSkills.map((quality, i) => (
              <li key={quality.fr} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden className="text-muted-foreground/50">
                    ·
                  </span>
                )}
                {l(quality)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
