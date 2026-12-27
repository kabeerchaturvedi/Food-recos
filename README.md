# Food-recos

Recommends dishes and restaurants in Jaipur, scored from what people say about them online.

The site is called **Kachori Club**. It has a discovery homepage and a walking guide to the Old City.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Production build and type check |
| `npm run lint` | ESLint |
| `npm test` | Scoring and data tests (needs Node 22.18 or later) |
| `npm run import-mentions -- mentions.csv` | Rebuilds `src/data/mentions.json` from the collected guide mentions |

## Structure

```
src/
  app/          Pages, layout, and design tokens (globals.css)
  components/   Cards, header, saved trail, and stand-in illustrations
  data/         Guide mentions (mentions.json) and featured places (jaipur.ts)
  lib/          Data access (food.ts), scoring (scoring.ts), and the saved trail
  types/        Data model (food.ts)
```

## Data model

- **Mention**: one guide naming one place, and usually a dish there. Imported, never edited by hand.
- **Restaurant**: name, area, cost for two, hours, and the page those details come from.
- **Dish**: one dish at one restaurant, with price, diet, spice level, best time and photo.
- **Review**: one opinion from one source, with a link to the original and a sentiment from -1 to 1.
- **Score**: 0 to 10, calculated from all the reviews of a dish or restaurant.

Every review counts equally, whatever its source. The score starts from a few neutral
reviews, so a dish with one rave doesn't outrank one that many people like.

## Adding places

Featured places, dishes, and trail stops are written by hand in `src/data/jaipur.ts`. Each one must be named
in at least one guide, and hours or prices need a source. `npm test` checks both. If no source gives the
hours or price, leave them as `null` and the page says so or leaves them out.

There are no photos yet. Drawings in `src/components/illustration.tsx` stand in for them.
