import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Boutons d'action « premium » du portfolio (inspirés des shimmer/glow buttons de 21st.dev).
 * - shimmer : CTA principal, couleur d'accent + reflet discret au survol
 * - solid   : pilule contrastée (inverse du fond) pour les actions fortes secondaires
 * - glass   : bouton translucide (verre dépoli) pour les actions tertiaires
 * - ghost   : action discrète
 * Compose avec un lien via `render={<a … />}` + `nativeButton={false}` (base-ui).
 */
const ctaButtonVariants = cva(
  "group/cta relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap outline-none select-none transition-[transform,box-shadow,background-color,color] duration-300 ease-out focus-visible:ring-3 focus-visible:ring-ring/60 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        shimmer:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_0_rgb(255_255_255/0.18),0_1px_2px_0_rgb(0_0_0/0.15)] hover:bg-[color-mix(in_oklch,var(--primary),var(--foreground)_10%)]",
        solid:
          "bg-foreground text-background shadow-[0_1px_2px_0_rgb(0_0_0/0.2)] hover:bg-foreground/90",
        glass:
          "bg-foreground/[0.03] text-foreground ring-1 ring-foreground/12 ring-inset hover:bg-foreground/[0.07] hover:ring-foreground/20",
        ghost:
          "text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground",
      },
      size: {
        sm: "h-9 px-4 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-10 px-5 text-sm [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 px-6 text-sm sm:text-[0.95rem] [&_svg:not([class*='size-'])]:size-4",
        icon: "size-10 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: { variant: "shimmer", size: "md" },
  },
);

type CtaButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof ctaButtonVariants>;

export function CtaButton({
  className,
  variant = "shimmer",
  size = "md",
  children,
  ...props
}: CtaButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="cta-button"
      className={cn(ctaButtonVariants({ variant, size }), className)}
      {...props}
    >
      {/* Reflet discret : un seul passage au survol, pas d'animation en boucle. */}
      {variant === "shimmer" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-[400%] motion-reduce:hidden"
        />
      )}
      {children}
    </ButtonPrimitive>
  );
}

export { ctaButtonVariants };
