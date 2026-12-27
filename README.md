# Food-recos

Recommends dishes and restaurants in Jaipur, ranked by what food guides and Reddit users say about them.

The site is called **Kachori Club**. It ranks places on a list and a map, and has a
walking guide to the Old City.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Type check and static build into `out/` |
| `npm run lint` | ESLint |
| `npm test` | Scoring and data tests (needs Node 22.18 or later) |
| `npm run import-mentions -- mentions.csv` | Rebuilds `src/data/mentions.json` from the collected guide mentions |

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which tests, builds and puts the site on GitHub Pages.
The repository's Pages source must be set to **GitHub Actions**.

## Structure

```
public/         The kachori photo
src/
  app/          Pages, layout, and design tokens (globals.css)
  components/   Ranked list, map, dish board, Old City walk, header, saved trail
  data/         Guide mentions (mentions.json) and hand-written details (jaipur.ts)
  lib/          Data access (food.ts), scoring, dish categories, the map, and the saved trail
  types/        Data model (food.ts)
```

## How the ranking works

- A **mention** is one guide or Reddit user naming one place, and usually a dish there, with a sentiment from -1 to 1.
  Mentions are imported, never edited by hand.
- Each **voice** gets one vote per place, however many posts or dishes it covers. A voice is one website or one
  Reddit user.
- The **score** runs from 0 to 10. It starts from five neutral votes, so a place with one rave doesn't
  outrank one that many people like.
- Second-hand praise ("I heard it's good") counts for half. A café's own website doesn't count.
- Places that nobody recommends are left off, and so are stalls whose name nobody gave.

## Adding places

Every recommended place in `mentions.json` appears on the list. Hours, prices, must-try dishes and walk stops are written
by hand in `src/data/jaipur.ts`. Each place there must be named in at least one mention, and hours or prices need
a source. `npm test` checks both.

The map in `src/lib/city-map.ts` is drawn by hand and places neighbourhoods, not exact addresses. A new area
needs an entry in `NEIGHBOURHOODS` to get a pin.

## Credits

Kachori photo: [Jodhpuri Kanda(Pyaaz) Kachori](https://commons.wikimedia.org/wiki/File:Jodhpuri_Kanda(Pyaaz)_Kachori.jpg)
by PabIoChocobar, CC0, with the background removed and the colours brightened.
