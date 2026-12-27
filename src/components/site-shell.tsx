import Link from "next/link";
import { Icon } from "@/components/icon";
import { JaipurClock } from "@/components/jaipur-clock";
import { SiteNav } from "@/components/site-nav";
import { TrailDrawer } from "@/components/trail-drawer";
import { GUIDE_HREF } from "@/lib/routes";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface">
      <div className="shell flex items-center justify-between gap-6 py-4">
        <Link href="/" className="flex items-center gap-2 rounded-full">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
            <Icon name="restaurant" />
          </span>
          <span className="font-display text-headline-md whitespace-nowrap max-sm:text-title-lg">Kachori Club</span>
        </Link>
        <SiteNav guideHref={GUIDE_HREF} className="flex items-center gap-8 max-md:hidden" />
        <div className="flex items-center gap-2">
          <JaipurClock />
          <TrailDrawer guideHref={GUIDE_HREF} />
        </div>
      </div>
      <SiteNav guideHref={GUIDE_HREF} className="shell flex justify-between gap-4 overflow-x-auto pb-2 md:hidden" />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-low">
      <div className="shell flex flex-col justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <div className="flex max-w-xl flex-col gap-1">
          <span className="font-display text-title-lg">Kachori Club · Jaipur</span>
          <span className="text-body-md text-on-surface-variant">
            Independent Pink City food guide. Hours and prices come from published listings and can change, so check before you go.
          </span>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant">OLD CITY · MI ROAD · C-SCHEME · CIVIL LINES</span>
      </div>
    </footer>
  );
}
