import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { Illustration } from "@/components/illustration";
import { TrailExplorer } from "@/components/trail-explorer";
import { getOldCityStops } from "@/lib/food";
import { walkingRouteUrl } from "@/lib/maps";

export const metadata: Metadata = {
  title: "Old City & Johari Bazaar guide",
  description: "A five-stop food trail through Jaipur's Old City, from morning jalebi to dinner in a palace courtyard.",
};

const TAG = "inline-flex items-center gap-1 rounded-full border border-outline-variant bg-surface-low px-4 py-1.5 font-mono text-mono-sm tabular-nums";

export default function OldCityGuide() {
  const stops = getOldCityStops();
  return (
    <>
      <section className="shell py-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 font-mono text-mono-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary">JAIPUR</Link>
          <span aria-hidden="true">/</span>
          <span>NEIGHBORHOODS</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-primary">OLD CITY &amp; JOHARI BAZAAR</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex animate-enter flex-col gap-4 lg:col-span-6">
            <h1 className="font-display text-display-md-mobile text-balance lg:text-display-md">Old City &amp; Johari Bazaar</h1>
            <p className="max-w-prose text-body-lg text-pretty text-on-surface-variant">
              Behind Jaipur&apos;s pink sandstone facades sit heritage mithai counters, narrow chaat lanes, and haveli courtyards, all
              inside the old walled city.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a href={walkingRouteUrl(stops.map((stop) => stop.place))} target="_blank" rel="noreferrer" className={`${TAG} hover:border-primary`}>
                <Icon name="directions_walk" className="size-3.5 text-accent" />
                {stops.length} STOPS · OPEN ROUTE IN MAPS
              </a>
              <span className={TAG}>BREAKFAST TO DINNER</span>
            </div>
          </div>
          <div className="h-72 animate-enter overflow-hidden rounded-lg border border-outline-variant [animation-delay:80ms] lg:col-span-6 lg:h-80">
            <Illustration scene="bazaar" />
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant bg-surface-low py-8 lg:py-16">
        <div className="shell">
          <TrailExplorer stops={stops} />
        </div>
      </section>
    </>
  );
}
