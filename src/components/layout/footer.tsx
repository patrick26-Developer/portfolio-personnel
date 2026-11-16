"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

import { CtaButton } from "@/components/ui/cta-button";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";
import { useL } from "@/i18n/language-provider";

export function Footer() {
  const t = useT();
  const l = useL();

  return (
    <footer className="relative overflow-hidden px-4 pt-16 pb-8 sm:px-6">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-foreground/10">
              <Image
                src={site.logo}
                alt={site.shortName}
                fill
                className="object-contain p-0.5"
                sizes="44px"
              />
            </span>
            <div>
              <div className="font-heading text-base font-semibold">
                {site.name}
              </div>
              <div className="text-sm text-muted-foreground">
                {l(site.role)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[
              { href: site.socials.github, label: "GitHub", Icon: Github },
              {
                href: site.socials.linkedin,
                label: "LinkedIn",
                Icon: Linkedin,
              },
              { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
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
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  />
                }
              >
                <Icon />
              </CtaButton>
            ))}
            <CtaButton
              variant="solid"
              size="icon"
              aria-label={t.footer.backToTop}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp className="transition-transform duration-300 group-hover/cta:-translate-y-0.5" />
            </CtaButton>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-foreground/8 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.rightsReserved}
          </p>
          <p className="font-mono">
            {t.footer.designedBy}{" "}
            <span className="text-foreground">{site.shortName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
