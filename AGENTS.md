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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project conventions

- **No database or secrets for contact form:** `src/lib/contact.ts` submits directly to FormSubmit (`tixgo.app@gmail.com`) so the repository can stay public on GitHub with no backend keys.
- **Bilingual copy via URL search param:** Keep English and Swedish strings in `src/lib/i18n.ts` and read/update the active language through the `?lang=sv` search parameter on `/` so links stay shareable.

- **Presentation tokens:** Keep shared surface, border, accent, and control styling in `src/styles.css`, and use the shared Button for button controls so the visual system stays consistent.
- **Responsive portfolio images:** Define multi-width Lanczos-resampled WebP `srcSet` sets in `src/lib/portfolio-images.ts` with matching `sizes` attributes on every `<img>` so browsers render crisp near-1:1 pixels instead of downscaling multi-megapixel screenshots on 1x displays.
