"use client";

import { useState } from "react";
import { Illustration } from "@/components/illustration";
import { pill } from "@/components/pill";
import { SaveButton } from "@/components/save-button";
import type { Featured } from "@/lib/food";
import { guides, placeMeta } from "@/lib/format";
import type { TimeOfDay, TrailStop } from "@/types/food";

type Stop = Featured<TrailStop>;

const FILTERS: { value: TimeOfDay | "all"; label: string }[] = [
  { value: "all", label: "All Day" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

const number = (index: number) => String(index + 1).padStart(2, "0");

export function TrailExplorer({ stops }: { stops: Stop[] }) {
  const [filter, setFilter] = useState<TimeOfDay | "all">("all");
  const [selectedId, setSelectedId] = useState(stops[0].place.id);

  const visible = stops.filter((stop) => filter === "all" || stop.times.includes(filter));
  // If the filter hides the selected stop, show the first one that's left.
  const active = visible.find((stop) => stop.place.id === selectedId) ?? visible[0];
  const activeNumber = number(stops.indexOf(active));

  return (
    <>
      <div className="flex flex-col justify-between gap-4 border-b border-outline-variant pb-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-headline-md">Walkable Trail Stops</h2>
          <p className="text-body-md text-on-surface-variant">Filter by time of day to plan when to visit each kitchen.</p>
        </div>
        <div role="group" aria-label="Time of day" className="flex flex-wrap items-center gap-2">
          {FILTERS.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={pill(filter === value)}>
              {label}
              {value === "all" && ` (${stops.length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 pt-8 lg:grid-cols-12">
        <ol className="flex flex-col gap-4 lg:col-span-7">
          {visible.map((stop) => {
            const index = stops.indexOf(stop);
            const selected = stop === active;
            return (
              <li key={stop.place.id} className="flex animate-enter flex-col gap-4">
                <article
                  className={`relative flex flex-col gap-2 rounded-lg bg-surface-lowest p-6 transition duration-240 ease-standard ${
                    selected ? "inset-ring-2 inset-ring-primary" : "inset-ring-1 inset-ring-outline-variant hover:-translate-y-0.5 hover:inset-ring-primary"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full font-mono text-mono-sm tabular-nums ${
                          selected ? "bg-primary text-on-primary" : "bg-surface-container"
                        }`}
                      >
                        {number(index)}
                      </span>
                      <div>
                        <h3 className="text-title-lg">
                          {/* Stretched over the card, so all of it can be clicked. */}
                          <button
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setSelectedId(stop.place.id)}
                            className="text-left after:absolute after:inset-0 after:rounded-lg"
                          >
                            {stop.place.name}
                          </button>
                        </h3>
                        <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{placeMeta(stop.place)}</p>
                      </div>
                    </div>
                    {index === 0 ? (
                      <span className="shrink-0 rounded-full bg-surface-variant px-2 py-1 text-label-sm text-on-surface-variant">Start Here</span>
                    ) : (
                      <span className="shrink-0 pt-1 text-right font-mono text-mono-sm text-secondary uppercase max-sm:hidden">
                        {stop.times.join(" / ")}
                      </span>
                    )}
                  </div>
                  <p className="text-body-md text-pretty text-on-surface-variant">{stop.note}</p>
                </article>
                {/* On small screens the details open under the stop you tapped. */}
                {selected && <StopDetails stop={stop} number={activeNumber} className="lg:hidden" />}
              </li>
            );
          })}
        </ol>
        <StopDetails stop={active} number={activeNumber} className="max-lg:hidden lg:sticky lg:top-24 lg:col-span-5" />
      </div>
    </>
  );
}

function StopDetails({ stop, number, className }: { stop: Stop; number: string; className: string }) {
  const { place } = stop;
  return (
    <aside
      aria-label={`About ${place.name}`}
      className={`flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-lowest p-6 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-mono-sm text-secondary tabular-nums">STOP {number} · {stop.badge}</span>
        <span className="text-right text-label-sm text-primary">{place.pureVeg ? "Pure Veg" : `Named in ${guides(place.guideCount)}`}</span>
      </div>
      <div className="h-52 overflow-hidden rounded-md">
        <Illustration scene={stop.scene} />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-headline-md">{place.name}</h3>
        <p className="text-label-lg text-primary">What to order: {stop.order}</p>
        <p className="text-body-md text-pretty text-on-surface-variant">{stop.tip}</p>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-outline-variant pt-2">
        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {place.hours ?? "Hours not confirmed"}
          {place.detailsUrl && (
            <>
              <br />
              <a href={place.detailsUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-primary">
                Source
              </a>
            </>
          )}
        </span>
        <SaveButton spot={place} look="primary" />
      </div>
    </aside>
  );
}
