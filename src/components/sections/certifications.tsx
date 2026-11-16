"use client";

import { Award, BadgeCheck, GraduationCap, ShieldCheck } from "lucide-react";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { certifications } from "@/data/certifications";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

export function Certifications() {
  const t = useT();
  const l = useL();

  return (
    <section
      id="certifications"
      className="relative px-4 py-24 sm:px-6 sm:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          eyebrow={t.certifications.eyebrow}
          title={t.certifications.title}
          description={t.certifications.description}
        />

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          {/* Certifications */}
          <RevealGroup className="space-y-3">
            {certifications.map((cert) => (
              <RevealItem key={cert.name}>
                <SpotlightCard className="flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Award className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-heading text-base font-semibold sm:text-lg">
                      {cert.name}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {cert.org} · {cert.date}
                    </div>
                  </div>
                  {cert.url ? (
                    <CtaButton
                      variant="glass"
                      size="sm"
                      className="self-start sm:self-center"
                      nativeButton={false}
                      render={
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <ShieldCheck />
                      {t.certifications.verify}
                    </CtaButton>
                  ) : (
                    <span className="inline-flex h-7 items-center gap-1.5 self-start rounded-full bg-emerald-500/10 px-3 text-xs font-medium text-emerald-700 ring-1 ring-emerald-500/25 ring-inset sm:self-center dark:text-emerald-300">
                      <BadgeCheck className="size-3.5" />
                      {t.certifications.certified}
                    </span>
                  )}
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Parcours académique — timeline */}
          <Reveal delay={0.15} className="h-full">
            <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-b from-primary/[0.08] to-transparent p-6 ring-1 ring-primary/15 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <GraduationCap className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">
                  {t.certifications.academicEducation}
                </h3>
              </div>

              <ol className="relative mt-8 space-y-8 border-l border-primary/25 pl-6">
                {site.education.map((edu) => (
                  <li key={edu.degree.fr} className="relative">
                    <span className="absolute top-1.5 -left-[1.95rem] flex size-3.5 items-center justify-center rounded-full bg-background ring-2 ring-primary">
                      <span className="size-1.5 rounded-full bg-primary" />
                    </span>
                    <div className="font-mono text-xs text-primary">
                      {edu.period}
                    </div>
                    <p className="mt-1.5 font-heading font-semibold">
                      {l(edu.degree)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {edu.school}
                    </p>
                    {edu.verifyUrl && (
                      <CtaButton
                        variant="ghost"
                        size="sm"
                        className="-ml-3 mt-2 text-primary hover:text-primary"
                        nativeButton={false}
                        render={
                          <a
                            href={edu.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <ShieldCheck />
                        {t.certifications.verifyDiploma}
                      </CtaButton>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
