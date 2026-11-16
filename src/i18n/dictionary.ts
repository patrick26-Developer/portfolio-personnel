import { useLanguage } from "./language-provider";
import type { Lang } from "./types";

const dictionary = {
  fr: {
    nav: {
      accueil: "Accueil",
      projets: "Projets",
      "projets-web": "Web",
      mobile: "Mobile",
      desktop: "Desktop",
      "data-science": "Data Science",
      competences: "Compétences",
      certifications: "Certifications",
      formations: "Formations",
      contact: "Contact",
      downloadCv: "Télécharger le CV",
      openMenu: "Ouvrir le menu",
      letsTalk: "Discutons",
    },
    hero: {
      badge: "Disponible pour de nouvelles opportunités",
      ctaContact: "Discutons de votre projet",
      downloadCv: "Télécharger le CV",
      available: "Disponible",
    },
    stack: {
      label: "Les technologies de mon quotidien",
    },
    projects: {
      eyebrow: "Projets",
      title: "Applications en production",
      description:
        "Des produits réels, déployés et utilisés — pas des maquettes.",
      viewSite: "Voir le site",
      details: "Détails",
      code: "Code",
      previewWeb: "Aperçu web",
      previewMobile: "Aperçu application mobile",
    },
    projectStatus: {
      production: "En production",
      demo: "Démo",
    },
    categories: {
      fintech: "Fintech",
      mobility: "Mobilité",
      health: "Santé",
      saasAdmin: "SaaS / Admin",
    },
    mobile: {
      eyebrow: "Mobile",
      title: "Applications Mobiles",
      description:
        "Applications React Native en cours de développement — pas encore publiées sur le Play Store ou l'App Store.",
      details: "Détails",
      code: "Code",
      viewSourceCode: "Voir le code source",
      notOnStoresSuffix: "pas encore sur les stores",
    },
    mobileStatus: {
      development: "En développement",
      published: "Publiée",
    },
    desktop: {
      eyebrow: "Desktop",
      title: "Applications Desktop",
      description:
        "Logiciels bureautiques développés pour Windows / macOS / Linux.",
      emptyTitle: "Bientôt disponible",
      emptyDescription:
        "Les captures d'écran des projets desktop arrivent prochainement — cette section sera mise à jour dès qu'elles seront prêtes.",
      details: "Détails",
      code: "Code",
      viewSourceCode: "Voir le code source",
    },
    desktopStatus: {
      development: "En développement",
      published: "Publiée",
    },
    github: {
      eyebrow: "GitHub",
      title: "Autres projets notables",
      description: "Une sélection de dépôts personnels, web comme mobile.",
      viewAll: "Voir tout sur GitHub",
    },
    dataScience: {
      eyebrow: "Data Science",
      title: "Analyse & visualisation de données",
      description:
        "Projets Python / D3.js réalisés dans le cadre de mes certifications freeCodeCamp.",
    },
    skillCategories: {
      frontend: "Frontend",
      backend: "Backend",
      languages: "Langages",
      databases: "Bases de données",
      dataScience: "Data Science",
      aiTools: "Gestion & Outils IA",
      tools: "Outils",
    },
    skills: {
      eyebrow: "Compétences",
      title: "Stack technique",
      description: "Un socle full-stack complété par la data science.",
      qualities: "Qualités",
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Formations validées",
      description: "Certifications reconnues et parcours académique.",
      verify: "Vérifier",
      certified: "Certifié",
      academicEducation: "Formation académique",
      verifyDiploma: "Vérifier le diplôme",
    },
    courses: {
      eyebrow: "Formations",
      title: "Formations gratuites & partage de compétences",
      description:
        "Je transforme mon expertise en parcours pratiques et gratuits, ouverts à toute personne qui veut apprendre à coder.",
      viewCourse: "Accéder au cours",
      details: "Détails",
      code: "Code",
      viewSourceCode: "Voir le code source",
    },
    courseStatus: {
      available: "Disponible",
      upcoming: "Bientôt disponible",
    },
    contact: {
      eyebrow: "Contact",
      title: "Travaillons ensemble",
      description:
        "Disponible pour des opportunités en développement full-stack et data science.",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      copy: "Copier",
      copied: "Copié",
      readyToCollaborate: "Prêt à collaborer ?",
      readyDescription:
        "Échangeons sur votre projet ou votre besoin en recrutement.",
      emailMe: "M'écrire un email",
      reachDirectly: "Ou contactez-moi directement",
      call: "Appeler",
    },
    footer: {
      rightsReserved: "Tous droits réservés.",
      backToTop: "Retour en haut",
      designedBy: "Conçu & développé par",
    },
    palette: {
      label: "Palette de couleurs",
      names: {
        marine: "Marine",
        ember: "Braise",
        forest: "Forêt",
        bordeaux: "Bordeaux",
        graphite: "Graphite",
      },
    },
    common: {
      capturePending: "Capture à venir",
      toggleTheme: "Changer de thème",
      toggleLanguage: "Changer de langue",
    },
  },
  en: {
    nav: {
      accueil: "Home",
      projets: "Projects",
      "projets-web": "Web",
      mobile: "Mobile",
      desktop: "Desktop",
      "data-science": "Data Science",
      competences: "Skills",
      certifications: "Certifications",
      formations: "Courses",
      contact: "Contact",
      downloadCv: "Download CV",
      openMenu: "Open menu",
      letsTalk: "Let's talk",
    },
    hero: {
      badge: "Available for new opportunities",
      ctaContact: "Let's talk about your project",
      downloadCv: "Download CV",
      available: "Available",
    },
    stack: {
      label: "Technologies I work with every day",
    },
    projects: {
      eyebrow: "Projects",
      title: "Applications in production",
      description: "Real products, deployed and used — not mockups.",
      viewSite: "View site",
      details: "Details",
      code: "Code",
      previewWeb: "Web preview",
      previewMobile: "Mobile app preview",
    },
    projectStatus: {
      production: "In production",
      demo: "Demo",
    },
    categories: {
      fintech: "Fintech",
      mobility: "Mobility",
      health: "Health",
      saasAdmin: "SaaS / Admin",
    },
    mobile: {
      eyebrow: "Mobile",
      title: "Mobile Applications",
      description:
        "React Native applications currently in development — not yet published on the Play Store or App Store.",
      details: "Details",
      code: "Code",
      viewSourceCode: "View source code",
      notOnStoresSuffix: "not yet on the app stores",
    },
    mobileStatus: {
      development: "In development",
      published: "Published",
    },
    desktop: {
      eyebrow: "Desktop",
      title: "Desktop Applications",
      description: "Desktop software built for Windows / macOS / Linux.",
      emptyTitle: "Coming soon",
      emptyDescription:
        "Screenshots of the desktop projects are on their way — this section will be updated as soon as they're ready.",
      details: "Details",
      code: "Code",
      viewSourceCode: "View source code",
    },
    desktopStatus: {
      development: "In development",
      published: "Published",
    },
    github: {
      eyebrow: "GitHub",
      title: "Other notable projects",
      description: "A selection of personal repos, both web and mobile.",
      viewAll: "View all on GitHub",
    },
    dataScience: {
      eyebrow: "Data Science",
      title: "Data analysis & visualization",
      description:
        "Python / D3.js projects built as part of my freeCodeCamp certifications.",
    },
    skillCategories: {
      frontend: "Frontend",
      backend: "Backend",
      languages: "Languages",
      databases: "Databases",
      dataScience: "Data Science",
      aiTools: "Management & AI Tools",
      tools: "Tools",
    },
    skills: {
      eyebrow: "Skills",
      title: "Tech stack",
      description: "A full-stack foundation complemented by data science.",
      qualities: "Qualities",
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Validated training",
      description: "Recognized certifications and academic background.",
      verify: "Verify",
      certified: "Certified",
      academicEducation: "Academic background",
      verifyDiploma: "Verify diploma",
    },
    courses: {
      eyebrow: "Courses",
      title: "Free courses & knowledge sharing",
      description:
        "I turn my expertise into practical, free learning paths, open to anyone who wants to learn how to code.",
      viewCourse: "Go to the course",
      details: "Details",
      code: "Code",
      viewSourceCode: "View source code",
    },
    courseStatus: {
      available: "Available",
      upcoming: "Coming soon",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's work together",
      description:
        "Available for opportunities in full-stack development and data science.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      copy: "Copy",
      copied: "Copied",
      readyToCollaborate: "Ready to collaborate?",
      readyDescription: "Let's talk about your project or hiring needs.",
      emailMe: "Email me",
      reachDirectly: "Or reach me directly",
      call: "Call",
    },
    footer: {
      rightsReserved: "All rights reserved.",
      backToTop: "Back to top",
      designedBy: "Designed & built by",
    },
    palette: {
      label: "Color palette",
      names: {
        marine: "Navy",
        ember: "Ember",
        forest: "Forest",
        bordeaux: "Burgundy",
        graphite: "Graphite",
      },
    },
    common: {
      capturePending: "Screenshot coming soon",
      toggleTheme: "Toggle theme",
      toggleLanguage: "Switch language",
    },
  },
} as const;

// Élargit les types littéraux ("Accueil") en `string` : fr et en partagent la même
// forme structurelle mais pas les mêmes valeurs, donc `typeof dictionary["fr"]` seul
// ne pouvait pas accueillir `dictionary["en"]`.
type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<(typeof dictionary)["fr"]>;

export function getDictionary(lang: Lang): Dictionary {
  return dictionary[lang];
}

/** Hook pratique : renvoie le dictionnaire de la langue active. */
export function useT(): Dictionary {
  const { lang } = useLanguage();
  return dictionary[lang];
}
