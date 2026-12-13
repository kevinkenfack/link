<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Bio link content lives in src/data/profile.ts and src/data/content.ts (copied from "Remix of link-bio"); components read it, never hard-code. Why: one place to edit info.
- Visual identity follows GitDiagram's "E6" look (e6-* utilities and --e6-* tokens in src/styles.css). Why: user asked for the same design.

- Appearance is managed by ThemeProvider at the root; initialize from system preference before hydration, with manual overrides for the current visit only. Why: consistent themes across navigation without storing visitor data.
- ThemeToggle uses the supplied SVG as editable inline source with currentColor; E6 dark colors mirror GitDiagram in OKLCH. Why: exact palette and state-dependent icon orientation without an icon dependency.
