import type { getMustTries } from "@/lib/food";
import { MUST_TRY_GROUPS } from "@/types/food";

/** Must-try dishes in groups, the most widely recommended first. */
export function DishBoard({ dishes }: { dishes: ReturnType<typeof getMustTries> }) {
  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      {MUST_TRY_GROUPS.map(({ id, title }) => (
        <section key={id} aria-labelledby={`must-tries-${id}`}>
          <h3 id={`must-tries-${id}`} className="mb-4 text-xl font-extrabold lg:text-2xl">{title}</h3>
          <ol>
            {dishes.filter((pick) => pick.group === id).map(({ restaurantId, dish, reason, place, pickedBy, ownPick }) => (
              <li key={`${restaurantId}-${dish}`} className="grid items-center gap-x-10 gap-y-2 border-t-2 border-current py-5 md:grid-cols-2 lg:py-6">
                <h4 className="headline text-[34px] lg:text-[56px]">{dish}</h4>
                <div>
                  <p className="text-lg"><strong>{place.name}</strong>, <em>{place.area}</em></p>
                  <p className="text-pretty">{reason}</p>
                  {ownPick && <p className="mt-1 text-pretty"><strong>We also love</strong> {ownPick}.</p>}
                  <p className="mt-1 text-[15px]">Picked by {pickedBy || "us"}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
