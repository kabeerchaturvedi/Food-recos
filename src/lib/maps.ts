import type { Restaurant } from "@/types/food";

export type MapPlace = Pick<Restaurant, "name" | "area"> & { googlePlaceId?: string | null };

const search = ({ name, area }: MapPlace) => `${name}, ${area}, Jaipur`;

export function mapsUrl(place: MapPlace): string {
  const params = new URLSearchParams({ api: "1", query: search(place) });
  if (place.googlePlaceId) params.set("query_place_id", place.googlePlaceId);
  return `https://www.google.com/maps/search/?${params}`;
}

/** Walking directions through every place, in order. Google works out the times. */
export function walkingRouteUrl(places: MapPlace[]): string {
  if (places.length === 1) return mapsUrl(places[0]);
  const stops = places.map(search);
  const params = new URLSearchParams({
    api: "1",
    travelmode: "walking",
    origin: stops[0],
    destination: stops[stops.length - 1],
  });
  if (stops.length > 2) params.set("waypoints", stops.slice(1, -1).join("|"));
  return `https://www.google.com/maps/dir/?${params}`;
}
