import { dishes, restaurants, reviews } from "@/data/sample";
import { scoreReviews } from "@/lib/scoring";
import type { Dish, Restaurant, Score } from "@/types/food";

/** The only module that knows where data comes from. Swap the import above for real data. */

export type RankedDish = Dish & { restaurant: Restaurant; score: Score | null };
export type RankedRestaurant = Restaurant & { score: Score | null };

const byScore = (a: { score: Score | null }, b: { score: Score | null }) =>
  (b.score?.value ?? -1) - (a.score?.value ?? -1);

export function getMustTries(): RankedDish[] {
  return dishes
    .filter((dish) => dish.mustTry)
    .map((dish) => {
      const restaurant = restaurants.find((r) => r.id === dish.restaurantId);
      if (!restaurant) throw new Error(`Dish ${dish.id} has no restaurant`);
      const score = scoreReviews(reviews.filter((r) => r.dishId === dish.id));
      return { ...dish, restaurant, score };
    })
    .sort(byScore);
}

export function getRestaurants(): RankedRestaurant[] {
  return restaurants
    .map((restaurant) => ({
      ...restaurant,
      score: scoreReviews(reviews.filter((r) => r.restaurantId === restaurant.id)),
    }))
    .sort(byScore);
}

export function mapsUrl({ name, area, googlePlaceId }: Restaurant): string {
  const params = new URLSearchParams({ api: "1", query: `${name}, ${area}, Jaipur` });
  if (googlePlaceId) params.set("query_place_id", googlePlaceId);
  return `https://www.google.com/maps/search/?${params}`;
}
