# snaptech.gpt link hub

A link hub for resources shared in Instagram reels. Cards on the home page, one page per resource at `/{slug}`.

## Settings

Everything you may want to change is in `src/config/site.ts`:

- `SITE_NAME` – brand name
- `GOOGLE_SHEET_ID` – the ID from your Google Sheet link, the part between `/d/` and `/edit` (empty = sample cards)
- `SHARE_IMAGE_PATH` – the picture shown when the site link is shared (`public/og-image.jpg`)
- `SOCIAL_PROFILES` – Instagram, LinkedIn, portfolio (leave a `url` empty to hide it)

## Google Sheet format

Row 1 must hold these column names:

| title | slug | cover_image | resource_link | message | date | reel_url |
| --- | --- | --- | --- | --- | --- | --- |
| 7 AI tools that save me 10 hours | ai-tools-reel-1 | https://…/cover.jpg | https://…/tools | Thanks for watching! | 2026-12-15 | https://www.instagram.com/reel/… |

- `title` – card title
- `slug` – the page address (`/ai-tools-reel-1`). Empty = made from the title. Duplicates get `-2`, `-3`.
- `cover_image` – direct image link (4:5 portrait looks best). Empty = a lime tile with the title.
- `resource_link` – the link the button opens
- `message` – optional; default is "Thanks for stopping by! Hope this helps. 💛"
- `date` – optional; `YYYY-MM-DD` (or `DD/MM/YYYY`). Newest shows first; rows without a date come last, in sheet order.
- `reel_url` – optional link back to the reel

## Publish the sheet

1. In Google Sheets: File → Share → Publish to web.
2. Choose the tab with your rows and "Comma-separated values (.csv)", then Publish.
3. Copy the ID from the sheet link and paste it into `GOOGLE_SHEET_ID` (or paste a "Publish to web → CSV" link into `GOOGLE_SHEET_URL`).

A normal share link also works if the sheet is shared as "Anyone with the link can view". Sheet edits appear on the site within a few minutes (Google refreshes published sheets with a short delay).
