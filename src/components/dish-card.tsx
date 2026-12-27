import Image from "next/image";
import { ScoreBadge } from "@/components/score-badge";
import { mapsUrl, type RankedDish } from "@/lib/food";
import type { BestTime, Diet, DishCategory, SpiceLevel } from "@/types/food";

const DIET: Record<Diet, { label: string; color: string }> = {
  veg: { label: "Veg", color: "text-green-700" },
  egg: { label: "Egg", color: "text-amber-600" },
  "non-veg": { label: "Non-veg", color: "text-red-700" },
};
const SPICE: Record<SpiceLevel, string> = { 0: "Not spicy", 1: "Mild", 2: "Medium spicy", 3: "Very spicy" };
const TIME: Record<BestTime, string> = {
  morning: "Best in the morning",
  afternoon: "Best at lunch",
  evening: "Best in the evening",
  any: "Good any time",
};
const TILE: Record<DishCategory, string> = {
  snack: "bg-marigold",
  main: "bg-chilli",
  sweet: "bg-rose",
  drink: "bg-teal-700",
};

export function DishCard({ dish }: { dish: RankedDish }) {
  const diet = DIET[dish.diet];
  return (
    <article className="flex flex-col">
      {/* Shaped like a jharokha, the arched windows of the old city. */}
      <div className={`arch relative aspect-4/5 overflow-hidden ${TILE[dish.category]}`}>
        {dish.photo ? (
          <Image
            src={dish.photo.src}
            alt={dish.photo.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="arch absolute inset-x-6 top-8 bottom-0 grid place-items-center bg-white/85">
            <span className="text-sm text-maroon/70">Photo to come</span>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl leading-tight">{dish.name}</h3>
        <ScoreBadge score={dish.score} />
      </div>
      <p className="mt-1">{dish.reason}</p>
      <p className="mt-3 text-sm">
        <span className={`font-semibold ${diet.color}`}>{diet.label}</span>, {SPICE[dish.spice].toLowerCase()}
        {dish.price !== null && <>, ₹{dish.price}</>}
        <br />
        {TIME[dish.bestTime]}
      </p>
      <a
        href={mapsUrl(dish.restaurant)}
        target="_blank"
        rel="noreferrer"
        className="mt-3 text-sm font-semibold underline decoration-rose decoration-2 underline-offset-4 hover:decoration-maroon"
      >
        {dish.restaurant.name}, {dish.restaurant.area}
      </a>
      {dish.photo && <p className="mt-2 text-xs text-maroon/70">Photo: {dish.photo.credit}</p>}
    </article>
  );
}
