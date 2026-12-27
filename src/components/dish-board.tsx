import type { getMustTries } from "@/lib/food";
import { recommend } from "@/lib/format";

/** Dishes ranked by how many guides and Reddit users recommend them at that place. */
export function DishBoard({ dishes }: { dishes: ReturnType<typeof getMustTries> }) {
  const most = Math.max(...dishes.map((d) => d.fanCount));
  return (
    <ol>
      {dishes.map(({ dish, reason, place, fanCount }) => (
        <li key={dish} className="grid items-center gap-x-8 gap-y-2 border-t-2 border-ink py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
          <h3 className="font-display text-[32px] leading-tight font-bold tracking-tight lg:text-[44px]">{dish}</h3>
          <div>
            <p><strong>{place.name}</strong>, <em>{place.area}</em></p>
            <p className="text-pretty">{reason}</p>
          </div>
          <div>
            <div className="h-3.5 bg-marigold-deep">
              <div className="h-full bg-emerald" style={{ width: `${(fanCount / most) * 100}%` }} />
            </div>
            <p className="mt-1.5 text-[15px]">{recommend(fanCount)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
