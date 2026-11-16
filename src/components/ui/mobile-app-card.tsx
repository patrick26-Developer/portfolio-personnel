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
import { PhoneFrame } from "@/components/ui/phone-frame";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StatusPill } from "@/components/ui/status-pill";
import { TechTag } from "@/components/ui/tech-tag";
import type { MobileApp } from "@/data/mobile-apps";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

function initialsOf(name: string) {
  return name.slice(0, 2).toUpperCase();
}

export function MobileAppCard({ app }: { app: MobileApp }) {
  const t = useT();
  const l = useL();
  const initials = initialsOf(app.name);
  const cover = app.screens?.[0];
  const statusLabel = t.mobileStatus[app.status];
  const tone = app.status === "published" ? "live" : "dev";

  return (
    <Dialog>
      <SpotlightCard className="h-full p-3">
        <div className="relative overflow-hidden rounded-xl bg-foreground/[0.03] px-6 pt-8 ring-1 ring-foreground/8">
          <PhoneFrame
            cover={cover}
            alt={app.name}
            initials={initials}
            className="relative -mb-16 max-w-[200px] transition-transform duration-700 ease-out group-hover/spot:-translate-y-1.5"
          />
        </div>

        <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
          <div className="flex items-center gap-2">
            {app.logo && (
              <span className="flex size-7 items-center justify-center overflow-hidden rounded-lg ring-1 ring-foreground/10">
                <Image
                  src={app.logo}
                  alt={`Logo ${app.name}`}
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
                  {t.mobile.details}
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
                {t.mobile.code}
              </CtaButton>
            )}
          </div>
        </div>
      </SpotlightCard>

      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <StatusPill tone={tone}>
              {statusLabel} — {t.mobile.notOnStoresSuffix}
            </StatusPill>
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
                <CarouselItem key={src} className="basis-1/2 sm:basis-1/3">
                  <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
                    <Image
                      src={src}
                      alt={app.name}
                      width={720}
                      height={1520}
                      className="h-auto w-full object-cover"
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
              {t.mobile.viewSourceCode}
            </CtaButton>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
