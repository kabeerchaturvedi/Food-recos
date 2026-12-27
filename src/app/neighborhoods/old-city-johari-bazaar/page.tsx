import type { Metadata } from "next";
import { OldCityWalk } from "@/components/old-city-walk";
import { Icon } from "@/components/icon";
import { getOldCityStops } from "@/lib/food";
import { walkingRouteUrl } from "@/lib/maps";

export const metadata: Metadata = {
  title: "Old City food walk",
  description: "A five-stop food walk through Jaipur's Old City, from morning jalebi to dinner in a palace courtyard.",
};

export default function OldCityGuide() {
  const stops = getOldCityStops();
  return (
    <>
      <section className="bg-emerald text-white">
        <div className="shell flex flex-col items-start gap-6 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <h1 className="headline text-[44px] lg:text-[96px]">Five stops inside the pink walls</h1>
          <p className="max-w-140 text-lg text-pretty text-emerald-soft lg:text-xl">
            Jalebi for breakfast in Chaura Rasta, ghewar in Johari Bazaar, and dinner in a City Palace courtyard.
          </p>
          <a
            href={walkingRouteUrl(stops.map((stop) => stop.place))}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3.5 font-bold text-coal hover:bg-white"
          >
            <Icon name="directions_walk" /> Open the route in Google Maps
          </a>
        </div>
      </section>
      <section aria-label="Stops" className="shell py-12 lg:py-16">
        <OldCityWalk stops={stops} />
      </section>
    </>
  );
}
