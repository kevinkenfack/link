// Configuration centralisée des palettes E6 du site.
//
// Pour changer le thème par défaut partout (CSS, attribut <html data-palette="...">,
// et balise <meta name="theme-color"> clair/sombre), modifie uniquement DEFAULT_PALETTE ci-dessous.
// Les couleurs OKLCH associées à chaque identifiant vivent dans src/styles.css.

export type PaletteId =
  | "sand-emerald" // Sable & Émeraude (chaud, posé, identité singulière)
  | "stone-coral" // Pierre & Corail (neutre chaud, écho Doodly / Pictomiz)
  | "graphite" // Graphite Pur (monochrome intemporel, écho monogramme K)
  | "alu-lime" // Alu & Lime (aluminium neutre, écho icône Contact)
  | "paper-cobalt" // Papier & Cobalt (gris-bleu sobre, touches bleu cobalt)
  | "lavender"; // Lavande E6 d'origine (palette GitDiagram initiale)

export type PaletteConfig = {
  label: string;
  description: string;
  /** Couleur de la barre du navigateur (doit correspondre à --e6-table dans src/styles.css). */
  themeColor: {
    light: string;
    dark: string;
  };
};

/**
 * Thème actif par défaut.
 * Valeurs possibles :
 * "sand-emerald" | "stone-coral" | "graphite" | "alu-lime" | "paper-cobalt" | "lavender"
 */
export const DEFAULT_PALETTE: PaletteId = "sand-emerald";

export const palettes: Record<PaletteId, PaletteConfig> = {
  "sand-emerald": {
    label: "Sable & Émeraude",
    description: "Ivoire/sable chaud et touches vert émeraude.",
    themeColor: { light: "#dfd8cc", dark: "#060c08" },
  },
  "stone-coral": {
    label: "Pierre & Corail",
    description: "Gris-pierre chaud façon objet matériel et touches corail.",
    themeColor: { light: "#ddd8d0", dark: "#0c0a08" },
  },
  graphite: {
    label: "Graphite Pur",
    description: "Monochrome noir, blanc et gris neutres.",
    themeColor: { light: "#dbdbdb", dark: "#090909" },
  },
  "alu-lime": {
    label: "Alu & Lime",
    description: "Aluminium mat presque neutre et touches vert citron acide.",
    themeColor: { light: "#daded5", dark: "#090b07" },
  },
  "paper-cobalt": {
    label: "Papier & Cobalt",
    description: "Gris-bleu architectural et touches bleu cobalt.",
    themeColor: { light: "#d7dce7", dark: "#080b11" },
  },
  lavender: {
    label: "Lavande E6",
    description: "Palette lavande d'origine reprise de GitDiagram.",
    themeColor: { light: "#e0cef8", dark: "#0d0a12" },
  },
};

export const defaultPaletteConfig = palettes[DEFAULT_PALETTE];

export function getThemeColor(dark: boolean, palette: PaletteId = DEFAULT_PALETTE): string {
  const colors = palettes[palette].themeColor;
  return dark ? colors.dark : colors.light;
}
