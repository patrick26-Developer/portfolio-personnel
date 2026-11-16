import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  /** Durée d'un cycle complet, ex: "40s". */
  duration?: string;
  reverse?: boolean;
}

/**
 * Défilement horizontal infini (contenu dupliqué), en pause au survol,
 * avec fondu sur les bords. Pur CSS — aucune dépendance.
 */
export function Marquee({
  children,
  className,
  duration = "40s",
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group/marquee relative flex overflow-hidden [--marquee-gap:0.75rem] [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
      style={{ "--marquee-duration": duration } as React.CSSProperties}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            "flex shrink-0 animate-marquee items-center gap-(--marquee-gap) pr-(--marquee-gap) group-hover/marquee:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
