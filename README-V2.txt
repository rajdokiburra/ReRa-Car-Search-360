# ReRa Car Search 360 — Version 2.0 catalogue expansion

## Upload these files to the repository root
- `index.html` (replace)
- `app.js` (replace)
- `sw.js` (replace)
- `catalogue-v2.js` (new file)

Keep `cars.js`, `styles.css`, `manifest.webmanifest`, and `icon.svg` unchanged.

## What changes
- Expands the existing catalogue with a broad additional directory of Indian-market models across mainstream, EV, hybrid and premium brands.
- Adds market-listing status to the detail view.
- Adds Mild Hybrid to the fuel filter and Diesel to the personalised finder.
- Raises the finder budget ceiling and updates the home catalogue count.
- Changes the service-worker cache version so installed app clients can fetch the update.

## Important data limitations
This is a curated discovery directory, not a complete or live inventory. Indicative price bands in `catalogue-v2.js` are broad planning estimates and may be stale or inaccurate; verify current model/variant availability, exact ex-showroom and Hyderabad on-road prices with official manufacturers and dealers. Some model names/availability may change by market or model year. No live API, automatic scraping, variant database or safety database is included.

## Publish
Commit the four files to the `main` branch root. GitHub Pages should redeploy automatically. Open the website once in Chrome, then close/reopen the installed PWA. If an old screen persists, fully close the PWA and reload the site in Chrome once more.
