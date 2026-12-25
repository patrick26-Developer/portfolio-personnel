"use client";

import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { CtaButton } from "@/components/ui/cta-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { DiplomaDocument } from "@/data/diplomas";
import { useT } from "@/i18n/dictionary";
import { useL, useLanguage } from "@/i18n/language-provider";
import { formatFileSize } from "@/lib/format";
import { cn } from "@/lib/utils";

interface DiplomaViewerProps {
  /** Document à afficher — `null` ferme le lecteur. */
  doc: DiplomaDocument | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Lien vers la fiche de vérification officielle (2i). */
  verifyUrl?: string;
}

/**
 * Lecteur de document PDF : affiche les pages redressées (images générées depuis
 * le PDF) pour un rendu fiable sur tous les navigateurs, avec navigation
 * clavier/flèches, ouverture du PDF brut et téléchargement.
 */
export function DiplomaViewer({
  doc,
  open,
  onOpenChange,
  verifyUrl,
}: DiplomaViewerProps) {
  const t = useT();
  const l = useL();
  const { lang } = useLanguage();
  const [page, setPage] = useState(0);

  const pageCount = doc?.previews.length ?? 0;

  useEffect(() => {
    if (!open || pageCount < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      // Phase de capture : la boîte de dialogue (focus trap) intercepte les
      // événements clavier avant qu'ils n'atteignent window en phase de bulle.
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setPage((p) => (p + 1) % pageCount);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPage((p) => (p - 1 + pageCount) % pageCount);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, pageCount]);

  if (!doc) return null;

  const goPrev = () => setPage((p) => (p - 1 + pageCount) % pageCount);
  const goNext = () => setPage((p) => (p + 1) % pageCount);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-[calc(100%-1.5rem)] gap-4 overflow-y-auto p-4 sm:max-w-4xl sm:p-5">
        <DialogHeader className="pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-primary uppercase ring-1 ring-primary/20 ring-inset">
              {l(doc.tag)}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              PDF · {pageCount} {t.diplomas.pagesLabel} ·{" "}
              {formatFileSize(doc.sizeBytes, lang)}
            </span>
          </div>
          <DialogTitle className="font-heading text-xl sm:text-2xl">
            {l(doc.title)}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {l(doc.description)}
          </DialogDescription>
        </DialogHeader>

        {pageCount > 0 && (
          <div className="relative overflow-hidden rounded-xl bg-foreground/[0.04] p-2 ring-1 ring-foreground/10 sm:p-3">
            {doc.previews.map((preview, index) => (
              <div
                key={preview.src}
                className={cn(
                  "overflow-hidden rounded-lg bg-white ring-1 ring-foreground/10",
                  index !== page && "hidden",
                )}
              >
                {/* Toutes les pages sont chargées à l'ouverture pour un
                    changement de page instantané (aucun flash blanc). */}
                <Image
                  src={preview.src}
                  alt={`${l(doc.title)} — ${t.diplomas.page} ${index + 1}`}
                  width={preview.width}
                  height={preview.height}
                  loading="eager"
                  sizes="(min-width: 1024px) 880px, 95vw"
                  className="mx-auto block h-auto max-h-[60vh] w-auto max-w-full"
                />
              </div>
            ))}

            {pageCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.diplomas.previousPage}
                  className="absolute top-1/2 left-4 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm ring-1 ring-foreground/10 backdrop-blur transition-colors hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none sm:left-5"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.diplomas.nextPage}
                  className="absolute top-1/2 right-4 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm ring-1 ring-foreground/10 backdrop-blur transition-colors hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none sm:right-5"
                >
                  <ChevronRight className="size-4" />
                </button>
              </>
            )}
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {pageCount > 1 && (
              <>
                <span
                  aria-live="polite"
                  className="font-mono text-xs text-muted-foreground"
                >
                  {t.diplomas.page} {page + 1} {t.diplomas.of} {pageCount}
                </span>
                <div className="flex items-center gap-1.5">
                  {doc.previews.map((preview, index) => (
                    <button
                      key={preview.src}
                      type="button"
                      onClick={() => setPage(index)}
                      aria-label={`${t.diplomas.page} ${index + 1}`}
                      aria-current={index === page ? "true" : undefined}
                      className={cn(
                        "size-2 cursor-pointer rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
                        index === page
                          ? "bg-primary"
                          : "bg-foreground/20 hover:bg-foreground/40",
                      )}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {verifyUrl && (
              <CtaButton
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <ShieldCheck />
                {t.diplomas.verificationLinkShort}
              </CtaButton>
            )}
            <CtaButton
              variant="glass"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={doc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <ExternalLink />
              {t.diplomas.openPdf}
            </CtaButton>
            <CtaButton
              size="sm"
              nativeButton={false}
              render={<a href={doc.pdfUrl} download={doc.downloadFilename} />}
            >
              <Download />
              {t.diplomas.downloadPdf}
            </CtaButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
