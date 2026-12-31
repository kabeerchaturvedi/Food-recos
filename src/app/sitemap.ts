import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { GUIDE_HREF, HOME_HREF, PLACES_HREF } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** When any of these files last changed in git. Left out when git can't say, because a wrong date is worse than none. */
function lastChanged(...files: string[]): string | undefined {
  try {
    const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();
    // A shallow clone dates every file to its newest commit.
    if (git("rev-parse", "--is-shallow-repository") === "true") return undefined;
    return git("log", "-1", "--format=%cI", "--", ...files) || undefined;
  } catch {
    return undefined;
  }
}

/** Every page that should be in search results. Add new pages here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl(HOME_HREF), lastModified: lastChanged("src/app/page.tsx", "src/data") },
    { url: absoluteUrl(PLACES_HREF), lastModified: lastChanged("src/app/places/page.tsx", "src/data") },
    { url: absoluteUrl(GUIDE_HREF), lastModified: lastChanged("src/app/neighborhoods/old-city-johari-bazaar/page.tsx", "src/data/jaipur.ts") },
  ];
}
