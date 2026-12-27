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
  /** Neighbourhood, e.g. "C-Scheme". */
  area: string;
  /** Rough cost for two, in rupees. */
  costForTwo: number | null;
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
  /** Picked by hand for the must-tries section. */
  mustTry: boolean;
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
