# The BEN Blueprint

A single tabbed viewer for the BEN / BNI retention project. Each report lives as
its own HTML file in `/pages` and shows up as a tab with its own shareable URL.

Live: https://ben-blueprint.vercel.app

## Deep links (send people straight to a tab)

The URL slug = the filename in `/pages`.

| Report      | File                     | Link                                         |
|-------------|--------------------------|----------------------------------------------|
| The Plan    | `pages/the-plan.html`    | https://ben-blueprint.vercel.app/the-plan    |
| Kickoff     | `pages/kickoff.html`     | https://ben-blueprint.vercel.app/kickoff     |
| Data Report | `pages/data-report.html` | https://ben-blueprint.vercel.app/data-report |

The root URL (`/`) opens the first tab.

## Adding a new tab (the whole workflow)

1. Add a new HTML file to the `/pages` folder, e.g. `pages/q3-update.html`
   (drag-and-drop upload in the GitHub web UI works fine).
2. Commit / push.
3. Vercel rebuilds automatically. The new tab appears, and its link is live at
   `https://ben-blueprint.vercel.app/q3-update`.

That's it — no other file to edit.

- **Slug** comes from the filename: `q3-update.html` -> `/q3-update`
- **Label** is the prettified filename: `q3-update` -> "Q3 Update"
- Use lowercase-with-hyphens filenames for clean URLs.

### Optional: control order or rename a tab

Edit `tabs.config.json`:

```json
{
  "order": ["the-plan", "kickoff", "data-report"],
  "labels": { "data-report": "Data & Insights" }
}
```

- `order` lists slugs in the order you want them. Anything not listed is appended
  alphabetically — so new uploads still show up automatically.
- `labels` overrides the auto-generated tab text for any slug.

## How it works

- `index.html` — the shell: navy nav bar + an iframe. Reads `tabs.json` to build
  the tabs and loads the selected page by `src` (full style isolation between pages).
- `build-manifest.js` — scans `/pages` and writes `tabs.json`. Runs on every deploy
  (configured as the Vercel build command).
- `vercel.json` — rewrites unmatched paths to `index.html` so deep links like
  `/data-report` work on refresh and when shared.
