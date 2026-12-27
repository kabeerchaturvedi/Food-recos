import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { TrailDrawer } from "@/components/trail-drawer";
import { getGuideCount, getRedditUserCount } from "@/lib/food";
import { GUIDE_HREF } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="bg-emerald text-white">
      <div className="shell relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-2 py-5 sm:gap-x-8">
        <Link href="/" className="mr-auto font-display text-[20px] text-gulabi sm:text-[30px] font-extrabold tracking-tight">{SITE_NAME}</Link>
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
      <div className="shell grid gap-8 py-12 md:grid-cols-2">
        <div className="flex max-w-md flex-col gap-2">
          <span className="font-display text-[22px] font-extrabold text-gulabi">{SITE_NAME}</span>
          <p>
            Drawn from {getGuideCount()} published food guides and the picks of {getRedditUserCount()} Reddit users. Nobody pays to be listed. Hours and prices can change, so check before you go.
          </p>
        </div>
        <p className="max-w-md md:justify-self-end">
          Hawa Mahal photo by{" "}
          <a href="https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg" target="_blank" rel="noreferrer" className="underline underline-offset-4">
            Chainwit.
          </a>
          , cropped with the sky removed. The original and this version are both{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer" className="underline underline-offset-4">CC BY-SA 4.0</a>.
        </p>
      </div>
    </footer>
  );
}
