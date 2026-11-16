import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Numéro de section affiché en mono (ex: "01"). */
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
  /** Variante plus petite pour les sous-sections (colonnes). */
  compact?: boolean;
  /** Contenu aligné à droite du titre (ex: un bouton « Voir tout »). */
  children?: React.ReactNode;
}

/** Sépare le dernier mot du titre pour le rendre en serif italique (accent éditorial). */
function splitTitle(title: string) {
  const i = title.trimEnd().lastIndexOf(" ");
  if (i === -1) return { head: "", tail: title };
  return { head: title.slice(0, i + 1), tail: title.slice(i + 1) };
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  compact = false,
  children,
}: SectionHeadingProps) {
  const { head, tail } = splitTitle(title);

  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6",
        compact ? "mb-8" : "mb-12 sm:mb-16",
        align === "center"
          ? "mx-auto max-w-3xl items-center text-center"
          : !compact && "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {(index || eyebrow) && (
          <div
            className={cn(
              "mb-5 flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase",
              align === "center" && "justify-center",
            )}
          >
            {index && <span className="text-primary">{index}</span>}
            {index && eyebrow && (
              <span className="h-px w-8 bg-gradient-to-r from-primary/70 to-transparent" />
            )}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h2
          className={cn(
            "leading-[1.05] font-semibold text-balance",
            compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl",
          )}
        >
          {head}
          <span className="font-serif font-normal tracking-normal text-foreground/70 italic">
            {tail}
          </span>
        </h2>
        {description && (
          <p
            className={cn(
              "mt-5 max-w-xl leading-relaxed text-muted-foreground",
              compact ? "text-sm sm:text-base" : "text-base sm:text-lg",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {children}
    </Reveal>
  );
}
