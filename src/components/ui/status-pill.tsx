import { cn } from "@/lib/utils";

type Tone = "live" | "dev" | "soon";

const tones: Record<Tone, { pill: string; dot: string }> = {
  live: {
    pill: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  dev: {
    pill: "bg-sky-500/10 text-sky-700 ring-sky-500/25 dark:text-sky-300",
    dot: "bg-sky-500",
  },
  soon: {
    pill: "bg-foreground/[0.05] text-muted-foreground ring-foreground/10",
    dot: "bg-muted-foreground",
  },
};

/** Pastille de statut (point coloré + libellé). */
export function StatusPill({
  tone,
  children,
  className,
}: {
  tone: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium whitespace-nowrap ring-1 ring-inset",
        t.pill,
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span
          className={cn("relative inline-flex size-1.5 rounded-full", t.dot)}
        />
      </span>
      {children}
    </span>
  );
}
