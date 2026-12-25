import type { Localized } from "@/i18n/types";

export interface DiplomaPagePreview {
  src: string;
  width: number;
  height: number;
}

export interface DiplomaDocument {
  id: string;
  /** Libellé court affiché en en-tête du lecteur (ex: « Document original »). */
  tag: Localized;
  title: Localized;
  description: Localized;
  pdfUrl: string;
  /** Nom de fichier propre proposé au téléchargement (ASCII, sans espaces). */
  downloadFilename: string;
  /** Taille réelle en octets — affichée formatée en Mo. */
  sizeBytes: number;
  pageCount: number;
  previews: DiplomaPagePreview[];
}

export interface DiplomaAuthority {
  label: Localized;
  name: string;
  role?: Localized;
  /** Date de validation indiquée sur le registre 2i (JJ/MM/AAAA). */
  date?: string;
}

export interface Diploma {
  title: Localized;
  field: Localized;
  mention: Localized;
  period: string;
  school: string;
  issuedAt: Localized;
  matricule: string;
  documentNumber: string;
  /** Fiche publique du diplôme sur le système de vérification de l'institut 2i. */
  verifyUrl: string;
  authorities: DiplomaAuthority[];
  documents: DiplomaDocument[];
}

const PREVIEW_WIDTH = 1600;
const PREVIEW_HEIGHT = 1132;

/**
 * Diplôme réel : Licence Professionnelle (Génie Informatique, parcours
 * Développement Informatique, Mention Bien), année académique 2023-2024.
 * Sources : scan du diplôme (public/diplomes/) + fiche de vérification 2i
 * (document n° 2I-2026-DIP-991DF032A61136EF).
 */
export const diploma: Diploma = {
  title: {
    fr: "Licence Professionnelle",
    en: "Professional Bachelor's Degree",
  },
  field: {
    fr: "Génie Informatique — parcours Développement Informatique",
    en: "Computer Engineering — Software Development track",
  },
  mention: {
    fr: "Mention Bien",
    en: "Mention Bien (with honors)",
  },
  period: "2023 – 2024",
  school: "Institut International Polytechnique et Commerce (2i)",
  issuedAt: {
    fr: "Brazzaville, 21 déc. 2026",
    en: "Brazzaville, Dec 21, 2026",
  },
  matricule: "220303BZ0891",
  documentNumber: "2I-2026-DIP-991DF032A61136EF",
  verifyUrl:
    "https://2i-security.com/verification/verify/ac90041a-e1ef-4926-bceb-a336f0d7cc3c",
  authorities: [
    {
      label: { fr: "Signataire", en: "Signatory" },
      name: "Jean Mathurin NZIKOU",
      role: { fr: "Directeur Général", en: "Director General" },
    },
    {
      label: { fr: "Validé par", en: "Validated by" },
      name: "AMIRDANADIN Sita",
      date: "21/12/2026",
    },
  ],
  documents: [
    {
      id: "original",
      tag: { fr: "Document original", en: "Original document" },
      title: { fr: "Diplôme original", en: "Original diploma" },
      description: {
        fr: "Scan couleur du diplôme délivré par l'Institut International Polytechnique et Commerce (2i), avec signatures et cachet officiels.",
        en: "Colour scan of the diploma issued by the Institut International Polytechnique et Commerce (2i), with official signatures and seal.",
      },
      pdfUrl: "/diplomes/diplome-licence-informatique-2i.pdf",
      downloadFilename:
        "Diplome_Licence_Informatique_Patrick_Makosso_Bayonne.pdf",
      sizeBytes: 1052451,
      pageCount: 2,
      previews: [
        {
          src: "/diplomes/apercus/diplome-original-page-1.webp",
          width: PREVIEW_WIDTH,
          height: PREVIEW_HEIGHT,
        },
        {
          src: "/diplomes/apercus/diplome-original-page-2.webp",
          width: PREVIEW_WIDTH,
          height: PREVIEW_HEIGHT,
        },
      ],
    },
    {
      id: "legalise",
      tag: { fr: "Copie légalisée 2i", en: "Certified copy — 2i" },
      title: { fr: "Copie légalisée", en: "Certified copy" },
      description: {
        fr: "Copie revêtue de la mention « Copie certifiée conforme » et du cachet « Vu et approuvé » du campus de Brazzaville de l'institut 2i.",
        en: "Copy bearing the “Copie certifiée conforme” certification and the “Vu et approuvé” stamp of the 2i institute's Brazzaville campus.",
      },
      pdfUrl: "/diplomes/diplome-licence-informatique-2i-legalise.pdf",
      downloadFilename:
        "Diplome_Licence_Informatique_Patrick_Makosso_Bayonne_Legalise_2i.pdf",
      sizeBytes: 1007240,
      pageCount: 2,
      previews: [
        {
          src: "/diplomes/apercus/diplome-legalise-page-1.webp",
          width: PREVIEW_WIDTH,
          height: 1131,
        },
        {
          src: "/diplomes/apercus/diplome-legalise-page-2.webp",
          width: PREVIEW_WIDTH,
          height: 1131,
        },
      ],
    },
  ],
};
