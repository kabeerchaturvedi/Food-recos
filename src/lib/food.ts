import * as jaipur from "@/data/jaipur";
import mentionsJson from "@/data/mentions.json";
import { categoriesOf, type CategoryId } from "@/lib/categories";
import { NEIGHBOURHOODS, neighbourhoodOf, type NeighbourhoodId } from "@/lib/city-map";
import { scoreReviews } from "@/lib/scoring";
import { guideName, pickedBy, REDDIT_USER } from "@/lib/sources";
import type { Debated, Mention, MustTry, Restaurant, TrailStop } from "@/types/food";

/** The only module that knows where data comes from. */

const mentions = (mentionsJson as Mention[]).filter((m) => !jaipur.possiblyClosed.includes(m.place));

export interface Voice {
  name: string;
  url: string | null;
  year: string | null;
  isGuide: boolean;
}

export interface Place {
  id: string;
  name: string;
  area: string;
  neighbourhood: NeighbourhoodId | null;
  score: number;
  /** The guides and people who recommend it, newest first. */
  fans: Voice[];
  /** Who recommends it, in a few words. */
  pickedBy: string;
  /** The ones who were lukewarm or disliked it. */
  critics: Voice[];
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

/** How many separate voices recommend each dish. */
function countDishes(rows: Mention[]): [dish: string, count: number][] {
  const liked = rows.filter((m) => m.dish !== null && m.sentiment > 0);
  return [...groupBy(liked, (m) => m.dish!)]
    .map(([dish, found]): [string, number] => [dish, new Set(found.map((m) => m.voice)).size])
    .sort((a, b) => b[1] - a[1]);
}

function toVoice(rows: Mention[]): Voice {
  const newest = rows.reduce((a, b) => ((b.publishedAt ?? "") > (a.publishedAt ?? "") ? b : a));
  const isGuide = newest.source === "blog";
  return {
    name: isGuide ? guideName(newest.voice) : REDDIT_USER,
    url: newest.url,
    year: newest.publishedAt?.slice(0, 4) ?? null,
    isGuide,
  };
}

function toPlace(mentionedAs: string, rows: Mention[]): Place {
  const known = jaipur.restaurants.find((r) => (r.mentionedAs ?? r.name) === mentionedAs);
  const area = known?.area ?? rows.find((m) => m.area !== "")?.area ?? "";
  const voices = [...groupBy(rows, (m) => m.voice).values()].map((found) => ({
    voice: toVoice(found),
    source: found[0].source,
    sentiment: average(found.map((m) => m.sentiment)),
    // Passing on what others say counts for half.
    weight: found.every((m) => m.secondHand) ? 0.5 : 1,
  }));
  const newestFirst = (list: typeof voices) =>
    list.map(({ voice }) => voice).sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));
  const dishes = countDishes(rows).map(([dish]) => dish);
  return {
    id: known?.id ?? slug(mentionedAs),
    name: known?.name ?? mentionedAs,
    area,
    neighbourhood: neighbourhoodOf(area),
    // Each voice gets one vote, however many dishes or posts it covers.
    score: scoreReviews(voices)!.value,
    fans: newestFirst(voices.filter((v) => v.sentiment > 0)),
    pickedBy: pickedBy(voices.filter((v) => v.sentiment > 0).map((v) => v.voice.name)),
    critics: newestFirst(voices.filter((v) => v.sentiment <= 0)),
    dishes,
    categories: categoriesOf(dishes),
    isNew: known !== undefined && jaipur.newPlaces.includes(known.id),
    details: known ?? null,
  };
}

const ranked = [...groupBy(mentions, (m) => m.place)]
  .map(([name, rows]) => toPlace(name, rows))
  // This is a list of recommendations, so a place nobody recommends isn't on it.
  .filter((place) => place.fans.length > 0)
  .sort((a, b) => b.score - a.score || b.fans.length - a.fans.length || (b.fans[0].year ?? "").localeCompare(a.fans[0].year ?? "") || a.name.localeCompare(b.name));

function getPlace(id: Restaurant["id"]): Place {
  const place = ranked.find((p) => p.id === id);
  if (!place) throw new Error(`No place with the id ${id}`);
  return place;
}

/** Every place, best first. */
export const getRankedPlaces = (): Place[] => ranked;

/** Every place under its neighbourhood, the neighbourhoods with the most places first. */
export function getPlacesByNeighbourhood(): { id: string; name: string; places: Place[] }[] {
  const groups = NEIGHBOURHOODS.map(({ id, name }) => ({ id, name, places: ranked.filter((p) => p.neighbourhood === id) }))
    .filter(({ places }) => places.length > 0)
    .sort((a, b) => b.places.length - a.places.length);
  return [...groups, { id: "elsewhere", name: "Elsewhere in Jaipur", places: ranked.filter((p) => p.neighbourhood === null) }];
}

/** The most widely recommended first. `pickedBy` is empty when only we recommend the dish. */
export function getMustTries(): (MustTry & { place: Pick<Restaurant, "name" | "area">; pickedBy: string })[] {
  return jaipur.mustTries
    .map((pick) => {
      const known = jaipur.restaurants.find((r) => r.id === pick.restaurantId)!;
      const fans = mentions.filter((m) => m.place === (known.mentionedAs ?? known.name) && m.dish === pick.dish && m.sentiment > 0);
      const names = [...groupBy(fans, (m) => m.voice).values()].map((rows) => toVoice(rows).name);
      return { ...pick, place: known, pickedBy: pickedBy(names), fanCount: names.length };
    })
    .sort((a, b) => b.fanCount - a.fanCount);
}

export const getDebated = (): (Debated & { place: Place })[] =>
  jaipur.debated.map((entry) => ({ ...entry, place: getPlace(entry.restaurantId) }));

export const getOldCityStops = (): (TrailStop & { place: Place })[] =>
  jaipur.oldCityStops.map((stop) => ({ ...stop, place: getPlace(stop.restaurantId) }));

const countVoices = (source: Mention["source"]) => new Set(mentions.filter((m) => m.source === source).map((m) => m.voice)).size;
export const getGuideCount = () => countVoices("blog");
export const getRedditUserCount = () => countVoices("reddit");
