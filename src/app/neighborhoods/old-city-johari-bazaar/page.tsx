import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { OldCityWalk } from "@/components/old-city-walk";
import { Icon } from "@/components/icon";
import { getOldCityStops } from "@/lib/food";
import { walkingRouteUrl } from "@/lib/maps";
import { GUIDE_HREF, HOME_HREF } from "@/lib/routes";
import { pageMetadata, placeListJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jaipur Old City food walk: 5 stops, self-guided",
  description: "A self-guided food walk through Jaipur's Old City: jalebi in Chaura Rasta, ghewar in Johari Bazaar and dinner at the City Palace, with a map and what to order.",
  path: GUIDE_HREF,
});

export default function OldCityGuide() {
  const stops = getOldCityStops();
  return (
    <>
      <section className="bg-emerald text-white">
        <div className="shell flex flex-col items-start gap-6 pt-6 pb-14 lg:pb-20">
          <Breadcrumbs crumbs={[{ name: "Home", path: HOME_HREF }, { name: "Old City food walk", path: GUIDE_HREF }]} />
          <h1 className="headline text-[44px] lg:text-[88px]">Jaipur Old City food walk: five stops inside the pink walls</h1>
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
      <JsonLd items={[placeListJsonLd("Jaipur Old City food walk", stops.map((stop) => stop.place))]} />
    </>
  );
}
