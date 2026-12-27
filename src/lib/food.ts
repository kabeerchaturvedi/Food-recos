import * as jaipur from "@/data/jaipur";
import mentionsJson from "@/data/mentions.json";
import { scoreReviews } from "@/lib/scoring";
import type { Craving, Debated, Dish, Mention, Pick, Restaurant, Review, Score, Trail, TrailStop } from "@/types/food";

/** The only module that knows where data comes from. */

const mentions = mentionsJson as Mention[];

/** A restaurant plus how many different guides name it. */
export type Place = Restaurant & { guideCount: number };
export type RankedDish = Dish & { restaurant: Place; score: Score | null };
export type Featured<T extends Pick = Pick> = T & { place: Place };
export type TrailSummary = Omit<Trail, "stops" | "areas"> & { stopCount: number; placeCount: number };

const mentionsOf = (restaurant: Restaurant) =>
  mentions.filter((m) => m.place === (restaurant.mentionedAs ?? restaurant.name));

const withPlace = <T extends { restaurantId: Restaurant["id"] }>(pick: T): T & { place: Place } => ({
  ...pick,
  place: getPlace(pick.restaurantId),
});

const byScore = (a: { score: Score | null }, b: { score: Score | null }) =>
  (b.score?.value ?? -1) - (a.score?.value ?? -1);

function getPlace(id: Restaurant["id"]): Place {
  const restaurant = jaipur.restaurants.find((r) => r.id === id);
  if (!restaurant) throw new Error(`No restaurant with the id ${id}`);
  return { ...restaurant, guideCount: new Set(mentionsOf(restaurant).map((m) => m.url)).size };
}

function reviewsOf(dish: Dish, restaurant: Restaurant): Review[] {
  return mentionsOf(restaurant)
    .filter((m) => m.dish === dish.name)
    .map((m) => ({
      id: `${dish.id}:${m.url}`,
      source: m.source,
      url: m.url,
      restaurantId: restaurant.id,
      dishId: dish.id,
      sentiment: m.sentiment,
      postedAt: m.publishedAt,
    }));
}

export function getMustTries(): RankedDish[] {
  return jaipur.dishes
    .filter((dish) => dish.mustTry)
    .map((dish) => {
      const restaurant = getPlace(dish.restaurantId);
      return { ...dish, restaurant, score: scoreReviews(reviewsOf(dish, restaurant)) };
    })
    .sort(byScore);
}

export const getCravings = (): Featured<Craving>[] => jaipur.cravings.map(withPlace);
export const getOpenings = (): Featured[] => jaipur.openings.map(withPlace);
export const getGems = () => ({ featured: withPlace(jaipur.featuredGem), others: jaipur.gems.map(withPlace) });

/** Includes the year of the newest guide, so readers can weigh it against the review. */
export function getDebated(): (Debated & { place: Place; latestGuide: string })[] {
  return jaipur.debated.map((entry) => {
    const pick = withPlace(entry);
    const dates = mentionsOf(pick.place).map((m) => m.publishedAt).sort();
    return { ...pick, latestGuide: dates[dates.length - 1].slice(0, 4) };
  });
}

export function getTrails(): TrailSummary[] {
  return jaipur.trails.map(({ stops, areas, ...trail }) => ({
    ...trail,
    stopCount: stops.length,
    placeCount: new Set(mentions.filter((m) => areas.some((area) => m.area.startsWith(area))).map((m) => m.place)).size,
  }));
}

export function getOldCityStops(): Featured<TrailStop>[] {
  const trail = jaipur.trails.find((t) => t.slug === jaipur.OLD_CITY);
  return (trail?.stops ?? []).map(withPlace);
}

export const getGuideCount = () => new Set(mentions.map((m) => m.url)).size;
