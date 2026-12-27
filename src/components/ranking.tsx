"use client";

import { useRef, useState } from "react";
import { CityMap, pinPosition } from "@/components/city-map";
import { Icon } from "@/components/icon";
import { Pager } from "@/components/pager";
import { SaveButton } from "@/components/save-button";
import { Score } from "@/components/score";
import { CATEGORIES, isIn, type CategoryId } from "@/lib/categories";
import { NEIGHBOURHOODS, type NeighbourhoodId } from "@/lib/city-map";
import type { Place, Voice } from "@/lib/food";
import { joinFacts, rupeesForTwo } from "@/lib/format";
import { mapsUrl } from "@/lib/maps";

const PER_PAGE = 10;
const CHIP = "rounded-full border-[1.5px] px-4 py-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors duration-150";
const chip = (on: boolean) => `${CHIP} ${on ? "border-accent bg-accent text-paper" : "border-line text-accent hover:border-accent"}`;

const matches = (place: Place, query: string) =>
  [place.name, place.area, ...place.dishes].some((text) => text.toLowerCase().includes(query));

export function Ranking({ places }: { places: Place[] }) {
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [area, setArea] = useState<NeighbourhoodId | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const [hovered, setHovered] = useState<NeighbourhoodId | null>(null);

  const query = search.trim().toLowerCase();
  // The map keeps every neighbourhood that fits the other filters, so you can hop between them.
  const onMap = places.filter((p) => (!category || p.categories.includes(category)) && (!query || matches(p, query)));
  const found = area ? onMap.filter((p) => p.neighbourhood === area) : onMap;
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const areaName = NEIGHBOURHOODS.find((n) => n.id === area)?.name;

  // Any change to the filters starts again from the first page.
  function filterBy(change: { category?: CategoryId | null; area?: NeighbourhoodId | null; search?: string }) {
    if (change.category !== undefined) setCategory(change.category);
    if (change.area !== undefined) setArea(change.area);
    if (change.search !== undefined) setSearch(change.search);
    setPage(1);
  }

  function turnTo(next: number) {
    setPage(next);
    top.current?.scrollIntoView();
  }

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="What are you after?" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-0">
          <button type="button" aria-pressed={!category} onClick={() => filterBy({ category: null })} className={chip(!category)}>Everything</button>
          {CATEGORIES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => filterBy({ category: category === id ? null : id })} className={chip(category === id)}>
              {label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(event) => filterBy({ search: event.target.value })}
          placeholder="Search a dish or place"
          aria-label="Search a dish or place"
          className="h-11.5 min-w-0 rounded-full border-[1.5px] border-line px-5 text-base placeholder:text-muted hover:border-accent lg:w-64"
        />
      </div>

      <div ref={top} className="mt-3 flex scroll-mt-2 items-center justify-between gap-4 pt-2">
        <p role="status" className="flex flex-wrap gap-x-3 text-muted">
          <span>
            <strong className="text-ink tabular-nums">{found.length}</strong> {found.length === 1 ? "place" : "places"}
            {areaName && ` in ${areaName}`}
          </span>
          {area && (
            <button type="button" onClick={() => filterBy({ area: null })} className="font-semibold text-accent underline underline-offset-4">
              Show all of Jaipur
            </button>
          )}
        </p>
        <div role="group" aria-label="View" className="flex rounded-full bg-wash p-1 lg:hidden">
          {(["list", "map"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={`min-h-10 rounded-full px-5 font-semibold capitalize ${view === option ? "bg-accent text-paper" : "text-accent"}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <div className={view === "map" ? "max-lg:hidden" : ""}>
          <ol>
            {shown.map((place) => (
              <Row key={place.id} place={place} rank={places.indexOf(place) + 1} category={category} onHover={setHovered} />
            ))}
          </ol>
          {found.length === 0 && (
            <div className="border-t border-line py-10">
              <p className="text-lg">Nobody recommends that yet.</p>
              <button type="button" onClick={() => filterBy({ category: null, area: null, search: "" })} className="mt-2 font-semibold text-accent underline underline-offset-4">Clear the filters</button>
            </div>
          )}
          {found.length > PER_PAGE && <Pager page={page} pages={Math.ceil(found.length / PER_PAGE)} onChange={turnTo} />}
        </div>

        <div className={`lg:sticky lg:top-6 ${view === "list" ? "max-lg:hidden" : ""}`}>
          <CityMap>
            {NEIGHBOURHOODS.map((hood) => {
              const here = onMap.filter((p) => p.neighbourhood === hood.id);
              if (here.length === 0) return null;
              const active = hood.id === area || hood.id === hovered;
              return (
                <button
                  key={hood.id}
                  type="button"
                  aria-pressed={hood.id === area}
                  aria-label={`${hood.name}: ${here.length} ${here.length === 1 ? "place" : "places"}, best score ${here[0].score.toFixed(1)}`}
                  onClick={() => {
                    filterBy({ area: hood.id === area ? null : hood.id });
                    setView("list");
                  }}
                  style={pinPosition(hood.at)}
                  className={`absolute -translate-1/2 rounded-full ${active ? "z-20" : "z-10 hover:z-20"}`}
                >
                  <Score
                    value={here[0].score}
                    className={`size-8.5 text-[13px] ring-2 transition-transform duration-150 ${active ? "scale-125 ring-ink" : "ring-paper"} ${area && !active ? "opacity-55" : ""}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 rounded bg-paper/75 px-1 text-[11px] leading-4 font-semibold whitespace-nowrap max-sm:text-[10px] ${
                      "labelAbove" in hood ? "bottom-full mb-0.5" : "top-full mt-0.5"
                    } ${"wideOnly" in hood && !active ? "max-sm:hidden" : ""}`}
                  >
                    {hood.name}
                  </span>
                </button>
              );
            })}
          </CityMap>
          <p className="mt-3 text-sm text-muted">
            Each pin is a neighbourhood and its best score, not an exact address. Tap one to see what&apos;s there.
          </p>
        </div>
      </div>
    </>
  );
}

function Row({ place, rank, category, onHover }: {
  place: Place;
  rank: number;
  category: CategoryId | null;
  onHover: (hood: NeighbourhoodId | null) => void;
}) {
  const [open, setOpen] = useState(false);
  // With a filter on, lead with the dishes that match it.
  const dishes = category ? place.dishes.toSorted((a, b) => Number(isIn(b, category)) - Number(isIn(a, category))) : place.dishes;
  const { details } = place;
  const facts = details && joinFacts([
    details.costForTwo !== null && rupeesForTwo(details.costForTwo),
    details.hours,
    details.pureVeg && "Pure veg",
  ]);

  return (
    <li
      onMouseEnter={() => onHover(place.neighbourhood)}
      onMouseLeave={() => onHover(null)}
      className="relative border-t border-line transition-colors duration-150 hover:bg-wash"
    >
      <div className="flex items-center gap-3 py-4 sm:gap-4">
        <span className="w-7 shrink-0 text-right text-[15px] text-muted tabular-nums max-sm:hidden">{rank}</span>
        <Score value={place.score} />
        <div className="min-w-0 flex-1">
          <h3 className="text-[22px] leading-tight font-extrabold tracking-tight">
            {/* Stretched over the row, so all of it can be clicked. */}
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="text-left after:absolute after:inset-0">
              {place.name}
            </button>
            {place.isNew && <span className="ml-2 inline-block rounded bg-new px-1.5 align-[4px] text-[11px] leading-4.5 tracking-normal text-paper">NEW</span>}
          </h3>
          <p className="text-pretty text-muted">
            <em>{place.area || "Jaipur"}</em>
            {dishes.length > 0 && ` · ${dishes.slice(0, 3).join(", ")}`}
          </p>
          <p className="mt-0.5 text-[15px] font-semibold text-accent">Picked by {place.pickedBy}</p>
        </div>
        <SaveButton spot={place} className="relative z-10" />
      </div>

      {open && (
        <div className="relative z-10 flex flex-col gap-3 pb-6 sm:ml-27 max-sm:ml-15">
          {dishes.length > 3 && <p><strong>Also recommended:</strong> {dishes.slice(3).join(", ")}</p>}
          {facts && (
            <p>
              {facts}
              {details?.detailsUrl && (
                <> (<a href={details.detailsUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">source</a>)</>
              )}
            </p>
          )}
          <p><strong>Everyone who picked it: </strong><Voices voices={place.fans} /></p>
          {place.critics.length > 0 && <p><strong>Less keen: </strong><Voices voices={place.critics} /></p>}
          <a href={mapsUrl({ ...place, googlePlaceId: details?.googlePlaceId })} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 self-start font-semibold text-accent underline underline-offset-4">
            Open in Google Maps <Icon name="open_in_new" className="size-4" />
          </a>
        </div>
      )}
    </li>
  );
}

const Voices = ({ voices }: { voices: Voice[] }) =>
  voices.map(({ name, url, year }, i) => (
    <span key={i}>
      {i > 0 && ", "}
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" className="underline decoration-emerald-line underline-offset-4 hover:decoration-2">{name}</a>
      ) : name}
      {year && ` (${year})`}
    </span>
  ));
