# JapanTrip architecture

The published diary follows a winter trip from 8 January to 9 February 2027. One Git-managed itinerary supplies the public website and the printable journal. Editing a stop or marking a food as tried changes the published experience for every reader.

| Source | What to find |
| --- | --- |
| [Trip data](../src/data/trip.json) | 33 days, 10 transfers and 18 cities. Journey order, lodging base, aliases, optional stops, addresses, maps, sources, price units and shared visit status. |
| [Booked stays](../src/data/bookings.json) | Confirmed hotel, city, check-in and checkout dates, address, official source and local access in three languages. Existing city stay suggestions remain in the trip data. |
| [Image catalogue](../src/data/photos.json) | Local images with translated alt text. Photographs include creator, source and license. Original food illustrations carry `illustration: true` so the website and PDF label them in the reader's language. |
| [V1 product context](../CONTEXTO.md) | Existing routes, local-date behavior, regional Japanese copy, Portuguese fallback, print readiness and offline cache semantics. |
| [Winter 2027 research](ROTEIRO-INVERNO-2027.md) | Source material, travel decisions, transfers, overnight bases and estimates. |
| [Content authoring guide](GUIA-PREENCHIMENTO.md) | How to research and enter stops, transport, restaurants, shops and images. |
| [V1 implementation](https://github.com/DuduRPP/JapanTrip/tree/c7b09a062194933e1b82e6eb601c914224c96053/src) | Working React pages, hash routing, timeline grouping, service worker and print layout. |
| [V2 pages](../src/pages/) | Astro entry points. React and TypeScript support interactive controls. Static output deploys under `/JapanTrip/`. |

## Follow a trip through the code

The [Astro entry point](../src/pages/index.astro) mounts the diary. [Routes](../src/routes.ts) interpret the language, aliases and destination in each hash. The [journal](../src/Journal.jsx) selects the screen and connects the language picker, itinerary and print view.

The [cover](../src/Cover.tsx) links to today's route during the trip. The [timeline](../src/Timeline.jsx) groups days under overnight bases and links to day trips and transfers. [City seals](../src/CitySeal.tsx) identify places across stays. The [day view](../src/DiaryDay.tsx) uses the trip descriptions and photo catalogue to show the next stop, its map, the remaining visits and food. [Visit rules](../src/visits.ts) combine the shared itinerary status with optional marks stored on the reader's device.

The [print layout](../src/TripPrint.jsx) opens the compact itinerary by default. Both editions use the same trip data and active language. The compact edition keeps map links, transfers and food suggestions. The full diary adds the complete descriptions, photographs, credits and city guides. The [Astro build](../astro.config.mjs) generates a versioned list of local assets for the [service worker](../src/service-worker.js). The [offline controls](../src/pwa.jsx) report readiness to the reader.

Use the [approved Paper screens](design/screens/README.md) for visual decisions, the [feature specification](features/travel-diary/architecture.md) for behavior, and the [testing guide](testing.md) for verification.

The V1 snapshot is available on [backup/v1](https://github.com/DuduRPP/JapanTrip/tree/backup/v1). The older [example branch](https://github.com/DuduRPP/JapanTrip/tree/example) has a separate 12-day demonstration dataset.
