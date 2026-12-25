"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";

export function Contact() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Le titre « Travaillons ensemble » : dernier mot en serif italique.
  const words = t.contact.title.split(" ");
  const tail = words.pop();

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Grand bloc CTA avec bordure animée */}
        <Reveal>
          <div className="rounded-[1.75rem] bg-card ring-1 ring-foreground/10">
            <div className="relative isolate overflow-hidden rounded-[1.75rem] px-6 py-16 text-center sm:px-12 sm:py-24">
              <div className="mb-6 flex items-center justify-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                <span className="text-primary">10</span>
                <span className="h-px w-8 bg-gradient-to-r from-primary/70 to-transparent" />
                <span>{t.contact.eyebrow}</span>
              </div>

              <h2 className="mx-auto max-w-4xl text-4xl leading-[1.02] font-semibold text-balance sm:text-6xl">
                {words.join(" ")}{" "}
                <span className="font-serif font-normal tracking-normal text-foreground/70 italic">
                  {tail}
                </span>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-base text-muted-foreground sm:text-lg">
                {t.contact.description}
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <CtaButton
                  size="lg"
                  className="w-full sm:w-auto"
                  nativeButton={false}
                  render={<a href={`mailto:${site.email}`} />}
                >
                  <Mail />
                  {t.contact.emailMe}
                  <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </CtaButton>
                <CtaButton
                  size="lg"
                  variant="glass"
                  className="w-full font-mono text-xs sm:w-auto"
                  onClick={copyEmail}
                  aria-label={`${t.contact.copy} ${site.email}`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "ok" : "copy"}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="flex"
                    >
                      {copied ? (
                        <Check className="size-4 text-emerald-500" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                  {copied ? t.contact.copied : site.email}
                </CtaButton>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2">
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
                    variant="glass"
                    size="icon"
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
            </div>
          </div>
        </Reveal>

        {/* Coordonnées directes */}
        <p className="mt-14 mb-5 text-center font-mono text-xs tracking-widest text-muted-foreground uppercase">
          {t.contact.reachDirectly}
        </p>
        <RevealGroup className="grid gap-4 sm:grid-cols-3">
          <RevealItem className="h-full">
            <SpotlightCard className="h-full gap-1 p-6">
              <Mail className="mb-4 size-5 text-primary" />
              <div className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {t.contact.email}
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 text-sm font-medium break-all transition-colors hover:text-primary"
              >
                {site.email}
              </a>
              <a
                href={`mailto:${site.emailSecondary}`}
                className="text-xs break-all text-muted-foreground transition-colors hover:text-primary"
              >
                {site.emailSecondary}
              </a>
            </SpotlightCard>
          </RevealItem>
          <RevealItem className="h-full">
            <SpotlightCard className="h-full gap-1 p-6">
              <Phone className="mb-4 size-5 text-primary" />
              <div className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {t.contact.phone}
              </div>
              <a
                href={site.phoneHref}
                className="mt-1 text-sm font-medium transition-colors hover:text-primary"
              >
                {site.phone}
              </a>
              <a
                href={site.phoneSecondaryHref}
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {site.phoneSecondary}
              </a>
            </SpotlightCard>
          </RevealItem>
          <RevealItem className="h-full">
            <SpotlightCard className="h-full gap-1 p-6">
              <MapPin className="mb-4 size-5 text-primary" />
              <div className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {t.contact.location}
              </div>
              <div className="mt-1 text-sm font-medium">{site.location}</div>
            </SpotlightCard>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
