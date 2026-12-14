# Verification

From the repository root, run `npm ci`, `npm run check`, `npm run lint`, `npm test` and `npm run build`. Install Chromium with `npx playwright install chromium`, then run `npm run test:e2e` against the build. To inspect it manually, start `npm run preview` and open `/JapanTrip/`. The [PR checks](../.github/workflows/checks.yml) run these suites on Linux and validate local documentation links.

## V1 parity scenarios for the redesign

Use these scenarios as acceptance criteria for the relevant screen once implemented. Check the actual travel content and compare with [V1](https://github.com/DuduRPP/JapanTrip/tree/backup/v1).

- Open an existing day link, a day alias and an item-specific food or shop link. Switch among Portuguese, Japanese and English, then use Back and Forward. The same item remains addressable.
- Open the itinerary from a phone and a desktop. Follow previous and next through a transfer. Verify an overnight base, a day trip, and a stop without an overnight stay. Exercise the today shortcut with a trip date and an out-of-range date.
- Open the city, accommodation, food and shopping pages. Check prices, units, estimated values, addresses, sources and photo credits. A day's suggestions link to matching entries.
- Read a day with an optional stop and inter-stop transport. Keyboard and touch navigation reach the same actions. Check focus restoration and readable Japanese names at narrow widths.
- Check that the mobile footer offers PDF export even after installation and the desktop header retains the PDF icon. Open the compact itinerary offline in each language. Verify day order, map links, food suggestions, transfers and A4 page count. Switch to the full diary and inspect page breaks, local fonts, photos, credits and shared progress.
- Load the production build online, wait for offline readiness, disconnect and reopen an existing itinerary route. Check local photos and fonts, then verify service worker update behavior with a subsequent build.
