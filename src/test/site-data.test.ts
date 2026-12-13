import { describe, expect, it } from "vitest";

import { collaborations, getSheetItem, networks } from "@/components/links/site-data";

describe("Accueil", () => {
  it("pose chaque collaboration en tuile directe sur la grille", () => {
    expect(collaborations.map((collab) => collab.id)).toEqual(["lysties", "saily"]);
    expect(collaborations.every((collab) => Boolean(collab.links[0]?.url))).toBe(true);
  });

  it("affiche 4 réseaux dans le bloc, sans GitHub déjà présent sur l'écran", () => {
    expect(networks.map((social) => social.network)).toEqual([
      "instagram",
      "x",
      "linkedin",
      "threads",
    ]);
  });

  it("garde le code promo Saily dans sa fiche", () => {
    expect(getSheetItem("collab:saily", "fr")?.code).toBe("LNDEV");
  });
});
