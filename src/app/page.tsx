import Image from "next/image";
import Link from "next/link";
import { DebatedList } from "@/components/debated-list";
import { DishBoard } from "@/components/dish-board";
import { Ranking } from "@/components/ranking";
import { getDebated, getGuideCount, getMustTries, getRankedPlaces } from "@/lib/food";
import { GUIDE_HREF } from "@/lib/routes";
import kachori from "../../public/kachori.webp";

export default function Home() {
  const places = getRankedPlaces();
  return (
    <>
      <section className="flow-root overflow-clip bg-emerald text-white">
        <div className="shell relative pt-10 pb-16 max-md:pb-0 lg:pt-20 lg:pb-28">
          <div className="relative z-10 flex max-w-155 flex-col gap-6">
            <h1 className="headline text-[38px] sm:text-[56px] lg:text-[72px]">{getGuideCount()} food guides, one Jaipur list</h1>
            <p className="max-w-120 text-lg text-pretty text-emerald-soft lg:text-xl">
              {places.length} places, ranked by how many guides recommend them and how much they liked them, so one glowing review can&apos;t buy the top spot.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#list" className="rounded-full bg-marigold px-6 py-3.5 font-bold text-ink hover:bg-white">See the ranking</Link>
              <Link href={GUIDE_HREF} className="rounded-full border-[1.5px] border-emerald-line px-6 py-3 font-semibold hover:border-white">
                Walk the Old City
              </Link>
            </div>
          </div>
          <Image
            src={kachori}
            alt="A pyaaz kachori, broken open to show the onion filling"
            preload
            sizes="(min-width: 768px) 620px, 440px"
            className="roll-on-scroll max-md:mx-auto max-md:-mb-32 max-md:mt-10 max-md:w-110 max-md:max-w-none max-md:-translate-x-6 md:absolute md:top-6 md:-right-32 md:w-120 lg:top-0 lg:w-150"
          />
        </div>
      </section>

      <section id="list" aria-labelledby="list-title" className="shell scroll-mt-4 py-12 lg:py-16">
        <h2 id="list-title" className="headline text-[32px] lg:text-[44px]">The list</h2>
        <p className="mt-2 mb-6 text-lg text-muted">Scores run from 0 to 10 and climb as more guides agree. Tap a place to see who recommends it.</p>
        <Ranking places={places} />
      </section>

      <section id="dishes" aria-labelledby="dishes-title" className="bg-marigold">
        <div className="shell py-14 lg:py-20">
          <h2 id="dishes-title" className="headline mb-10 max-w-200 text-[38px] lg:text-[64px]">Eight dishes to eat before you leave</h2>
          <DishBoard dishes={getMustTries()} />
        </div>
      </section>

      <section aria-labelledby="debated" className="shell py-14 lg:py-20">
        <div className="mb-8 flex max-w-160 flex-col gap-3">
          <h2 id="debated" className="headline text-[32px] lg:text-[44px]">Loved by guides, debated locally</h2>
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
