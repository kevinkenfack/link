import { describe, expect, it } from "vitest";

import { collaborations, getSheetItem, networks } from "@/components/links/site-data";

describe("Accueil", () => {
  it("n'a plus de collaboration sur la grille", () => {
    expect(collaborations).toEqual([]);
  });

  it("ouvre une fiche pour chacun de mes projets", () => {
    for (const id of ["doodly", "mimo", "shadstart", "pictomiz"]) {
      expect(getSheetItem(id, "fr")?.links[0]?.url).toMatch(/^https:\/\//);
    }
  });

  it("affiche 4 réseaux dans le bloc, sans GitHub déjà présent sur l'écran", () => {
    expect(networks.map((social) => social.network)).toEqual([
      "instagram",
      "x",
      "linkedin",
      "threads",
    ]);
  });
});
