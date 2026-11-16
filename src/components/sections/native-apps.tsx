"use client";

import { MonitorSmartphone } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { DesktopAppCard } from "@/components/ui/desktop-app-card";
import { MobileAppCard } from "@/components/ui/mobile-app-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { desktopApps } from "@/data/desktop-apps";
import { mobileApps } from "@/data/mobile-apps";
import { useT } from "@/i18n/dictionary";

/**
 * Applications Mobile et Desktop côte à côte : chaque colonne garde sa propre ancre
 * (#mobile, #desktop) pour la navigation, mais partagent un même bloc visuel tant
 * qu'il n'y a qu'une app par plateforme — évite deux sections à moitié vides.
 */
export function NativeApps() {
  const t = useT();

  return (
    <section className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:gap-8">
        <div id="mobile" className="flex flex-col">
          <SectionHeading
            compact
            index="02"
            eyebrow={t.mobile.eyebrow}
            title={t.mobile.title}
            description={t.mobile.description}
          />
          <div className="grid flex-1 gap-5">
            {mobileApps.map((app, i) => (
              <Reveal key={app.slug} delay={i * 0.08} className="h-full">
                <MobileAppCard app={app} />
              </Reveal>
            ))}
          </div>
        </div>

        <div id="desktop" className="flex flex-col">
          <SectionHeading
            compact
            index="03"
            eyebrow={t.desktop.eyebrow}
            title={t.desktop.title}
            description={t.desktop.description}
          />
          {desktopApps.length > 0 ? (
            <div className="grid flex-1 gap-5">
              {desktopApps.map((app, i) => (
                <Reveal
                  key={app.slug}
                  delay={0.1 + i * 0.08}
                  className="h-full"
                >
                  <DesktopAppCard app={app} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl p-10 text-center ring-1 ring-foreground/10 ring-dashed">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <MonitorSmartphone className="size-6" />
              </span>
              <h3 className="text-base font-semibold">
                {t.desktop.emptyTitle}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t.desktop.emptyDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
