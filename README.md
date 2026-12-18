<p align="center">
  <a href="https://links.kenfack.me">
    <img src="public/favicon.svg" alt="Kevin Kenfack" width="80" height="80" />
  </a>
</p>

<h3 align="center">links</h3>

<p align="center"><em>One page for everything I make, and where to find me.</em></p>

<p align="center">
  <a href="https://links.kenfack.me">Live</a> ·
  <a href="https://kenfack.me">Portfolio</a> ·
  <a href="https://github.com/kevinkenfack">GitHub</a>
</p>

A small link-in-bio page for [Kevin Kenfack](https://kenfack.me). It shows my projects as app icons, a partner, my social networks and a contact card, in French and English, in light and dark.

## Stack

- [TanStack Start](https://tanstack.com/start) with React 19 and TypeScript
- Tailwind CSS 4
- Vite and Nitro, deployed on [Vercel](https://vercel.com)
- Vitest for tests

## Edit the content

Everything on the page comes from two files, so changing the page never means touching a component.

| File                  | What it holds                                                      |
| --------------------- | ------------------------------------------------------------------ |
| `src/data/profile.ts` | Name, bio, city, portfolio link and social networks                |
| `src/data/content.ts` | Apps, partners and the text of their sheets, in French and English |

To add an app, add an entry to `apps` in `src/data/content.ts` and drop its square icon in `public/assets/img/apps/`.

## Development

```sh
bun install
bun run dev
```

| Command         | What it does         |
| --------------- | -------------------- |
| `bun run dev`   | Start the dev server |
| `bun run build` | Build for production |
| `bun run test`  | Run the tests        |
| `bun run lint`  | Lint the code        |

## Branding

The favicon, the header logo and the share image live in `public/` (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `og.jpg`). The header logo is inline in `src/components/links/links-home.tsx`, so it follows the theme colour.

## Lovable

This project is also connected to [Lovable](https://lovable.dev). Commits pushed to `main` sync back to the Lovable editor, so avoid rewriting the published git history.
