/** Everything is Jaipur-only, so there is no city field. */

export const REVIEW_SOURCES = ["reddit", "x", "google", "blog"] as const;
export type ReviewSource = (typeof REVIEW_SOURCES)[number];

export type Diet = "veg" | "egg" | "non-veg";
export type SpiceLevel = 0 | 1 | 2 | 3;
export type DishCategory = "snack" | "main" | "sweet" | "drink";
export type BestTime = "morning" | "afternoon" | "evening" | "any";

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  /** Name used in src/data/mentions.json, when it differs from `name`. */
  mentionedAs?: string;
  /** Neighbourhood, e.g. "C-Scheme". */
  area: string;
  /** Rough cost for two, in rupees. */
  costForTwo: number | null;
  /** Opening hours, e.g. "8 AM – 11 PM". Null when no source gives them. */
  hours: string | null;
  pureVeg: boolean;
  /** The page the hours and cost come from. */
  detailsUrl: string | null;
  /**
   * Used to link out to Google Maps. The Places API policy allows storing place
   * IDs, but not names, addresses or review text fetched from the API.
   */
  googlePlaceId: string | null;
}

/** A dish as served at one restaurant. */
export interface Dish {
  id: string;
  slug: string;
  restaurantId: Restaurant["id"];
  name: string;
  category: DishCategory;
  diet: Diet;
  spice: SpiceLevel;
  bestTime: BestTime;
  /** Rupees. */
  price: number | null;
  /** One line on why to order it. */
  reason: string;
  photo: { src: string; alt: string; credit: string } | null;
  scene: Scene;
  /** Picked by hand for the must-tries section. */
  mustTry: boolean;
}

/** Which illustration stands in until there is a photo. */
export type Scene = "kachori" | "lassi" | "chaat" | "coffee" | "ghewar" | "curry" | "haveli" | "bazaar" | "jalebi" | "chai";

export type TimeOfDay = "morning" | "afternoon" | "evening";

/** One place on the homepage or on a trail, with what to order there. */
export interface Pick {
  restaurantId: Restaurant["id"];
  /** What to order. Every item appears in at least one guide. */
  order: string;
  note: string;
  scene: Scene;
}

export interface Craving extends Pick {
  label: string;
  badge: string;
}

/** A place where the guides and a local reviewer disagree. */
export interface Debated {
  restaurantId: Restaurant["id"];
  /** What the guides like there. */
  praise: string;
  /** What the reviewer said, in our own words. */
  criticism: string;
  criticismUrl: string;
}

export interface TrailStop extends Pick {
  times: TimeOfDay[];
  badge: string;
  tip: string;
}

export interface Trail {
  slug: string;
  name: string;
  summary: string;
  /** Matches the start of `area` in the mentions, to count the places we know there. */
  areas: string[];
  /** Empty until the guide is written. */
  stops: TrailStop[];
}

/** One guide mentioning one place, as imported by scripts/import-mentions.mjs. */
export interface Mention {
  place: string;
  area: string;
  dish: string | null;
  sentiment: number;
  source: ReviewSource;
  url: string;
  publishedAt: string;
}

/** One person's opinion, about a restaurant or one dish there. */
export interface Review {
  id: string;
  source: ReviewSource;
  /** Link to the original post. */
  url: string;
  restaurantId: Restaurant["id"];
  /** Null when the review is about the place in general. */
  dishId: Dish["id"] | null;
  /** From -1 (hated it) to 1 (loved it). */
  sentiment: number;
  /** ISO date. */
  postedAt: string;
}

/** The cumulative opinion for one dish or restaurant. Derived, never stored by hand. */
export interface Score {
  /** From 0 to 10. */
  value: number;
  reviewCount: number;
  bySource: Partial<Record<ReviewSource, number>>;
}
