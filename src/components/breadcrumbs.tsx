import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/** The way back up from a page. The last crumb is the page itself. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-x-2 text-[15px] text-emerald-soft">
        {crumbs.map(({ name, path }, i) => (
          <li key={path} className="flex gap-x-2">
            {i < crumbs.length - 1 ? (
              <>
                <Link href={path} className="underline underline-offset-4 hover:text-white">{name}</Link>
                <span aria-hidden="true">/</span>
              </>
            ) : (
              <span aria-current="page">{name}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd items={[breadcrumbJsonLd(crumbs)]} />
    </nav>
  );
}
