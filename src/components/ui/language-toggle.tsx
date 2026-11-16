"use client";

import { CtaButton } from "@/components/ui/cta-button";
import { useT } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/language-provider";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  const t = useT();

  return (
    <CtaButton
      variant="ghost"
      size="icon"
      aria-label={t.common.toggleLanguage}
      onClick={toggleLang}
      className="font-mono text-[11px] font-semibold tracking-wider"
    >
      {lang === "fr" ? "EN" : "FR"}
    </CtaButton>
  );
}
