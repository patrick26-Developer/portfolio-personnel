import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { ThemeProvider } from "next-themes";

import "./globals.css";
import { MotionProvider } from "@/components/providers/motion-provider";
import {
  DEFAULT_PALETTE,
  PaletteProvider,
  paletteInitScript,
} from "@/components/providers/palette-provider";
import { site } from "@/data/site";
import { LanguageProvider } from "@/i18n/language-provider";

// Système typographique (auto-hébergé via Fontsource : aucune requête Google Fonts,
// rendu identique en local hors-ligne et sur Vercel) :
// - Bricolage Grotesque : titres (grotesque expressive, très lisible en grand corps)
// - Plus Jakarta Sans : texte courant (géométrique, chaleureuse, excellente en petit corps)
// - Instrument Serif (italique) : mots d'accent dans les titres — touche éditoriale
// - JetBrains Mono : eyebrows, index de section, tags techniques
const bricolage = localFont({
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
});

const jakarta = localFont({
  variable: "--font-jakarta",
  display: "swap",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
});

const instrument = localFont({
  variable: "--font-instrument",
  display: "swap",
  src: [
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
});

const jetbrains = localFont({
  variable: "--font-jetbrains",
  display: "swap",
  weight: "100 800",
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
});

// Metadata rendue côté serveur : toujours en français (langue par défaut du site),
// le contenu de la page bascule ensuite côté client via le sélecteur de langue.
export const metadata: Metadata = {
  title: `${site.shortName} — ${site.role.fr}`,
  description: site.bio.fr,
  openGraph: {
    title: `${site.shortName} — ${site.role.fr}`,
    description: site.bio.fr,
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      data-palette={DEFAULT_PALETTE}
      className={`${bricolage.variable} ${jakarta.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <Script id="palette-init" strategy="beforeInteractive">
          {paletteInitScript}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <PaletteProvider>
              <MotionProvider>{children}</MotionProvider>
            </PaletteProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
