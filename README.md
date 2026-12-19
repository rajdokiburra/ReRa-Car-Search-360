# ReRa Car Search 360 — Version 1.0

A free, mobile-first Progressive Web App (PWA) starter for discovering, filtering, comparing and shortlisting Indian cars.

## Included
- Indian car discovery catalogue (starter dataset; not a complete live database)
- Filters for brand, fuel, body style and seating
- Personalised catalogue matching
- Save shortlist and compare up to 3 cars (stored on this device)
- EMI calculator
- Targeted Google research links for current prices, official specifications, owner reviews, safety, mileage and service costs
- PWA manifest and offline shell

## Important data limitation
This is a static, curated starter catalogue. Indicative price ranges are broad estimates, not verified current quotations. Model availability, prices, variants, specifications and safety ratings change. Verify with manufacturer websites, official rating bodies and Hyderabad dealers. The app does not yet have a licensed live vehicle-data feed or automated web-crawling backend. Do not treat the catalogue as exhaustive.

## Publish free with GitHub Pages
1. Open your repository: https://github.com/rajdokiburra/ReRa-Car-Search-360
2. Upload the *contents* of this folder to the repository root (index.html must be at the root, not inside an extra nested folder).
3. In the repository, open Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will be `https://rajdokiburra.github.io/ReRa-Car-Search-360/`.
7. Open that URL in Chrome on Android → menu ⋮ → Add to Home screen / Install app.

## Updating catalogue
Edit `cars.js`. Each car object contains:
`id, brand, model, body, fuel (array), seats, priceMin, priceMax, trans, tags`.
Prices are in lakh rupees and are only indicative. Add verified source notes and a `lastVerified` field in a future data version.

## Technical notes
No API key, server, database or paid service is required for this first version. Shortlist and comparison use browser localStorage and remain on the same device/browser. Google Fonts and Google Search links require internet access.
