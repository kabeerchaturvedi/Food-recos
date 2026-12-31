import type { Metadata } from "next";
import type { Place } from "@/lib/food";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

/** The file is src/app/opengraph-image.jpg. Named here because a page that sets its own `openGraph` doesn't inherit it. */
const PREVIEW_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Where to eat in Jaipur, by Food Reccos, beside a collage of Jaipur's palaces and gates",
};

/** The title, description, canonical address and link preview of one page. `path` starts and ends with a slash. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: path, title, description, images: [PREVIEW_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [PREVIEW_IMAGE] },
  };
}

type JsonLd = { "@type": string; [property: string]: unknown };

export const websiteJsonLd = (): JsonLd => ({ "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/"), inLanguage: "en" });

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (crumbs: Crumb[]): JsonLd => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path) })),
});

/**
 * Places in the order the page shows them. Our scores are left out on purpose: Google doesn't
 * allow rating markup that is put together from other websites' reviews.
 */
export const placeListJsonLd = (name: string, places: Pick<Place, "name">[]): JsonLd => ({
  "@type": "ItemList",
  name,
  numberOfItems: places.length,
  itemListElement: places.map((place, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "FoodEstablishment",
      name: place.name,
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
    },
  })),
});
