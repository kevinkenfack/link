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

  const beforeNetworks: Tile[] = profile.portfolio
    ? [
        {
          id: "portfolio",
          name: "Portfolio",
          icon: "assets/img/apps/portfolio.svg",
          href: profile.portfolio,
        },
      ]
    : [];

  const afterNetworks: Tile[] = [
    {
      id: "github",
      name: "GitHub",
      icon: "assets/img/apps/github.svg",
      href: `https://github.com/${profile.github}`,
    },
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
            <svg viewBox="19.95 14.95 24.15 34.2" aria-hidden="true">
              <path d="M35.4,49.1c-1.2,0-2.3,0-3.4-0.1c-2-0.3-3.4-2.1-3.4-4.2c0-4.4,0-8.8,0-13.3c0-0.1,0-0.3,0-0.5 c-0.5,0.5-0.9,0.9-1.3,1.3c-0.4,0.3-0.5,0.7-0.5,1.3c0,5.1,0,10.1,0,15.2c0,0.1,0,0.2,0,0.2c0,0,0,0.1-0.1,0.1 c-1.2,0-2.3,0.1-3.5-0.1c-1.8-0.3-3.2-2-3.2-3.8c-0.1-1.2,0-2.4,0-3.6c0-8.7,0-17.4,0-26.1c0-0.1,0-0.3,0-0.4 c0.1,0,0.1-0.1,0.1-0.1c0.9,0,1.9-0.1,2.8,0c2.3,0.2,3.9,2,3.9,4.3c0,3.5,0,7,0,10.5c0,0.1,0,0.2,0,0.4c0.6-0.6,1.2-1.1,1.8-1.7 c0.1-0.1,0.1-0.2,0.1-0.4c0-2.9,0-5.8,0-8.8c0-0.8,0.1-1.5,0.5-2.2c0.7-1.2,1.8-2,3.2-2.1c1-0.1,2,0,3.1,0c0,0.1,0,0.2,0,0.3 c0,2.3,0,4.7,0,7c0,1.4-0.5,2.6-1.5,3.6c-1.2,1.2-2.4,2.3-3.7,3.5c-0.1,0.1-0.2,0.1-0.2,0.3c0.1,0,0.3,0,0.4,0c0.7,0,1.5,0,2.2,0.2 c1.7,0.6,2.8,2.2,2.8,4c0,5,0,9.9,0,14.9C35.4,48.9,35.4,48.9,35.4,49.1z" />
              <path d="M33.9,28.5c0.4-0.4,0.7-0.8,1.1-1.1c1.1-1,1.9-2.2,2.1-3.7c0.1-0.5,0.1-1,0.1-1.5c0-1.2,0-2.4,0.1-3.5 c0.2-2,1.9-3.6,3.9-3.7c0.9,0,1.9,0,2.9,0c0,0.1,0,0.3,0,0.4c0,2.3,0,4.7,0,7c0,1.5-0.5,2.7-1.6,3.7c-1.2,1.1-2.4,2.3-3.6,3.4 c-0.1,0.1-0.1,0.1-0.2,0.2c0,0,0,0.1,0,0.1c0.1,0,0.2,0,0.3,0c0.6,0,1.2,0,1.7,0.1c1.8,0.4,3.2,1.9,3.3,3.8c0,0.6,0,1.2,0,1.7 c0,4.4,0,8.9,0,13.3c0,0.1,0,0.3,0,0.4c-0.1,0-0.2,0-0.2,0c-1,0-2.1,0.1-3.1-0.1c-2-0.3-3.4-2.1-3.4-4.2c0-3.5,0-7.1,0-10.6 c0-0.9-0.1-1.7-0.4-2.5c-0.5-1.3-1.4-2.3-2.7-3C34,28.6,34,28.5,33.9,28.5z" />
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
