"use client";

import { Icon } from "@/components/icon";
import { toggleSpot, useSavedTrail, type SavedSpot } from "@/lib/saved-trail";

const STYLES = {
  icon: "p-1 -m-1 rounded-full hover:text-primary",
  round: "grid size-10 place-items-center rounded-full border border-outline-variant bg-surface-low hover:border-primary",
  text: "inline-flex items-center gap-1 text-label-sm text-primary hover:underline",
  primary: "inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-label-lg text-on-primary hover:bg-primary-container",
};

/** Saves a place to the visitor's trail, or takes it off again. */
export function SaveButton({ spot, look = "icon" }: { spot: SavedSpot; look?: keyof typeof STYLES }) {
  const saved = useSavedTrail().some((s) => s.id === spot.id);
  const color = saved ? "text-primary" : "text-on-surface-variant";
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${spot.name} to trail`}
      onClick={() => toggleSpot(spot)}
      className={`shrink-0 transition-colors duration-140 ease-standard ${STYLES[look]} ${look === "icon" || look === "round" ? color : ""}`}
    >
      {look !== "primary" && <Icon name={saved ? "bookmark_added" : "bookmark_add"} className={look === "text" ? "size-4" : "size-5"} />}
      {look === "text" && (saved ? "Saved" : "Save Spot")}
      {look === "primary" && (saved ? "Saved to Trail" : "Save Stop")}
    </button>
  );
}
