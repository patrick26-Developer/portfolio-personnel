"use client";

import { Lock } from "lucide-react";
import Image from "next/image";

import { useT } from "@/i18n/dictionary";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  url: string;
  cover?: string;
  alt: string;
  initials: string;
  className?: string;
}

/**
 * Mockup de fenêtre navigateur. Affiche la vraie capture d'écran si `cover` est fournie,
 * sinon un placeholder de marque (jamais d'image cassée) en attendant que la capture soit ajoutée.
 * La capture zoome légèrement au survol de la carte parente (`group/spot`).
 */
export function BrowserFrame({
  url,
  cover,
  alt,
  initials,
  className,
}: BrowserFrameProps) {
  const t = useT();

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-background ring-1 ring-foreground/10",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-foreground/8 bg-foreground/[0.03] px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-foreground/[0.04] px-3 py-1 font-mono text-[10.5px] text-muted-foreground">
          <Lock className="size-2.5 shrink-0" />
          <span className="truncate">{url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {cover ? (
          <Image
            src={cover}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 92vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover/spot:scale-[1.02]"
          />
        ) : (
          <div className="bg-dots flex h-full w-full flex-col items-center justify-center gap-3">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 font-heading text-xl font-semibold text-primary ring-1 ring-primary/20">
              {initials}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {t.common.capturePending}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
