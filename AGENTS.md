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

## Project rules

- All owner-editable settings (site name, Google Sheet link, social profiles) live in `src/config/site.ts`. Why: one place to edit.
- Social links are a dictionary in `src/config/site.ts`, read only through `getSocialLinks()` / `getSocialLink(key)`. Why: the owner asked for one dictionary wrapped in a function.
- Resource content comes from a public Google Sheet (by `GOOGLE_SHEET_ID`, read as CSV), fetched in the `getResources` server function and cached by TanStack Query; pure parsing/slug/sort rules live in `src/lib/resources.ts` with tests in `src/test/resources.test.ts`. Why: the owner updates the site by editing the sheet only.
- Detail pages are `src/routes/$slug.tsx` (`/{slug}`); any new fixed page needs its own route file, and its path must not be used as a sheet slug.
