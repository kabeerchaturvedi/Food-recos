import Link from "next/link";
import { TrailDrawer } from "@/components/trail-drawer";
import { getGuideCount, getRedditUserCount } from "@/lib/food";
import { GUIDE_HREF } from "@/lib/routes";

export function SiteHeader() {
  return (
    <header className="bg-emerald text-white">
      <div className="shell relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 py-5 sm:gap-x-8">
        <Link href="/" className="mr-auto font-display text-[19px] sm:text-[22px] font-extrabold tracking-tight">Kachori Club</Link>
        <nav aria-label="Primary" className="flex gap-x-8 font-semibold max-sm:order-last max-sm:w-full">
          <Link href="/#list" className="py-2 hover:underline hover:underline-offset-4">The list</Link>
          <Link href="/#dishes" className="py-2 hover:underline hover:underline-offset-4">Dishes</Link>
          <Link href={GUIDE_HREF} className="py-2 hover:underline hover:underline-offset-4">Old City walk</Link>
        </nav>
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
          <span className="font-display text-[22px] font-extrabold text-white">Kachori Club</span>
          <p>
            Drawn from {getGuideCount()} published food guides and the picks of {getRedditUserCount()} Reddit users. Nobody pays to be listed. Hours and prices can change, so check before you go.
          </p>
        </div>
        <p className="max-w-md md:justify-self-end">
          Kachori photo by{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Jodhpuri_Kanda(Pyaaz)_Kachori.jpg" target="_blank" rel="noreferrer" className="underline underline-offset-4">
            PabIoChocobar
          </a>
          , public domain (CC0), cut out from its background.
        </p>
      </div>
    </footer>
  );
}
