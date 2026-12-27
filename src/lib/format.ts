import type { Restaurant } from "@/types/food";

export const rupeesForTwo = (cost: number) => `₹${cost.toLocaleString("en-IN")} for two`;

export const guides = (count: number) => `${count} ${count === 1 ? "guide" : "guides"}`;

/** The facts we have on a place, joined for a line of metadata. Unknown ones are left out. */
export function placeMeta(place: Restaurant & { guideCount: number }): string {
  return [
    place.area,
    place.costForTwo !== null && rupeesForTwo(place.costForTwo),
    place.pureVeg && "Pure veg",
    place.hours,
    // Something to go on when no source gives a cost or hours.
    place.costForTwo === null && place.hours === null && `Named in ${guides(place.guideCount)}`,
  ]
    .filter((fact) => typeof fact === "string" && fact !== "")
    // Lines may break between facts, not inside "8 AM – 11 PM".
    .map((fact) => String(fact).replaceAll(" ", "\u00a0"))
    .join(" · ");
}
