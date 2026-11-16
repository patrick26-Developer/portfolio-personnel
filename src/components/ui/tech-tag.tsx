import { TechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

/** Tag technique compact (icône de marque monochrome + nom en mono). */
export function TechTag({
  label,
  withIcon = true,
  className,
}: {
  label: string;
  withIcon?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md bg-foreground/[0.04] px-2 font-mono text-[11px] text-muted-foreground ring-1 ring-foreground/8 ring-inset",
        className,
      )}
    >
      {withIcon && <TechIcon label={label} className="size-3" />}
      {label}
    </span>
  );
}
