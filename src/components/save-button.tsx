"use client";

import { Icon } from "@/components/icon";
import { toggleSpot, useSavedTrail, type SavedSpot } from "@/lib/saved-trail";

/** Saves a place to the visitor's trail, or takes it off again. */
export function SaveButton({ spot, className = "" }: { spot: SavedSpot; className?: string }) {
  const saved = useSavedTrail().some((s) => s.id === spot.id);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${spot.name}`}
      onClick={() => toggleSpot(spot)}
      className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-150 hover:bg-emerald-soft ${saved ? "text-emerald" : "text-muted"} ${className}`}
    >
      <Icon name={saved ? "bookmark_added" : "bookmark_add"} className="size-6" />
    </button>
  );
}
