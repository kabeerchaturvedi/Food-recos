import Image from "next/image";
import { Illustration } from "@/components/illustration";
import { SaveButton } from "@/components/save-button";
import { ScoreBadge } from "@/components/score-badge";
import type { RankedDish } from "@/lib/food";
import { mapsUrl } from "@/lib/maps";
import type { BestTime, Diet, SpiceLevel } from "@/types/food";

const DIET: Record<Diet, string> = { veg: "Veg", egg: "Egg", "non-veg": "Non-veg" };
const SPICE: Record<SpiceLevel, string> = { 0: "Not spicy", 1: "Mild", 2: "Medium spicy", 3: "Very spicy" };
const TIME: Record<BestTime, string> = {
  morning: "Best in the morning",
  afternoon: "Best at lunch",
  evening: "Best in the evening",
  any: "Good any time",
};

export function DishCard({ dish }: { dish: RankedDish }) {
  return (
    <div className="@container">
      <article className="arch card-lift flex h-full flex-col border border-outline-variant bg-surface-lowest p-3">
        <div className="@container">
          <div className="arch relative aspect-square overflow-hidden">
            {dish.photo ? (
              <Image
                src={dish.photo.src}
                alt={dish.photo.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <Illustration scene={dish.scene} />
            )}
            <div className="absolute bottom-3 left-3">
              <ScoreBadge score={dish.score} />
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1 px-2 pt-4 pb-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-title-lg">{dish.name}</h3>
            <SaveButton spot={dish.restaurant} />
          </div>
          <p className="font-mono text-mono-sm text-on-surface-variant">
            {DIET[dish.diet]} · {SPICE[dish.spice]}
            {dish.price !== null && ` · ₹${dish.price}`}
            <br />
            {TIME[dish.bestTime]}
          </p>
          <p className="pt-1 text-body-md text-pretty text-on-surface-variant">{dish.reason}</p>
          <a
            href={mapsUrl(dish.restaurant)}
            target="_blank"
            rel="noreferrer"
            className="mt-auto pt-3 text-label-sm text-primary hover:underline"
          >
            {dish.restaurant.name}, {dish.restaurant.area}
          </a>
          {dish.photo && <p className="text-label-sm text-on-surface-variant">Photo: {dish.photo.credit}</p>}
        </div>
      </article>
    </div>
  );
}
