"use client";

import { useState } from "react";
import { CityMap, pinPosition } from "@/components/city-map";
import { SaveButton } from "@/components/save-button";
import { Score } from "@/components/score";
import { OLD_CITY_VIEW } from "@/lib/city-map";
import type { getOldCityStops } from "@/lib/food";
import { joinFacts, rupeesForTwo } from "@/lib/format";
import { mapsUrl } from "@/lib/maps";
import type { TimeOfDay } from "@/types/food";

const FILTERS: { value: TimeOfDay | "all"; label: string }[] = [
  { value: "all", label: "All day" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

export function OldCityWalk({ stops }: { stops: ReturnType<typeof getOldCityStops> }) {
  const [filter, setFilter] = useState<TimeOfDay | "all">("all");
  const isOn = (stop: (typeof stops)[number]) => filter === "all" || stop.times.includes(filter);

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
      <div className="max-lg:order-last">
        <div role="group" aria-label="Time of day" className="mb-6 flex flex-wrap gap-2">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={`rounded-full border-[1.5px] px-4 py-2.5 text-[15px] font-semibold transition-colors duration-150 ${
                filter === value ? "border-accent bg-accent text-paper" : "border-line text-accent hover:border-accent"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <ol>
          {stops.map((stop, index) => {
            if (!isOn(stop)) return null;
            const { place } = stop;
            const facts = joinFacts([
              place.details?.costForTwo ? rupeesForTwo(place.details.costForTwo) : null,
              place.details?.hours ?? null,
              place.details?.pureVeg ? "Pure veg" : null,
            ]);
            return (
              <li key={place.id} className="flex gap-4 border-t border-line py-7 sm:gap-6">
                <span className="w-10 shrink-0 font-display text-[40px] leading-none font-extrabold text-number tabular-nums">{index + 1}</span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-[26px] leading-tight font-extrabold tracking-tight">{place.name}</h2>
                      <p className="text-muted"><em>{place.area}</em>, {stop.times.join(" or ")}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Score value={place.score} className="size-11 text-base" />
                      <SaveButton spot={place} />
                    </div>
                  </div>
                  <p className="text-lg text-pretty"><strong>Order the {stop.order.charAt(0).toLowerCase() + stop.order.slice(1)}.</strong> {stop.note}</p>
                  <p className="text-pretty text-muted">{stop.tip}</p>
                  <p className="text-[15px]">
                    {facts && (
                      <>
                        {facts} (<a href={place.details!.detailsUrl!} target="_blank" rel="noreferrer" className="underline underline-offset-4">source</a>)
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    <a href={mapsUrl(place)} target="_blank" rel="noreferrer" className="font-semibold text-accent underline underline-offset-4">Open in Google Maps</a>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="lg:sticky lg:top-6">
        <CityMap view={OLD_CITY_VIEW}>
          {stops.map((stop, index) => (
            <span
              key={stop.place.id}
              style={pinPosition(stop.at, OLD_CITY_VIEW)}
              className={`absolute grid size-8.5 -translate-1/2 place-items-center rounded-full bg-emerald font-bold text-white ring-3 ring-paper transition-opacity duration-150 ${isOn(stop) ? "" : "opacity-30"}`}
            >
              {index + 1}
            </span>
          ))}
        </CityMap>
        <p className="mt-3 text-sm text-muted">Drawn by hand, so positions are approximate. Use the Google Maps route for directions.</p>
      </div>
    </div>
  );
}
