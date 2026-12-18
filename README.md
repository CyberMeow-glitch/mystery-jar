# The Mystery Jar · جرّة المفاجآت

A Bahrain-focused lifestyle and activity picker. Shake a glowing jar and a folded note reveals something to do, chosen by your mood, budget (BHD), time, company, indoor/outdoor, home/out, weather and area. English and Arabic (right-to-left), light and dark modes, installable and offline. No account, no server, no tracking.

## What's inside
| File | What it does |
|---|---|
| `index.html` | Page layout: jar, tabs, cards, filter sheet |
| `css/app.css` | Purple and gold design, light/dark modes, RTL, animations |
| `js/data.js` | 200 activities (EN + AR), Bahrain areas and landmarks, 30 conversation cards, 15 partner challenges |
| `js/i18n.js` | All interface text in English and Arabic |
| `js/app.js` | Picking engine, filters, weather rules, XP/levels/streaks/achievements, favourites, history, sharing, sound |
| `sw.js` | Service worker: saves the app for offline use |
| `manifest.webmanifest` | App name, icons, full-screen settings |
| `icons/` | App icon and iPhone launch screens |
| `fonts/` | DM Serif Display, Plus Jakarta Sans, Noto Kufi Arabic (stored locally for offline use) |

## How suggestions are picked (not AI)
Activities are filtered by your choices, season and weather, then picked at random with weights: mood and area matches, categories you save or complete often, and favourites count up; things you skipped, drew recently or completed in the last 14 days count down. It all runs on the device.

## Places and facts
Places are long-established public landmarks and areas. Map buttons search Apple or Google Maps by name. The app states no opening hours, prices or event dates, and tells people to check official sources. Costs are rough budget tiers for filtering only.

## Status
- Done: everything above.
- Live weather: free current conditions for Manama from [Open-Meteo](https://open-meteo.com/) (CC BY 4.0 data, no key). Refreshed every 30 minutes; if offline, the last reading (up to 6 hours old) or the season is used. Manual weather is always available.
- Not built: AI-generated ideas (would need a paid API and a small server, so it needs the owner's permission first).

## Host it (GitHub Pages, free)
1. Put these files in a GitHub repository (Pages on a free account needs it to be public).
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.
3. Open `https://<username>.github.io/<repo>/` in Safari → Share → Add to Home Screen.

Any static host works (Netlify, Cloudflare Pages): upload the folder as-is.

## Updating
After changing any file, raise `VERSION` in `sw.js` so installed copies fetch the update.

## Copyright and licence
© 2026 Fatema Rahimi. All rights reserved. See [LICENSE](LICENSE). The source is visible here, but copying, modifying or republishing it needs written permission. Fonts are under the SIL Open Font License 1.1 (`fonts/OFL-*.txt`); weather data is from Open-Meteo (CC BY 4.0, non-commercial free tier).

Privacy policy: [privacy.html](privacy.html). Share card and QR code: `marketing/share-card.png`, `icons/qr.png`.
