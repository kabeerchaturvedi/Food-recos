import type { Dish, Restaurant, Review } from "@/types/food";

/**
 * Made-up placeholders so the page has something to show. The dishes are real
 * Jaipur food, but the places, prices and details are not. There are no sample
 * reviews on purpose, so no score on the page can be mistaken for a real one.
 */
export const restaurants: Restaurant[] = [
  { id: "p1", slug: "sample-place-1", name: "Sample place 1", area: "Old City", costForTwo: 200, googlePlaceId: null },
  { id: "p2", slug: "sample-place-2", name: "Sample place 2", area: "C-Scheme", costForTwo: 1200, googlePlaceId: null },
  { id: "p3", slug: "sample-place-3", name: "Sample place 3", area: "Bapu Nagar", costForTwo: 600, googlePlaceId: null },
];

export const dishes: Dish[] = [
  {
    id: "d1", slug: "pyaaz-kachori", restaurantId: "p1", name: "Pyaaz kachori",
    category: "snack", diet: "veg", spice: 2, bestTime: "morning", price: 50,
    reason: "Flaky fried pastry packed with spiced onion.", photo: null, mustTry: true,
  },
  {
    id: "d2", slug: "laal-maas", restaurantId: "p2", name: "Laal maas",
    category: "main", diet: "non-veg", spice: 3, bestTime: "evening", price: 550,
    reason: "Slow-cooked mutton in a fiery red chilli gravy.", photo: null, mustTry: true,
  },
  {
    id: "d3", slug: "dal-baati-churma", restaurantId: "p3", name: "Dal baati churma",
    category: "main", diet: "veg", spice: 1, bestTime: "afternoon", price: 300,
    reason: "Baked wheat rolls with ghee, lentils and a sweet crumble.", photo: null, mustTry: true,
  },
  {
    id: "d4", slug: "ghewar", restaurantId: "p1", name: "Ghewar",
    category: "sweet", diet: "veg", spice: 0, bestTime: "any", price: 120,
    reason: "Honeycomb disc soaked in syrup, often topped with rabri.", photo: null, mustTry: true,
  },
];

export const reviews: Review[] = [];
