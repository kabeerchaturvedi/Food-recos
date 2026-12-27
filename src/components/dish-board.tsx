import type { getMustTries } from "@/lib/food";

/** Must-try dishes, the most widely recommended first. */
export function DishBoard({ dishes }: { dishes: ReturnType<typeof getMustTries> }) {
  return (
    <ol>
      {dishes.map(({ dish, reason, place, pickedBy }) => (
        <li key={dish} className="grid items-center gap-x-10 gap-y-2 border-t-2 border-current py-5 md:grid-cols-2 lg:py-6">
          <h3 className="headline text-[40px] lg:text-[64px]">{dish}</h3>
          <div>
            <p className="text-lg"><strong>{place.name}</strong>, <em>{place.area}</em></p>
            <p className="text-pretty">{reason}</p>
            <p className="mt-1 text-[15px]">Picked by {pickedBy}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
