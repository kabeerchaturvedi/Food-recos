import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { TrailDrawer } from "@/components/trail-drawer";
import { getGuideCount, getRedditUserCount } from "@/lib/food";
import { GUIDE_HREF, HOME_HREF, PLACES_HREF } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="bg-emerald text-white">
      <div className="shell relative z-10 flex flex-wrap items-center gap-x-2 gap-y-2 py-5 sm:gap-x-8">
        <Link href="/" className="mr-auto font-display text-[16px] text-gulabi sm:text-[30px] font-extrabold tracking-tight">{SITE_NAME}</Link>
        <nav aria-label="Primary" className="flex gap-x-8 font-semibold max-sm:order-last max-sm:w-full">
          <Link href="/#list" className="py-2 hover:underline hover:underline-offset-4">The list</Link>
          <Link href="/#must-tries" className="py-2 hover:underline hover:underline-offset-4">Must-tries</Link>
          <Link href={GUIDE_HREF} className="py-2 hover:underline hover:underline-offset-4">Old City walk</Link>
        </nav>
        <ThemeToggle />
        <TrailDrawer guideHref={GUIDE_HREF} />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-emerald text-emerald-soft">
      <div className="shell flex flex-wrap justify-between gap-x-16 gap-y-8 py-12">
        <div className="flex max-w-md flex-col gap-2">
          <span className="font-display text-[22px] font-extrabold text-gulabi">{SITE_NAME}</span>
          <p>
            Drawn from {getGuideCount()} published food guides and the picks of {getRedditUserCount()} Reddit users. Nobody pays to be listed. Hours and prices can change, so check before you go.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col font-semibold">
            <li><Link href={HOME_HREF} className="inline-block py-2 hover:underline hover:underline-offset-4">Where to eat in Jaipur</Link></li>
            <li><Link href={PLACES_HREF} className="inline-block py-2 hover:underline hover:underline-offset-4">All places by neighbourhood</Link></li>
            <li><Link href={GUIDE_HREF} className="inline-block py-2 hover:underline hover:underline-offset-4">Old City food walk</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
