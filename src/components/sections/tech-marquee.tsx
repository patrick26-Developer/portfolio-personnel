"use client";

import { Marquee } from "@/components/ui/marquee";
import { skillGroups } from "@/data/skills";
import { useT } from "@/i18n/dictionary";
import { TechIcon } from "@/lib/tech-icons";

/** Noms de technos réels issus de `skills.ts` (libellés descriptifs exclus). */
const techs = skillGroups
  .flatMap((group) => group.items)
  .filter((item): item is string => typeof item === "string");

function TechChip({ label }: { label: string }) {
  return (
    <span className="flex h-10 items-center gap-2.5 rounded-full px-4 text-sm font-medium whitespace-nowrap text-muted-foreground ring-1 ring-foreground/8 transition-colors hover:text-foreground">
      <TechIcon label={label} className="size-4" />
      {label}
    </span>
  );
}

export function TechMarquee() {
  const t = useT();

  return (
    <section
      aria-label={t.stack.label}
      className="relative border-y border-foreground/8 py-8"
    >
      <p className="mb-6 text-center font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {t.stack.label}
      </p>
      <Marquee duration="60s">
        {techs.map((label) => (
          <TechChip key={label} label={label} />
        ))}
      </Marquee>
    </section>
  );
}
