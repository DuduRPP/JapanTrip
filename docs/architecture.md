# JapanTrip architecture

The published diary follows a winter trip from 8 January to 9 February 2027. One Git-managed itinerary supplies the public website and the printable journal. Editing a stop or marking a food as tried changes the published experience for every reader.

| Source | What to find |
| --- | --- |
| [Trip data](../src/data/trip.json) | 33 days, 10 transfers and 18 cities. Journey order, lodging base, aliases, optional stops, addresses, maps, sources, price units and shared visit status. |
| [Photo catalogue](../src/data/photos.json) | 67 local image records with multilingual alt text, credit and license. Use the registered IDs when connecting photos to places. |
| [V1 product context](../CONTEXTO.md) | Existing routes, local-date behavior, regional Japanese copy, Portuguese fallback, print readiness and offline cache semantics. |
| [Winter 2027 research](ROTEIRO-INVERNO-2027.md) | Source material, travel decisions, transfers, overnight bases and estimates. |
| [Content authoring guide](GUIA-PREENCHIMENTO.md) | How to research and enter stops, transport, restaurants, shops and images. |
| [V1 implementation](https://github.com/DuduRPP/JapanTrip/tree/c7b09a062194933e1b82e6eb601c914224c96053/src) | Working React pages, hash routing, timeline grouping, service worker and print layout. |
| [V2 pages](../src/pages/) | Astro entry points. React and TypeScript support interactive controls. Static output deploys under `/JapanTrip/`. |

## Redesign sequence

The owner wants a modern Japanese stamp-book diary. Use real destination photographs with source credits and use original artwork for the diary's stamps. Check the root `inspirations/` folder for supplied references when choosing a visual direction. Gather the owner's feedback on design systems in Paper before detailing navigation or screens. Record the approved design, then implement and verify it against the [parity scenarios](testing.md).

The V1 snapshot is available on [backup/v1](https://github.com/DuduRPP/JapanTrip/tree/backup/v1). The older [example branch](https://github.com/DuduRPP/JapanTrip/tree/example) has a separate 12-day demonstration dataset.
