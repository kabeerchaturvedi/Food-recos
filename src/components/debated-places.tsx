import { SaveButton } from "@/components/save-button";
import type { getDebated } from "@/lib/food";
import { guides, placeMeta } from "@/lib/format";

const LABEL = "font-mono text-mono-sm uppercase";

export function DebatedPlaces({ entries }: { entries: ReturnType<typeof getDebated> }) {
  return (
    <ul className="divide-y divide-outline-variant rounded-lg border border-outline-variant bg-surface-lowest">
      {entries.map(({ place, praise, criticism, criticismUrl, latestGuide }) => (
        <li key={place.id} className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:gap-6">
          <div className="flex items-start justify-between gap-4 md:col-span-4">
            <div>
              <h3 className="text-title-lg text-balance">{place.name}</h3>
              <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{placeMeta(place)}</p>
            </div>
            <SaveButton spot={place} />
          </div>
          <div className="md:col-span-4">
            <p className={`${LABEL} text-primary`}>
              {guides(place.guideCount)} · {place.guideCount > 1 && "latest "}
              {latestGuide}
            </p>
            <p className="text-body-md text-pretty text-on-surface-variant">{praise}</p>
          </div>
          <div className="md:col-span-4">
            <a href={criticismUrl} target="_blank" rel="noreferrer" className={`${LABEL} block w-fit text-secondary underline underline-offset-2`}>
              Local review · 2024
            </a>
            <p className="text-body-md text-pretty text-on-surface-variant">{criticism}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
