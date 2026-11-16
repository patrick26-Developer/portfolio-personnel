import { cn } from "@/lib/utils";

/**
 * Carte de base du portfolio : surface sobre, bordure fine qui se renforce au survol.
 * (Volontairement sans halo lumineux ni effet néon — rendu professionnel.)
 */
export function SpotlightCard({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "group/spot relative isolate flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/8 transition-[box-shadow,--tw-ring-color] duration-300 hover:shadow-[0_12px_32px_-16px_rgb(0_0_0/0.25)] hover:ring-foreground/16 dark:ring-foreground/10 dark:hover:ring-foreground/20",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
