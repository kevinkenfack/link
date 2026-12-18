import { useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { content } from "@/data/content";
import { profile } from "@/data/profile";
import { DetailsDrawer } from "./details-drawer";
import { NetworksPanel } from "./networks";
import { apps, collaborations, translate, type Language } from "./site-data";
import { ThemeToggle } from "./theme";
import { useSite } from "./use-site";

type Tile = {
  id: string;
  name: string;
  icon: string;
  href: string;
  sheet?: string;
  sponsored?: boolean;
  label?: string;
};

function AppTile({
  tile,
  onOpen,
  language,
}: {
  tile: Tile;
  onOpen: (key: string, event: MouseEvent<HTMLAnchorElement>) => void;
  language: Language;
}) {
  return (
    <a
      className="e6-app"
      draggable={false}
      href={tile.href}
      target="_blank"
      rel={tile.sponsored ? "noopener sponsored" : "noopener"}
      aria-label={tile.label}
      onClick={(event) => tile.sheet && onOpen(tile.sheet, event)}
    >
      <span className="e6-app-icon e6-card">
        <img draggable={false} src={`/${tile.icon}`} alt="" width="64" height="64" />
      </span>
      <span className="e6-app-label">
        {tile.id === "contact" || tile.id === "portfolio" || tile.id === "github"
          ? translate(language, tile.id)
          : tile.name}
      </span>
    </a>
  );
}

export function LinksHome() {
  const { language, changeLanguage, time, date } = useSite();
  const [sheetKey, setSheetKey] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [returnFocus, setReturnFocus] = useState<HTMLElement | null>(null);
  const t = (key: string, variables?: Record<string, string>) =>
    translate(language, key, variables);

  function open(key: string, event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setReturnFocus(event.currentTarget);
    setSheetKey(key);
    setSheetOpen(true);
  }

  const appTiles: Tile[] = ["doodly", "mimo", "shadstart", "pictomiz"].flatMap((id) => {
    const item = apps[id];
    return item
      ? [{ id, name: item.name, icon: item.icon, href: item.links[0]?.url ?? "#", sheet: id }]
      : [];
  });

  // Chaque collab a sa tuile directe sur l'accueil, comme une app : plus de dossier « Collabs ».
  appTiles.push(
    ...collaborations
      .filter((collab) => collab.links[0]?.url)
      .map((collab) => ({
        id: collab.id,
        name: collab.name,
        icon: collab.icon,
        href: collab.links[0]?.url ?? "#",
        sheet: `collab:${collab.id}`,
        sponsored: true,
      })),
  );

  // Portfolio et GitHub passent avant « Mes réseaux » : avec une icône de moins qu'avant (Saily),
  // le dossier garde ainsi sa place à droite, sur les deux rangées du bas.
  const beforeNetworks: Tile[] = [
    ...(profile.portfolio
      ? [
          {
            id: "portfolio",
            name: "Portfolio",
            icon: "assets/img/apps/portfolio.svg",
            href: profile.portfolio,
          },
        ]
      : []),
    {
      id: "github",
      name: "GitHub",
      icon: "assets/img/apps/github.svg",
      href: `https://github.com/${profile.github}`,
    },
  ];

  const afterNetworks: Tile[] = [
    {
      id: "contact",
      name: "Contact",
      icon: content.contact.icon,
      href: "/contact.vcf",
      sheet: "contact",
      label: t("contactLabel"),
    },
  ];

  return (
    <div className="e6-home-page">
      <div className="e6-screen e6-slab">
        <header className="e6-status">
          <a
            className="e6-mark"
            href={`https://github.com/${profile.github}`}
            aria-label={`GitHub ${profile.fullName}`}
            target="_blank"
            rel="noopener"
          >
            <svg viewBox="0 0 368 532" aria-hidden="true">
              <path d="M6,0H40A66,66 0 0 1 106,66V526A6,6 0 0 1 100,532H66A66,66 0 0 1 0,466V6A6,6 0 0 1 6,0ZM137,228H171A66,66 0 0 1 237,294V526A6,6 0 0 1 231,532H197A66,66 0 0 1 131,466V234A6,6 0 0 1 137,228ZM268,228H302A66,66 0 0 1 368,294V526A6,6 0 0 1 362,532H328A66,66 0 0 1 262,466V234A6,6 0 0 1 268,228Z" />
            </svg>
          </a>
          <div className="e6-status-controls">
            <ThemeToggle language={language} />
            <div className="e6-language e6-pocket" role="group" aria-label={t("langLabel")}>
              {(["fr", "en"] as const).map((locale) => (
                <button
                  key={locale}
                  type="button"
                  lang={locale}
                  aria-label={locale === "fr" ? "Français" : "English"}
                  aria-pressed={language === locale}
                  onClick={() => changeLanguage(locale)}
                >
                  {locale.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="e6-lock" aria-labelledby="name">
          <p className="e6-date">{date}</p>
          <p className="e6-clock" aria-hidden="true">
            {time}
          </p>
          <p className="sr-only">{t("clockLabel", { time })}</p>
          <div className="e6-who">
            <span className="e6-avatar e6-pocket">
              <img src={profile.avatar} width="44" height="44" alt="" fetchPriority="high" />
            </span>
            <h1 id="name">{t("name")}</h1>
          </div>
          <p className="e6-bio">{t("bio")}</p>
        </section>

        <main className="e6-home">
          <div className="e6-board">
            {appTiles.map((tile) => (
              <AppTile key={tile.id} tile={tile} onOpen={open} language={language} />
            ))}

            {beforeNetworks.map((tile) => (
              <AppTile key={tile.id} tile={tile} onOpen={open} language={language} />
            ))}

            <NetworksPanel language={language} />

            {afterNetworks.map((tile) => (
              <AppTile key={tile.id} tile={tile} onOpen={open} language={language} />
            ))}
          </div>
        </main>

        <footer className="e6-footer">
          <Link to="/privacy" className="e6-privacy">
            {t("privacy")}
          </Link>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </footer>
      </div>

      <DetailsDrawer
        sheetKey={sheetKey}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        language={language}
        returnFocus={returnFocus}
      />
    </div>
  );
}
