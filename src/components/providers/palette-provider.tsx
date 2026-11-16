"use client";

import { createContext, useContext, useEffect, useState } from "react";

export const PALETTES = [
  "marine",
  "ember",
  "forest",
  "bordeaux",
  "graphite",
] as const;
export type Palette = (typeof PALETTES)[number];
export const DEFAULT_PALETTE: Palette = "marine";
export const PALETTE_STORAGE_KEY = "portfolio-palette";

/** Couleurs d'aperçu des pastilles du sélecteur (clair, sombre). */
export const PALETTE_SWATCHES: Record<Palette, [string, string]> = {
  marine: ["#1e3a8a", "#8fb4f0"],
  ember: ["#c2410c", "#f59e5b"],
  forest: ["#166548", "#6fd0a8"],
  bordeaux: ["#8a1c33", "#ec8d9c"],
  graphite: ["#1f2329", "#e7e9ec"],
};

/**
 * Script exécuté avant le premier rendu (dans <head>) : applique la palette
 * mémorisée sans flash de la palette par défaut.
 */
export const paletteInitScript = `try{var p=localStorage.getItem("${PALETTE_STORAGE_KEY}");if(${JSON.stringify(PALETTES)}.indexOf(p)>-1)document.documentElement.setAttribute("data-palette",p)}catch(e){}`;

interface PaletteContextValue {
  palette: Palette;
  setPalette: (palette: Palette) => void;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

function isPalette(value: string | null | undefined): value is Palette {
  return PALETTES.includes(value as Palette);
}

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [palette, setPaletteState] = useState<Palette>(DEFAULT_PALETTE);

  // Synchronise l'état avec ce que le script d'init a déjà appliqué.
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-palette");
    if (isPalette(current)) setPaletteState(current);
  }, []);

  const setPalette = (next: Palette) => {
    setPaletteState(next);
    document.documentElement.setAttribute("data-palette", next);
    try {
      window.localStorage.setItem(PALETTE_STORAGE_KEY, next);
    } catch {
      // stockage indisponible (navigation privée) : la palette reste active pour la session
    }
  };

  return (
    <PaletteContext.Provider value={{ palette, setPalette }}>
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used within PaletteProvider");
  return ctx;
}
