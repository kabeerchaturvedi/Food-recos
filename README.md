# Food-recos

Recommends dishes and restaurants in Jaipur, scored from what people say about them online.

The app currently shows sample data only. No reviews have been collected yet.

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
| `npm test` | Scoring tests (needs Node 22.18 or later) |

## Structure

```
src/
  app/          Pages, layout and global styles
  components/   Dish card and score badge
  data/         Sample data
  lib/          Data access (food.ts) and scoring (scoring.ts)
  types/        Data model (food.ts)
```

## Data model

- **Restaurant**: name, area, cost for two and an optional Google place ID.
- **Dish**: one dish at one restaurant, with price, diet, spice level, best time and photo.
- **Review**: one opinion from one source, with a link to the original and a sentiment from -1 to 1.
- **Score**: 0 to 10, calculated from all the reviews of a dish or restaurant.

Every review counts equally, whatever its source. The score starts from a few neutral
reviews, so a dish with one rave doesn't outrank one that many people like.

To use real data, change the import in `src/lib/food.ts`.
