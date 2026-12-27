import { Score } from "@/components/score";
import type { getDebated } from "@/lib/food";

export function DebatedList({ entries }: { entries: ReturnType<typeof getDebated> }) {
  return (
    <ul>
      {entries.map(({ place, praise, criticism, criticismUrl }) => (
        <li key={place.id} className="flex gap-4 border-t border-line py-5">
          <Score value={place.score} />
          <div className="grid flex-1 gap-x-8 gap-y-2 md:grid-cols-3">
            <div>
              <h3 className="text-[22px] leading-tight font-extrabold">{place.name}</h3>
              <p className="text-muted"><em>{place.area}</em></p>
            </div>
            <p className="text-pretty">
              <strong className="text-accent">Guides, up to {place.fans.find((fan) => fan.isGuide)?.year}:</strong> {praise}
            </p>
            <p className="text-pretty">
              <a href={criticismUrl} target="_blank" rel="noreferrer" className="font-bold text-new underline underline-offset-4">A local, 2024</a>
              <strong className="text-new">:</strong> {criticism}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
