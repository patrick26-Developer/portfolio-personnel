"use client";

import { Check, Palette as PaletteIcon } from "lucide-react";

import {
  PALETTE_SWATCHES,
  PALETTES,
  type Palette,
  usePalette,
} from "@/components/providers/palette-provider";
import { CtaButton } from "@/components/ui/cta-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useT } from "@/i18n/dictionary";
import { cn } from "@/lib/utils";

function Swatch({
  palette,
  className,
}: {
  palette: Palette;
  className?: string;
}) {
  const [light, dark] = PALETTE_SWATCHES[palette];
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-4 shrink-0 rounded-full ring-1 ring-foreground/15",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${light} 50%, ${dark} 50%)`,
      }}
    />
  );
}

/** Menu déroulant de choix de palette (navbar desktop). */
export function PalettePicker() {
  const t = useT();
  const { palette, setPalette } = usePalette();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <CtaButton
            variant="ghost"
            size="icon"
            aria-label={t.palette.label}
            title={t.palette.label}
          />
        }
      >
        <PaletteIcon className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t.palette.label}</DropdownMenuLabel>
          {PALETTES.map((p) => (
            <DropdownMenuItem
              key={p}
              onClick={() => setPalette(p)}
              className="gap-2.5"
            >
              <Swatch palette={p} />
              {t.palette.names[p]}
              {palette === p && <Check className="ml-auto size-3.5" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Rangée de pastilles (menu mobile). */
export function PaletteSwatches() {
  const t = useT();
  const { palette, setPalette } = usePalette();

  return (
    <div>
      <p className="mb-2.5 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
        {t.palette.label}
      </p>
      <div className="flex gap-2">
        {PALETTES.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPalette(p)}
            aria-label={t.palette.names[p]}
            aria-pressed={palette === p}
            title={t.palette.names[p]}
            className={cn(
              "flex size-9 items-center justify-center rounded-full ring-1 transition-colors",
              palette === p
                ? "ring-2 ring-primary"
                : "ring-foreground/10 hover:ring-foreground/30",
            )}
          >
            <Swatch palette={p} className="size-5" />
          </button>
        ))}
      </div>
    </div>
  );
}
