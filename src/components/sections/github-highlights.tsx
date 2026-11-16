"use client";

import { ArrowUpRight, Github } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechTag } from "@/components/ui/tech-tag";
import { githubHighlights } from "@/data/projects";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

export function GithubHighlights() {
  const t = useT();
  const l = useL();

  return (
    <section className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow={t.github.eyebrow}
          title={t.github.title}
          description={t.github.description}
        >
          <CtaButton
            variant="solid"
            className="self-start md:self-end"
            nativeButton={false}
            render={
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Github />
            {t.github.viewAll}
            <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </CtaButton>
        </SectionHeading>

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {githubHighlights.map((repo) => (
            <RevealItem key={repo.repo} className="h-full">
              <a
                href={`${site.socials.github}/${repo.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-foreground/[0.05] ring-1 ring-foreground/10">
                      <Github className="size-4.5" />
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-full text-muted-foreground ring-1 ring-foreground/10 transition-all duration-300 group-hover/spot:rotate-45 group-hover/spot:bg-primary group-hover/spot:text-primary-foreground group-hover/spot:ring-primary">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{l(repo.name)}</h3>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground/80">
                    /{repo.repo}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {l(repo.description)}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {repo.tech.map((tech) => (
                      <TechTag key={tech} label={tech} />
                    ))}
                  </div>
                </SpotlightCard>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
