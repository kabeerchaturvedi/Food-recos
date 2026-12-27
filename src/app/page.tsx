import Link from "next/link";
import { CravingHero } from "@/components/craving-hero";
import { DebatedPlaces } from "@/components/debated-places";
import { DishCard } from "@/components/dish-card";
import { HiddenGems } from "@/components/hidden-gems";
import { Icon } from "@/components/icon";
import { Marquee } from "@/components/marquee";
import { PlaceCard } from "@/components/place-card";
import { SectionHeading } from "@/components/section-heading";
import { TrailCard } from "@/components/trail-card";
import { getCravings, getDebated, getGems, getGuideCount, getMustTries, getOpenings, getTrails } from "@/lib/food";
import { GUIDE_HREF } from "@/lib/routes";

const ASIDE = "max-w-md text-body-md text-pretty text-on-surface-variant";

export default function Home() {
  return (
    <>
      <section id="cravings" className="shell py-8 lg:py-16">
        <CravingHero cravings={getCravings()}>
          <span className="inline-flex items-center gap-1 self-start rounded-full bg-surface-variant px-4 py-1 text-label-sm text-on-surface-variant">
            <Icon name="verified" className="size-3.5 text-accent" />
            Zero paid listings · Drawn from {getGuideCount()} food guides
          </span>
          <h1 className="font-display text-display-lg-mobile text-balance lg:text-display-lg">Eat Jaipur Like You Live Here.</h1>
          <p className="max-w-prose text-body-lg text-pretty text-on-surface-variant">
            Skip the discount coupons. Pick what you are craving right now to jump straight to the Pink City&apos;s sharpest kadhais,
            kulhad stalls, and courtyard kitchens.
          </p>
        </CravingHero>
      </section>

      <Marquee />

      <section aria-labelledby="must-tries" className="shell reveal py-8 lg:py-16">
        <SectionHeading id="must-tries" eyebrow="Most agreed on" title="Jaipur Must-Tries">
          <p className={ASIDE}>
            Each score out of 10 combines every guide that names the dish there. One rave isn&apos;t enough to rank high.
          </p>
        </SectionHeading>
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {getMustTries().map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      <div className="border-y border-outline-variant bg-surface-low">
        <section id="trending" aria-labelledby="trending-title" className="shell reveal py-8 lg:py-16">
          <SectionHeading id="trending-title" eyebrow="New & notable" title="Trending Openings in Jaipur">
            <p className={ASIDE}>Rajasthani dining rooms, all-day coffee, and Kashmiri classics that food writers picked out in 2026.</p>
          </SectionHeading>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {getOpenings().map((pick) => (
              <PlaceCard key={pick.place.id} pick={pick} />
            ))}
          </div>
        </section>
      </div>

      <section aria-labelledby="trails" className="shell reveal py-8 lg:py-16">
        <SectionHeading id="trails" eyebrow="On foot" title="Neighborhood Food Trails">
          <Link href={GUIDE_HREF} className="inline-flex items-center gap-1 text-label-lg text-primary hover:underline">
            Open Full Old City Guide <Icon name="arrow_forward" className="size-4" />
          </Link>
        </SectionHeading>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {getTrails().map((trail) => (
            <TrailCard key={trail.slug} trail={trail} />
          ))}
        </div>
      </section>

      <div className="border-t border-outline-variant">
        <section id="hidden-gems" aria-labelledby="gems-title" className="shell reveal py-8 lg:py-16">
          <SectionHeading id="gems-title" eyebrow="Local stalwarts" title="Hidden Gems & Morning Rituals" />
          <HiddenGems {...getGems()} />
        </section>
      </div>

      <div className="border-t border-outline-variant bg-surface-low">
        <section aria-labelledby="debated" className="shell reveal py-8 lg:py-16">
          <SectionHeading id="debated" eyebrow="Know before you go" title="Loved by Guides, Debated Locally">
            <p className={ASIDE}>
              Food guides recommend these seven, but a Jaipur regular left disappointed. It&apos;s one person&apos;s view from 2024, so
              things may have changed.
            </p>
          </SectionHeading>
          <DebatedPlaces entries={getDebated()} />
        </section>
      </div>
    </>
  );
}
