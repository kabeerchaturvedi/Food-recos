import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { getPlacesByNeighbourhood, getRankedPlaces } from "@/lib/food";
import { mapsUrl } from "@/lib/maps";
import { HOME_HREF, PLACES_HREF } from "@/lib/routes";
import { pageMetadata, placeListJsonLd } from "@/lib/seo";

const count = getRankedPlaces().length;

export const metadata = pageMetadata({
  title: `${count} places to eat in Jaipur, by neighbourhood`,
  description: `Restaurants, cafés and street food in C-Scheme, Johari Bazaar, MI Road, Malviya Nagar and the rest of Jaipur, with what to order at each and who recommends it.`,
  path: PLACES_HREF,
});

/** Plain links and text, without any script, so search engines can read every place. */
export default function Places() {
  const groups = getPlacesByNeighbourhood();
  return (
    <>
      <section className="bg-emerald text-white">
        <div className="shell flex flex-col items-start gap-6 pt-6 pb-12 lg:pb-16">
          <Breadcrumbs crumbs={[{ name: "Home", path: HOME_HREF }, { name: "All places", path: PLACES_HREF }]} />
          <h1 className="headline text-[44px] lg:text-[80px]">Every place to eat in Jaipur</h1>
          <p className="max-w-140 text-lg text-pretty text-emerald-soft lg:text-xl">
            All {count} places that a food guide or a Reddit user recommends, by neighbourhood, with what to order at each. The best-scoring come first.
          </p>
        </div>
      </section>

      <div className="shell py-10 lg:py-14">
        <nav aria-label="Neighbourhoods">
          <ul className="flex flex-wrap gap-2">
            {groups.map(({ id, name }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-block rounded-full border-[1.5px] border-line px-4 py-2.5 text-[15px] font-semibold text-accent hover:border-accent">{name}</a>
              </li>
            ))}
          </ul>
        </nav>

        {groups.map(({ id, name, places }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4 pt-12">
            <h2 id={`${id}-title`} className="headline mb-4 text-[32px] lg:text-[44px]">{name}</h2>
            <ul className="grid gap-x-12 md:grid-cols-2">
              {places.map((place) => (
                <li key={place.id} className="border-t border-line py-4">
                  <h3 className="text-xl leading-tight font-extrabold tracking-tight">{place.name}</h3>
                  {place.dishes.length > 0 && <p className="text-pretty">{place.dishes.join(", ")}</p>}
                  <p className="text-[15px] text-muted">
                    Picked by {place.pickedBy} ·{" "}
                    <a href={mapsUrl(place)} target="_blank" rel="noreferrer" aria-label={`${place.name} on Google Maps`} className="inline-block py-1 font-semibold text-accent underline underline-offset-4">Map</a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <JsonLd items={[placeListJsonLd("Places to eat in Jaipur", groups.flatMap(({ places }) => places))]} />
    </>
  );
}
