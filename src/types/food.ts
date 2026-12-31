/** Everything is Jaipur-only, so there is no city field. */

export const REVIEW_SOURCES = ["reddit", "x", "google", "blog"] as const;
export type ReviewSource = (typeof REVIEW_SOURCES)[number];

export type LatLng = [lat: number, lng: number];

export interface Restaurant {
  id: string;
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

export const MUST_TRY_GROUPS = [
  { id: "classics", title: "Street food and classics" },
  { id: "cafes", title: "Cafés and coffee" },
] as const;

/** One line on the dish board: a dish and the place to go for it. */
export interface MustTry {
  group: (typeof MUST_TRY_GROUPS)[number]["id"];
  restaurantId: Restaurant["id"];
  dish: string;
  /** One line on why to order it. */
  reason: string;
  /** Something else we order there ourselves, whether or not a guide mentions it. */
  ownPick?: string;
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

export type TimeOfDay = "morning" | "afternoon" | "evening";

export interface TrailStop {
  restaurantId: Restaurant["id"];
  /** Approximate, for drawing the walk on our own map. */
  at: LatLng;
  times: TimeOfDay[];
  /** What to order. */
  order: string;
  note: string;
  tip: string;
}

/** One guide or person mentioning one place, as imported by scripts/import-mentions.mjs. */
export interface Mention {
  place: string;
  area: string;
  dish: string | null;
  /** From -1 (hated it) to 1 (loved it). */
  sentiment: number;
  /** True when the writer is passing on what others say. */
  secondHand: boolean;
  /** Who said it: a guide's website, or one Reddit user. Everything a voice says about a place is one vote. */
  voice: string;
  source: ReviewSource;
  /** Null for Reddit comments that were pasted without a link. */
  url: string | null;
  /** ISO date, or null when unknown. */
  publishedAt: string | null;
}

/** The cumulative opinion of one place. Derived, never stored by hand. */
export interface Score {
  /** From 0 to 10. */
  value: number;
  reviewCount: number;
  bySource: Partial<Record<ReviewSource, number>>;
}
