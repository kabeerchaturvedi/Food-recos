import * as jaipur from "@/data/jaipur";
import mentionsJson from "@/data/mentions.json";
import { categoriesOf, type CategoryId } from "@/lib/categories";
import { neighbourhoodOf, type NeighbourhoodId } from "@/lib/city-map";
import { scoreReviews } from "@/lib/scoring";
import type { Debated, Mention, MustTry, Restaurant, TrailStop } from "@/types/food";

/** The only module that knows where data comes from. */

const mentions = (mentionsJson as Mention[]).filter((m) => !jaipur.possiblyClosed.includes(m.place));

export interface Place {
  id: string;
  name: string;
  area: string;
  neighbourhood: NeighbourhoodId | null;
  score: number;
  /** One link per guide, newest first. */
  guides: { name: string; url: string; year: string }[];
  /** Dishes a guide recommends here, the most recommended first. */
  dishes: string[];
  categories: CategoryId[];
  isNew: boolean;
  /** Hand-checked details, for the places we have them for. */
  details: Pick<Restaurant, "costForTwo" | "hours" | "pureVeg" | "detailsUrl" | "googlePlaceId"> | null;
}

const slug = (name: string) =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function groupBy<T>(items: T[], key: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);
  return groups;
}

const average = (numbers: number[]) => numbers.reduce((sum, n) => sum + n, 0) / numbers.length;

/** How many separate guides recommend each dish. */
function countDishes(rows: Mention[]): [dish: string, guides: number][] {
  const liked = rows.filter((m) => m.dish !== null && m.sentiment > 0);
  return [...groupBy(liked, (m) => m.dish!)]
    .map(([dish, found]): [string, number] => [dish, new Set(found.map((m) => m.guide)).size])
    .sort((a, b) => b[1] - a[1]);
}

function toPlace(mentionedAs: string, rows: Mention[]): Place {
  const known = jaipur.restaurants.find((r) => (r.mentionedAs ?? r.name) === mentionedAs);
  const area = known?.area ?? rows.find((m) => m.area !== "")?.area ?? "";
  const byGuide = [...groupBy(rows, (m) => m.guide)];
  const dishes = countDishes(rows).map(([dish]) => dish);
  return {
    id: known?.id ?? slug(mentionedAs),
    name: known?.name ?? mentionedAs,
    area,
    neighbourhood: neighbourhoodOf(area),
    // Each guide gets one vote, however many dishes or posts it covers.
    score: scoreReviews(byGuide.map(([, found]) => ({ source: "blog", sentiment: average(found.map((m) => m.sentiment)) })))!.value,
    guides: byGuide
      .map(([name, found]) => {
        const newest = found.reduce((a, b) => (b.publishedAt > a.publishedAt ? b : a));
        return { name, url: newest.url, year: newest.publishedAt.slice(0, 4) };
      })
      .sort((a, b) => b.year.localeCompare(a.year)),
    dishes,
    categories: categoriesOf(dishes),
    isNew: known !== undefined && jaipur.newPlaces.includes(known.id),
    details: known ?? null,
  };
}

const ranked = [...groupBy(mentions, (m) => m.place)]
  .map(([name, rows]) => toPlace(name, rows))
  .sort((a, b) => b.score - a.score || b.guides.length - a.guides.length || b.guides[0].year.localeCompare(a.guides[0].year) || a.name.localeCompare(b.name));

function getPlace(id: Restaurant["id"]): Place {
  const place = ranked.find((p) => p.id === id);
  if (!place) throw new Error(`No place with the id ${id}`);
  return place;
}

/** Every place, best first. */
export const getRankedPlaces = (): Place[] => ranked;

export function getMustTries(): (MustTry & { place: Place; guideCount: number })[] {
  return jaipur.mustTries
    .map((pick) => {
      const known = jaipur.restaurants.find((r) => r.id === pick.restaurantId)!;
      const counts = new Map(countDishes(mentions.filter((m) => m.place === (known.mentionedAs ?? known.name))));
      return { ...pick, place: getPlace(pick.restaurantId), guideCount: counts.get(pick.dish) ?? 0 };
    })
    .sort((a, b) => b.guideCount - a.guideCount);
}

export const getDebated = (): (Debated & { place: Place })[] =>
  jaipur.debated.map((entry) => ({ ...entry, place: getPlace(entry.restaurantId) }));

export const getOldCityStops = (): (TrailStop & { place: Place })[] =>
  jaipur.oldCityStops.map((stop) => ({ ...stop, place: getPlace(stop.restaurantId) }));

export const getGuideCount = () => new Set(mentions.map((m) => m.guide)).size;
