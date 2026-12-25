"use client";

import {
  ArrowUpRight,
  Download,
  Eye,
  FileText,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { DiplomaViewer } from "@/components/ui/diploma-viewer";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { diploma } from "@/data/diplomas";
import { useT } from "@/i18n/dictionary";
import { useL, useLanguage } from "@/i18n/language-provider";
import { formatFileSize } from "@/lib/format";

export function Diplomas() {
  const t = useT();
  const l = useL();
  const { lang } = useLanguage();
  const [activeDocId, setActiveDocId] = useState<string | null>(null);

  const original =
    diploma.documents.find((doc) => doc.id === "original") ??
    diploma.documents[0];
  const cover = original.previews[0];
  const activeDoc =
    diploma.documents.find((doc) => doc.id === activeDocId) ?? null;

  return (
    <section id="diplomes" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          eyebrow={t.diplomas.eyebrow}
          title={t.diplomas.title}
          description={t.diplomas.description}
        />

        <RevealGroup className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Aperçu réel du diplôme (page 1) — clic pour ouvrir le lecteur */}
          <RevealItem className="h-full">
            <SpotlightCard className="h-full p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 pt-1 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  <FileText className="size-3.5 text-primary" />
                  {t.diplomas.previewCaption} · PDF · {original.pageCount}{" "}
                  {t.diplomas.pagesLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary ring-1 ring-primary/20 ring-inset">
                  <ShieldCheck className="size-3.5" />
                  {t.diplomas.officialBadge}
                </span>
              </div>

              <div className="flex flex-1 items-center">
                <button
                  type="button"
                  onClick={() => setActiveDocId(original.id)}
                  aria-label={`${t.diplomas.viewDocument} — ${l(original.title)}`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
                >
                  <Image
                    src={cover.src}
                    alt={`${l(original.title)} — ${t.diplomas.page} 1`}
                    width={cover.width}
                    height={cover.height}
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 px-1.5 pt-3 pb-1 font-mono text-[11px] text-muted-foreground">
                <span>
                  PDF · {original.pageCount} {t.diplomas.pagesLabel} ·{" "}
                  {formatFileSize(original.sizeBytes, lang)}
                </span>
                <span>{t.diplomas.previewHint}</span>
              </div>
            </SpotlightCard>
          </RevealItem>

          {/* Faits marquants + vérification officielle + actions */}
          <RevealItem className="h-full">
            <SpotlightCard className="h-full p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <GraduationCap className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                    {diploma.period}
                  </div>
                  <h3 className="mt-1 font-heading text-xl font-semibold sm:text-2xl">
                    {l(diploma.title)}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm font-medium text-foreground/90 sm:text-base">
                {l(diploma.field)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {diploma.school}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-foreground/8 pt-5">
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    {t.diplomas.academicYear}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{diploma.period}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    {t.diplomas.mention}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">
                    {l(diploma.mention)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    {t.diplomas.matricule}
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-medium sm:text-sm">
                    {diploma.matricule}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    {t.diplomas.issuedAt}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">
                    {l(diploma.issuedAt)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-xl bg-foreground/[0.03] p-4 ring-1 ring-foreground/8">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  <span className="text-sm font-semibold">
                    {t.diplomas.verificationTitle}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-x-1.5 font-mono text-[11px]">
                  <span className="text-muted-foreground">
                    {t.diplomas.documentNumber} :
                  </span>
                  <span className="font-medium break-all text-foreground">
                    {diploma.documentNumber}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t.diplomas.verificationHint}
                </p>
                <ul className="mt-2.5 space-y-1 text-xs text-muted-foreground">
                  {diploma.authorities.map((authority) => (
                    <li key={authority.name} className="flex flex-wrap gap-x-1">
                      <span>{l(authority.label)} :</span>
                      <span className="font-medium text-foreground">
                        {authority.name}
                      </span>
                      {authority.role && <span>— {l(authority.role)}</span>}
                      {authority.date && (
                        <span className="font-mono">· {authority.date}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <a
                  href={diploma.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded text-xs font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/60"
                >
                  <ShieldCheck className="size-3.5" />
                  {t.diplomas.verificationLink}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <CtaButton
                  className="flex-1"
                  onClick={() => setActiveDocId(original.id)}
                >
                  <Eye />
                  {t.diplomas.viewDocument}
                </CtaButton>
                <CtaButton
                  variant="glass"
                  className="flex-1"
                  nativeButton={false}
                  render={
                    <a
                      href={original.pdfUrl}
                      download={original.downloadFilename}
                    />
                  }
                >
                  <Download />
                  {t.diplomas.downloadPdf}
                </CtaButton>
              </div>
            </SpotlightCard>
          </RevealItem>
        </RevealGroup>

        {/* Tous les documents officiels (original + copie légalisée) */}
        <div className="mt-12">
          <div className="mb-5">
            <h3 className="font-heading text-xl font-semibold sm:text-2xl">
              {t.diplomas.documentsTitle}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.diplomas.documentsDescription}
            </p>
          </div>

          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {diploma.documents.map((doc) => (
              <RevealItem key={doc.id} className="h-full">
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                      <FileText className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-heading text-base font-semibold sm:text-lg">
                        {l(doc.title)}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {l(doc.description)}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                        PDF · {doc.pageCount} {t.diplomas.pagesLabel} ·{" "}
                        {formatFileSize(doc.sizeBytes, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <CtaButton
                      size="sm"
                      variant="glass"
                      onClick={() => setActiveDocId(doc.id)}
                    >
                      <Eye />
                      {t.diplomas.viewDocument}
                    </CtaButton>
                    <CtaButton
                      size="sm"
                      nativeButton={false}
                      render={
                        <a href={doc.pdfUrl} download={doc.downloadFilename} />
                      }
                    >
                      <Download />
                      {t.diplomas.download}
                    </CtaButton>
                  </div>
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>

      <DiplomaViewer
        key={activeDoc?.id ?? "closed"}
        doc={activeDoc}
        open={activeDoc !== null}
        onOpenChange={(open) => {
          if (!open) setActiveDocId(null);
        }}
        verifyUrl={diploma.verifyUrl}
      />
    </section>
  );
}
