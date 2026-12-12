import { useState } from "react";
import { profile, activeSocials } from "@/data/profile";
import { content } from "@/data/content";

const t = content.i18n.fr;
const fill = (s: string) => s.replace("{fullName}", profile.fullName).replace("{city}", profile.city);
const linkLabel: Record<string, string> = {
  site: t.link_site, appStore: t.link_appStore, googlePlay: t.link_googlePlay,
  chrome: t.link_chrome, edge: t.link_edge, firefox: t.link_firefox, github: t.link_github,
};
// Oddwink is hidden from the page, as in the original Bio link.
const apps = [content.apps.travora, content.apps.voxylio, content.apps.tchope];

type Item = { name: string; icon: string; sub: string; description: string; links: { kind: string; url: string; label?: { fr: string } }[]; code?: string };

function Row({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <li className="e6-card">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-3 text-left">
        <img src={`/${item.icon}`} alt="" width={44} height={44} className="size-11 shrink-0 rounded-[11px]" />
        <span className="min-w-0">
          <span className="block truncate font-semibold [font-variation-settings:'wdth'_108]">{item.name}</span>
          <span className="block truncate font-mono text-[10.5px] text-e6-muted">{item.sub}</span>
        </span>
        <span aria-hidden className={`font-mono text-e6-muted transition-transform ${open ? "rotate-90" : ""}`}>›</span>
      </button>
      {open && (
        <div className="px-3 pb-3">
          <p className="text-sm leading-relaxed text-e6-ink-2">{item.description}</p>
          {item.code && (
            <button type="button" className="e6-pocket mt-3 flex w-full items-center justify-between px-3 py-2 font-mono text-xs"
              onClick={() => { void navigator.clipboard.writeText(item.code ?? ""); setCopied(true); }}>
              <span>{t.code} : <b className="text-e6-accent">{item.code}</b></span>
              <span className="text-e6-muted">{copied ? t.copied : t.copy}</span>
            </button>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {item.links.map((l, i) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener"
                className={i === 0 ? "e6-key px-4 py-2 text-sm" : "e6-card px-3 py-2 text-sm font-medium"}>
                {l.label?.fr ?? linkLabel[l.kind] ?? l.kind}
              </a>
            ))}
          </div>
        </div>
      )}
    </li>
  );
}

export function BioLink() {
  const items: { label: string; list: Item[] }[] = [
    { label: t.appsLabel, list: apps.map((a) => ({ ...a, sub: a.platforms.fr, description: a.description.fr })) },
    { label: t.collabsLabel, list: content.collabs.map((c) => ({ ...c, sub: c.subtitle.fr, description: c.description.fr })) },
  ];
  return (
    <main className="mx-auto max-w-md px-4 py-8 sm:py-14">
      <div className="e6-slab p-5 sm:p-7">
        <header className="flex flex-col items-center text-center">
          <span className="e6-pocket p-1.5"><img src={profile.avatar} alt={profile.fullName} width={88} height={88} fetchPriority="high" className="size-22 rounded-[16px]" /></span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight [font-variation-settings:'wdth'_112]">{profile.fullName}</h1>
          <p className="mt-2 inline-flex items-center gap-2 e6-kicker">
            <span className="size-1.5 rounded-full bg-e6-led shadow-[0_0_8px_var(--e6-led-on)]" />{profile.title.fr} · {profile.city}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-e6-ink-2">{profile.bio.fr}</p>
        </header>

        <div className="mt-6 grid grid-cols-2 gap-2">
          <a href={profile.portfolio} target="_blank" rel="noopener" className="e6-key py-3">{t.portfolio}</a>
          <a href={`mailto:${profile.email}`} className="e6-card flex items-center justify-center py-3 font-semibold">{t.contact}</a>
        </div>

        {items.map((g) => (
          <section key={g.label} className="mt-7">
            <h2 className="e6-kicker mb-2 px-1">{g.label}</h2>
            <ul className="e6-pocket flex flex-col gap-2.5 p-2.5">{g.list.map((it) => <Row key={it.name} item={it} />)}</ul>
          </section>
        ))}

        <section className="mt-7">
          <h2 className="e6-kicker mb-2 px-1">{t.dockLabel}</h2>
          <div className="e6-pocket flex flex-wrap justify-center gap-2 p-2.5">
            {activeSocials.map((s) => (
              <a key={s.network} href={s.url} target="_blank" rel="noopener me" className="e6-card px-3 py-2 font-mono text-xs">{s.name}</a>
            ))}
          </div>
        </section>
        <p className="mt-6 text-center font-mono text-[10px] text-e6-muted">{profile.email} · {profile.phone}</p>
      </div>
    </main>
  );
}
