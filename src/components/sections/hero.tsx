"use client";

import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

import { AnimatedCounter } from "@/components/motion/animated-counter";
import { CtaButton } from "@/components/ui/cta-button";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  };
}

/** Portrait façon « fiche » : photo nette, légende factuelle en dessous. */
function Portrait() {
  const t = useT();

  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease }}
      className="mx-auto w-full max-w-[22rem] rounded-[1.25rem] bg-card p-2 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)] ring-1 ring-foreground/10 lg:mx-0 lg:ml-auto lg:max-w-[25rem]"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted">
        <Image
          src={site.avatar}
          alt={site.name}
          fill
          priority
          sizes="(min-width: 1024px) 400px, 90vw"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1.5 text-xs">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="size-3.5" />
          {site.location}
        </span>
        <span className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {t.hero.available}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function Hero() {
  const t = useT();
  const l = useL();
  const [roleHead, roleTail] = l(site.role).split(" & ");

  return (
    <section
      id="accueil"
      className="relative px-4 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24"
    >
      {/* Fond : simple dégradé de surface, sans lueur décorative */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-muted/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <motion.p
              {...fadeUp(0)}
              className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
            >
              {site.name}
            </motion.p>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-5 text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              {/* Tiret insécable : « Full-Stack » ne se coupe jamais en deux lignes */}
              {roleHead.replaceAll("-", "\u2011")}{" "}
              <span className="font-serif font-normal tracking-normal text-primary italic sm:block">
                &amp; {roleTail}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
            >
              {l(site.bio)}
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <CtaButton
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => scrollToSection("contact")}
              >
                {t.hero.ctaContact}
                <ArrowRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
              </CtaButton>
              <CtaButton
                size="lg"
                variant="glass"
                className="w-full sm:w-auto"
                nativeButton={false}
                render={<a href={site.cvUrl} download={site.cvFilename} />}
              >
                <Download />
                {t.hero.downloadCv}
              </CtaButton>
              <div className="flex gap-2">
                {[
                  { href: site.socials.github, label: "GitHub", Icon: Github },
                  {
                    href: site.socials.linkedin,
                    label: "LinkedIn",
                    Icon: Linkedin,
                  },
                ].map(({ href, label, Icon }) => (
                  <CtaButton
                    key={label}
                    size="icon"
                    variant="ghost"
                    className="size-12"
                    aria-label={label}
                    nativeButton={false}
                    render={
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <Icon />
                  </CtaButton>
                ))}
              </div>
            </motion.div>
          </div>

          <Portrait />
        </div>

        {/* Chiffres clés */}
        <motion.dl
          {...fadeUp(0.35)}
          className="mt-20 grid grid-cols-2 border-y border-foreground/10 lg:mt-24 lg:grid-cols-4"
        >
          {site.stats.map((stat, i) => (
            <div
              key={stat.label.fr}
              className={cn(
                "flex flex-col-reverse px-2 py-7 sm:px-6",
                i % 2 === 1 && "border-l border-foreground/10",
                i >= 2 && "border-t border-foreground/10 lg:border-t-0",
                i >= 1 && "lg:border-l",
              )}
            >
              <dt className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {l(stat.label)}
              </dt>
              <dd className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                <AnimatedCounter
                  value={stat.value}
                  from={Number(stat.value) > 1000 ? 2015 : 0}
                  duration={1.2}
                />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
