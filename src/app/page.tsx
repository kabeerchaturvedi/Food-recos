import Image from "next/image";
import Link from "next/link";
import { DebatedList } from "@/components/debated-list";
import { DishBoard } from "@/components/dish-board";
import { Ranking } from "@/components/ranking";
import { getDebated, getGuideCount, getMustTries, getRankedPlaces } from "@/lib/food";
import { GUIDE_HREF } from "@/lib/routes";
import jaipurPostcards from "@/images/jaipur-postcards.webp";

export default function Home() {
  const places = getRankedPlaces();
  return (
    <>
      <section className="bg-emerald text-white">
        <div className="shell grid gap-10 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-8 lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <h1 className="headline text-[52px] sm:text-[72px] md:text-[56px] lg:text-[72px] xl:text-[104px]">Where to eat in Jaipur</h1>
            <p className="max-w-120 text-lg text-pretty text-emerald-soft lg:text-xl">
              {places.length} places, ranked by what {getGuideCount()} food guides and a few Reddit regulars agree on.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#list" className="rounded-full bg-marigold px-6 py-3.5 font-extrabold text-coal hover:bg-white">See the list</Link>
              <Link href={GUIDE_HREF} className="rounded-full border-[1.5px] border-emerald-line px-6 py-3 font-bold hover:border-white">
                Walk the Old City
              </Link>
            </div>
          </div>
          {/* A phone shows the top half, down to the title, so the list stays close. */}
          <Image
            src={jaipurPostcards}
            alt="Twelve photos of Jaipur's palaces, gates and painted arches, titled Jaipur Postcards"
            preload
            className="w-full object-cover object-top max-md:aspect-square md:w-72 lg:w-92"
          />
        </div>
      </section>

      <section id="list" aria-labelledby="list-title" className="shell scroll-mt-4 py-12 lg:py-16">
        <h2 id="list-title" className="headline text-[42px] lg:text-[64px]">The list</h2>
        <p className="mt-2 mb-6 text-lg text-muted">Scores run from 0 to 10 and climb as more people agree. Tap a place to see everyone who picked it.</p>
        <Ranking places={places} />
      </section>

      <section id="must-tries" aria-labelledby="must-tries-title" className="bg-feature text-feature-ink">
        <div className="shell py-14 lg:py-20">
          <h2 id="must-tries-title" className="headline mb-10 max-w-240 text-[44px] lg:text-[80px]">Eight <span className="whitespace-nowrap">must-tries</span> before you leave</h2>
          <DishBoard dishes={getMustTries()} />
        </div>
      </section>

      <section aria-labelledby="debated" className="shell py-14 lg:py-20">
        <div className="mb-8 flex max-w-200 flex-col gap-3">
          <h2 id="debated" className="headline text-[42px] lg:text-[64px]">Loved by guides, debated locally</h2>
          <p className="text-lg text-pretty text-muted">
            Food guides recommend these seven, but a Jaipur regular left disappointed. It&apos;s one person&apos;s view from 2024, so
            things may have changed.
          </p>
        </div>
        <DebatedList entries={getDebated()} />
      </section>
    </>
  );
}
