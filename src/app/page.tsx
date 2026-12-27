import { DishCard } from "@/components/dish-card";
import { ScoreBadge } from "@/components/score-badge";
import { getMustTries, getRestaurants } from "@/lib/food";

export default function Home() {
  return (
    <>
      <header className="bg-rose">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <h1 className="font-display max-w-3xl text-5xl leading-[1.05] text-balance sm:text-7xl">
            What to eat in Jaipur
          </h1>
          <p className="mt-5 max-w-xl text-lg">
            Dishes worth crossing the city for, and where to order them, based on what people say online.
          </p>
        </div>
      </header>

      <p className="bg-maroon px-5 py-3 text-center text-sm text-white">
        Preview with sample places and prices. Real recommendations are on the way.
      </p>

      <main className="mx-auto w-full max-w-6xl px-5">
        <section aria-labelledby="must-tries" className="py-14">
          <h2 id="must-tries" className="font-display text-4xl">Must-tries</h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {getMustTries().map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

        <section aria-labelledby="restaurants" className="py-14">
          <h2 id="restaurants" className="font-display text-4xl">Restaurants</h2>
          <ul className="mt-6 divide-y divide-maroon/20 border-y border-maroon/20">
            {getRestaurants().map((place) => (
              <li key={place.id} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <h3 className="text-lg font-semibold">{place.name}</h3>
                  <p className="text-sm">
                    {place.area}
                    {place.costForTwo !== null && <>, about ₹{place.costForTwo} for two</>}
                  </p>
                </div>
                <ScoreBadge score={place.score} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="scores" className="max-w-2xl py-14">
          <h2 id="scores" className="font-display text-4xl">How scores work</h2>
          <p className="mt-4">
            People disagree about food, so each score combines every opinion we find into one number out of 10.
            A dish needs plenty of good reviews to rank high. One rave isn&apos;t enough.
          </p>
        </section>
      </main>
    </>
  );
}
