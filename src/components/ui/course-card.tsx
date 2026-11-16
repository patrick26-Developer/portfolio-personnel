"use client";

import { ArrowUpRight, Clock, Github, Layers, Plus } from "lucide-react";

import { BrowserFrame } from "@/components/ui/browser-frame";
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
import type { Course } from "@/data/courses";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

function initialsOf(language: string) {
  return language.slice(0, 2).toUpperCase();
}

export function CourseCard({ course }: { course: Course }) {
  const t = useT();
  const l = useL();
  const title = l(course.title);
  const initials = initialsOf(course.language);
  const isAvailable = course.status === "available";
  const primaryUrl = course.siteUrl ?? course.repoUrl;
  const tone = isAvailable ? "live" : "soon";

  return (
    <Dialog>
      <SpotlightCard className="h-full p-3">
        <BrowserFrame
          url={primaryUrl ?? course.language}
          cover={course.cover}
          alt={title}
          initials={initials}
        />

        <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {course.language}
              {course.framework ? ` · ${course.framework}` : ""}
            </span>
            <StatusPill tone={tone} className="ml-auto">
              {t.courseStatus[course.status]}
            </StatusPill>
          </div>
          <h3 className="mt-4 text-xl font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {l(course.tagline)}
          </p>

          {course.curriculum && (
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Layers className="size-3.5 text-primary" />
              {l(course.curriculum)}
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {course.tech.slice(0, 4).map((tech) => (
              <TechTag key={tech} label={tech} />
            ))}
            {course.tech.length > 4 && (
              <TechTag label={`+${course.tech.length - 4}`} withIcon={false} />
            )}
          </div>

          <div className="mt-auto flex items-center gap-2 pt-7">
            {isAvailable && primaryUrl ? (
              <CtaButton
                size="sm"
                nativeButton={false}
                render={
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                {!course.siteUrl && <Github />}
                {t.courses.viewCourse}
                {course.siteUrl && (
                  <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                )}
              </CtaButton>
            ) : (
              <CtaButton size="sm" variant="glass" disabled>
                <Clock />
                {t.courseStatus.upcoming}
              </CtaButton>
            )}
            <DialogTrigger
              render={
                <CtaButton variant="glass" size="sm">
                  <Plus className="transition-transform duration-300 group-hover/cta:rotate-90" />
                  {t.courses.details}
                </CtaButton>
              }
            />
          </div>
        </div>
      </SpotlightCard>

      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {course.language}
              {course.framework ? ` · ${course.framework}` : ""}
            </span>
            <StatusPill tone={tone}>{t.courseStatus[course.status]}</StatusPill>
          </div>
          <DialogTitle className="font-heading text-2xl">{title}</DialogTitle>
          <DialogDescription className="leading-relaxed">
            {l(course.description)}
          </DialogDescription>
        </DialogHeader>

        {course.highlights && course.highlights.length > 0 && (
          <ul className="space-y-2 rounded-xl bg-foreground/[0.03] p-4 text-sm text-muted-foreground ring-1 ring-foreground/8">
            {course.highlights.map((h) => (
              <li key={h.fr} className="flex gap-2.5">
                <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-primary" />
                {l(h)}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5">
          {course.tech.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>

        {(course.siteUrl || course.repoUrl) && (
          <div className="flex gap-2 pt-2">
            {course.siteUrl && (
              <CtaButton
                className="flex-1"
                nativeButton={false}
                render={
                  <a
                    href={course.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                {t.courses.viewCourse}
                <ArrowUpRight />
              </CtaButton>
            )}
            {course.repoUrl && (
              <CtaButton
                variant="glass"
                className={course.siteUrl ? undefined : "flex-1"}
                nativeButton={false}
                render={
                  <a
                    href={course.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Github />
                {t.courses.viewSourceCode}
              </CtaButton>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
