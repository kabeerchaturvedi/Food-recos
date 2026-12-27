import { Icon } from "@/components/icon";
import { Illustration } from "@/components/illustration";
import { SaveButton } from "@/components/save-button";
import type { Featured } from "@/lib/food";
import { placeMeta } from "@/lib/format";
import { mapsUrl } from "@/lib/maps";

export function PlaceCard({ pick }: { pick: Featured }) {
  const { place } = pick;
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-lowest">
      <div className="relative h-52 overflow-hidden">
        <Illustration scene={pick.scene} className="transition-transform duration-420 ease-enter group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-full border border-outline-variant bg-surface-lowest px-2 py-1 text-label-sm">{place.area}</span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-title-lg">{place.name}</h3>
            <SaveButton spot={place} />
          </div>
          <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{placeMeta({ ...place, area: "" })}</p>
          <p className="pt-1 text-body-md text-pretty text-on-surface-variant">{pick.note}</p>
        </div>
        <a
          href={mapsUrl(place)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Find ${place.name} on Google Maps`}
          className="flex items-center justify-between border-t border-outline-variant pt-2 text-label-sm text-primary"
        >
          Order: {pick.order}
          <Icon name="arrow_forward" className="size-4 text-on-surface-variant transition-transform duration-140 group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
