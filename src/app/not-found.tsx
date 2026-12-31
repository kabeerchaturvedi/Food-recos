import type { Metadata } from "next";
import Link from "next/link";
import { GUIDE_HREF, HOME_HREF, PLACES_HREF } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found" };

const LINK = "font-semibold text-accent underline underline-offset-4";

export default function NotFound() {
  return (
    <section className="shell flex flex-col items-start gap-4 py-16 lg:py-24">
      <h1 className="headline text-[44px] lg:text-[72px]">That page isn&apos;t on the menu</h1>
      <p className="text-lg text-muted">The address may be old or mistyped. Try one of these instead.</p>
      <ul className="flex flex-col gap-3 text-lg">
        <li><Link href={HOME_HREF} className={LINK}>Where to eat in Jaipur, ranked</Link></li>
        <li><Link href={PLACES_HREF} className={LINK}>Every place, by neighbourhood</Link></li>
        <li><Link href={GUIDE_HREF} className={LINK}>The Old City food walk</Link></li>
      </ul>
    </section>
  );
}
