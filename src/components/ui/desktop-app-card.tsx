"use client";

import { Github, Plus } from "lucide-react";
import Image from "next/image";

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
import { WindowFrame } from "@/components/ui/window-frame";
import type { DesktopApp } from "@/data/desktop-apps";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

function initialsOf(name: string) {
  return name.slice(0, 2).toUpperCase();
}

export function DesktopAppCard({ app }: { app: DesktopApp }) {
  const t = useT();
  const l = useL();
  const initials = initialsOf(app.name);
  const cover = app.screens?.[0];
  const statusLabel = t.desktopStatus[app.status];
  const tone = app.status === "published" ? "live" : "dev";

  return (
    <Dialog>
      <SpotlightCard className="h-full p-3">
        <WindowFrame
          title={app.name}
          cover={cover}
          alt={app.name}
          initials={initials}
        />

        <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            {app.icon && (
              <span className="flex size-7 items-center justify-center overflow-hidden rounded-lg ring-1 ring-foreground/10">
                <Image
                  src={app.icon}
                  alt={`Icône ${app.name}`}
                  width={28}
                  height={28}
                  className="size-full object-cover"
                />
              </span>
            )}
            <h3 className="text-2xl font-semibold">{app.name}</h3>
            <StatusPill tone={tone} className="ml-auto">
              {statusLabel}
            </StatusPill>
          </div>
          {app.platforms && app.platforms.length > 0 && (
            <div className="mt-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              {app.platforms.join(" · ")}
            </div>
          )}
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {l(app.tagline)}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {app.tech.map((tech) => (
              <TechTag key={tech} label={tech} />
            ))}
          </div>

          <div className="mt-auto flex items-center gap-2 pt-7">
            <DialogTrigger
              render={
                <CtaButton size="sm">
                  <Plus className="transition-transform duration-300 group-hover/cta:rotate-90" />
                  {t.desktop.details}
                </CtaButton>
              }
            />
            {app.repoUrl && (
              <CtaButton
                size="sm"
                variant="glass"
                nativeButton={false}
                render={
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Github />
                {t.desktop.code}
              </CtaButton>
            )}
          </div>
        </div>
      </SpotlightCard>

      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {app.platforms && (
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {app.platforms.join(" · ")}
              </span>
            )}
            <StatusPill tone={tone}>{statusLabel}</StatusPill>
          </div>
          <DialogTitle className="font-heading text-2xl">
            {app.name}
          </DialogTitle>
          <DialogDescription className="leading-relaxed">
            {l(app.description)}
          </DialogDescription>
        </DialogHeader>

        {app.screens && app.screens.length > 0 && (
          <Carousel className="px-8">
            <CarouselContent>
              {app.screens.map((src) => (
                <CarouselItem key={src}>
                  <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
                    <Image
                      src={src}
                      alt={app.name}
                      width={1200}
                      height={750}
                      className="h-auto w-full object-cover object-top"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {app.screens.length > 1 && (
              <>
                <CarouselPrevious />
                <CarouselNext />
              </>
            )}
          </Carousel>
        )}

        <div className="flex flex-wrap gap-1.5">
          {app.tech.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>

        {app.repoUrl && (
          <div className="flex gap-2 pt-2">
            <CtaButton
              variant="glass"
              className="flex-1"
              nativeButton={false}
              render={
                <a
                  href={app.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Github />
              {t.desktop.viewSourceCode}
            </CtaButton>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
