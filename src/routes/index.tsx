import { createFileRoute } from "@tanstack/react-router";
import { LinksHome } from "@/components/links/links-home";
import { profile } from "@/data/profile";

const title = `Les liens de ${profile.fullName}`;
const description = `${profile.fullName}, ${profile.title.fr.toLowerCase()} à ${profile.city}. Mes apps, mes collabs et mes réseaux au même endroit.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      // Adresse absolue obligatoire : les réseaux sociaux ne résolvent pas les chemins relatifs.
      { property: "og:image", content: "https://links.kenfack.me/og.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo K de Kevin Kenfack" },
      { name: "twitter:image", content: "https://links.kenfack.me/og.jpg" },
    ],
  }),
  component: LinksHome,
});
