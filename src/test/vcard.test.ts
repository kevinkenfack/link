import { describe, expect, it } from "vitest";
import { buildVCard } from "@/lib/vcard";
import { profile } from "@/data/profile";

describe("fiche contact", () => {
  it("contient le nom, le téléphone et l’email de Kevin Kenfack", () => {
    const card = buildVCard();
    expect(card).toContain("FN:Kevin Kenfack");
    expect(card).toContain("TEL;TYPE=CELL,VOICE:+237696929443");
    expect(card).toContain("EMAIL;TYPE=INTERNET:kevinkenfackjoel@gmail.com");
  });

  it("n’ajoute que les réseaux renseignés", () => {
    const card = buildVCard(undefined, [
      {
        network: "github",
        name: "GitHub",
        url: "https://github.com/kevinkenfack",
      },
    ]);
    expect(card).toContain(
      "X-SOCIALPROFILE;type=github:https://github.com/kevinkenfack",
    );
    expect(card).not.toMatch(/tiktok|youtube/i);
  });

  it("ajoute le portfolio et la fonction demandés", () => {
    const card = buildVCard();
    expect(card).toContain("URL:https://kenfack.me\r\n");
    expect(card).toContain("TITLE:Designer & software developer");
    expect(card).toContain("PHOTO;VALUE=URI:https://github.com/kevinkenfack.png");
  });

  it("ajoute les réseaux sociaux, y compris l’adresse provisoire Threads", () => {
    const card = buildVCard();
    expect(card).toContain(
      "X-SOCIALPROFILE;type=linkedin:https://linkedin.com/in/joelkevinkenfack",
    );
    expect(card).toContain(
      "X-SOCIALPROFILE;type=instagram:https://instagram.com/kevinkenfackjoel",
    );
    expect(card).toContain("X-SOCIALPROFILE;type=x:https://x.com/thekenfack");
    expect(card).toContain(
      "X-SOCIALPROFILE;type=threads:https://threads.net/@kevinkenfack",
    );
  });

  it("omet le site lorsqu’aucune adresse n’est renseignée", () => {
    expect(buildVCard({ ...profile, portfolio: "" })).not.toContain("\r\nURL:");
  });
});
