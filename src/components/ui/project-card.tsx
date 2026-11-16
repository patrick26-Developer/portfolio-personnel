"use client";

import { ArrowUpRight, Github, Plus } from "lucide-react";
import Image from "next/image";

import { BrowserFrame } from "@/components/ui/browser-frame";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CtaButton } from "@/components/ui/cta-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StatusPill } from "@/components/ui/status-pill";
import { TechTag } from "@/components/ui/tech-tag";
import type { FeaturedProject } from "@/data/projects";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

function initialsOf(title: string) {
  return (
    title
      .split(/\s+/)
      .filter((w) => /^[A-Z0-9]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || title.slice(0, 2).toUpperCase()
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: FeaturedProject;
  index?: number;
}) {
  const t = useT();
  const l = useL();
  const title = l(project.title);
  const initials = initialsOf(title);

  return (
    <Dialog>
      <SpotlightCard className="h-full p-3">
        <BrowserFrame
          url={project.liveUrl}
          cover={project.cover}
          alt={title}
          initials={initials}
        />

        <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            {index !== undefined && (
              <span className="font-mono text-xs text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {t.categories[project.category]}
            </span>
            <StatusPill tone="live" className="ml-auto">
              {t.projectStatus[project.status]}
            </StatusPill>
            {project.mobileLogo && (
              <span className="flex size-6 items-center justify-center overflow-hidden rounded-full ring-1 ring-foreground/10">
                <Image
                  src={project.mobileLogo}
                  alt="Logo application mobile"
                  width={24}
                  height={24}
                  className="size-full object-cover"
                />
              </span>
            )}
          </div>

          <h3 className="mt-4 text-2xl font-semibold sm:text-[1.7rem]">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {l(project.tagline)}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((tech) => (
              <TechTag key={tech} label={tech} />
            ))}
            {project.tech.length > 4 && (
              <TechTag label={`+${project.tech.length - 4}`} withIcon={false} />
            )}
          </div>

          <div className="mt-auto flex items-center gap-2 pt-7">
            <CtaButton
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {t.projects.viewSite}
              <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </CtaButton>
            <DialogTrigger
              render={
                <CtaButton variant="glass" size="sm">
                  <Plus className="transition-transform duration-300 group-hover/cta:rotate-90" />
                  {t.projects.details}
                </CtaButton>
              }
            />
          </div>
        </div>
      </SpotlightCard>

      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {t.categories[project.category]}
            </span>
            <StatusPill tone="live">
              {t.projectStatus[project.status]}
              {project.year ? ` · ${project.year}` : ""}
            </StatusPill>
          </div>
          <DialogTitle className="font-heading text-2xl">{title}</DialogTitle>
          <DialogDescription className="leading-relaxed">
            {l(project.description)}
          </DialogDescription>
        </DialogHeader>

        {project.screens && project.screens.length > 0 && (
          <div className="space-y-2">
            {project.mobileScreens && (
              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {t.projects.previewWeb}
              </p>
            )}
            <Carousel className="px-8">
              <CarouselContent>
                {project.screens.map((src) => (
                  <CarouselItem key={src}>
                    <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
                      <Image
                        src={src}
                        alt={title}
                        width={1200}
                        height={750}
                        className="h-auto w-full object-cover object-top"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {project.screens.length > 1 && (
                <>
                  <CarouselPrevious />
                  <CarouselNext />
                </>
              )}
            </Carousel>
          </div>
        )}

        {project.mobileScreens && project.mobileScreens.length > 0 && (
          <div className="space-y-2">
            <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              {t.projects.previewMobile}
            </p>
            <Carousel className="px-8">
              <CarouselContent>
                {project.mobileScreens.map((src) => (
                  <CarouselItem key={src} className="basis-1/2 sm:basis-1/3">
                    <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
                      <Image
                        src={src}
                        alt={`${title} — mobile`}
                        width={720}
                        height={1520}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {project.mobileScreens.length > 1 && (
                <>
                  <CarouselPrevious />
                  <CarouselNext />
                </>
              )}
            </Carousel>
          </div>
        )}

        {project.achievements && project.achievements.length > 0 && (
          <ul className="space-y-2 rounded-xl bg-foreground/[0.03] p-4 text-sm text-muted-foreground ring-1 ring-foreground/8">
            {project.achievements.map((a) => (
              <li key={a.fr} className="flex gap-2.5">
                <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-primary" />
                {l(a)}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>

        <div className="flex gap-2 pt-2">
          <CtaButton
            className="flex-1"
            nativeButton={false}
            render={
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            {t.projects.viewSite}
            <ArrowUpRight />
          </CtaButton>
          {project.repoUrl && (
            <CtaButton
              variant="glass"
              nativeButton={false}
              render={
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Github />
              {t.projects.code}
            </CtaButton>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
