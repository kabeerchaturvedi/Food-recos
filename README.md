# Food-recos

Recommends dishes and restaurants in Jaipur, ranked by what food guides and Reddit users say about them.

The site is called **Food Reccos**. It ranks places on a list and a map, lists them
all by neighbourhood, and has a walking guide to the Old City.

Live at https://www.food-reccos.online/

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

The custom domain is set in the same place, under **Settings > Pages**, not by a `CNAME` file. After changing it,
run the workflow again: the links in the pages are built for the address that was set when the build ran.

## Visitor numbers

Visits are counted by [Cloudflare Web Analytics](https://dash.cloudflare.com/?to=/:account/web-analytics), which works
without moving the domain's DNS. Set `ANALYTICS_TOKEN` in `src/lib/site.ts` to the token in the site's Cloudflare
snippet. While it is empty, the site works as usual and counts nothing.

## Structure

```
src/
  app/          Pages, layout, and design tokens (globals.css)
  components/   Ranked list, map, dish board, Old City walk, header, saved trail
  images/       The Jaipur collage at the top of the homepage
  data/         Guide mentions (mentions.json) and hand-written details (jaipur.ts)
  lib/          Data access (food.ts), scoring, dish categories, the map, and the saved trail
  types/        Data model (food.ts)
```

## Search engines

- Each page gets its title, description, canonical address and link preview from `pageMetadata()` in `src/lib/seo.ts`.
- `src/app/sitemap.ts` lists the pages for search engines. Add new pages there. The dates come from git, so the deploy
  fetches the full history.
- The link preview is `src/app/opengraph-image.jpg`.
- Our scores are left out of the structured data, because Google doesn't allow ratings gathered from other websites.

## How the ranking works

- A **mention** is one guide or Reddit user naming one place, and usually a dish there, with a sentiment from -1 to 1.
  Mentions are imported, never edited by hand.
- Each **voice** gets one vote per place, however many posts or dishes it covers. A voice is one website or one
  Reddit user.
- The **score** runs from 0 to 10. It starts from five neutral votes, so a place with one rave doesn't
  outrank one that many people like.
- Second-hand praise ("I heard it's good") counts for half. A café's own website doesn't count.
- Our own must-try picks are labelled as ours on the page and never change a score.
- Places that nobody recommends are left off, and so are stalls whose name nobody gave.

## Adding places

Every recommended place in `mentions.json` appears on the list. Hours, prices, must-try dishes and walk stops are written
by hand in `src/data/jaipur.ts`. Each place there must be named in at least one mention, and hours or prices need
a source. `npm test` checks both.

The map in `src/lib/city-map.ts` is drawn by hand and places neighbourhoods, not exact addresses. A new area
needs an entry in `NEIGHBOURHOODS` to get a pin.
