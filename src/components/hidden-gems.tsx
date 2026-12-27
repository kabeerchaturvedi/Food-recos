import { Illustration } from "@/components/illustration";
import { SaveButton } from "@/components/save-button";
import type { Featured } from "@/lib/food";
import { placeMeta } from "@/lib/format";

export function HiddenGems({ featured, others }: { featured: Featured & { eyebrow: string }; others: Featured[] }) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      <article className="grid grid-cols-1 overflow-hidden rounded-lg border border-outline-variant bg-surface-lowest sm:grid-cols-2 lg:col-span-7">
        <div className="h-64 overflow-hidden sm:h-full sm:min-h-80">
          <Illustration scene={featured.scene} />
        </div>
        <div className="flex flex-col justify-between gap-4 p-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-secondary tabular-nums">{featured.eyebrow}</span>
            <h3 className="text-title-lg">{featured.place.name}</h3>
            <p className="text-body-md text-pretty text-on-surface-variant">{featured.note}</p>
          </div>
          <div className="flex items-center justify-between border-t border-outline-variant pt-2">
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{featured.place.hours}</span>
            <SaveButton spot={featured.place} look="text" />
          </div>
        </div>
      </article>

      <div className="flex flex-col gap-6 lg:col-span-5">
        {others.map((gem) => (
          <article key={gem.place.id} className="card-lift flex flex-1 flex-col justify-between gap-2 rounded-lg border border-outline-variant bg-surface-low p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-title-lg">{gem.place.name}</h3>
                <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{placeMeta(gem.place)}</p>
              </div>
              <SaveButton spot={gem.place} />
            </div>
            <p className="text-body-md text-pretty text-on-surface-variant">{gem.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
