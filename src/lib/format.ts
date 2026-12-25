import type { Lang } from "@/i18n/types";

/** Formate une taille de fichier en mégaoctets, avec séparateur décimal localisé. */
export function formatFileSize(bytes: number, lang: Lang) {
  const megabytes = bytes / (1024 * 1024);
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(megabytes);
  return `${formatted} ${lang === "fr" ? "Mo" : "MB"}`;
}
