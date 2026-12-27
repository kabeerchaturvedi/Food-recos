"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteNav({ guideHref, className = "" }: { guideHref: string; className?: string }) {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Discovery", current: pathname === "/" },
    { href: guideHref, label: "Neighborhoods", current: pathname.startsWith("/neighborhoods") },
    { href: "/#cravings", label: "Cravings", current: false },
    { href: "/#hidden-gems", label: "Hidden Gems", current: false },
  ];
  return (
    <nav aria-label="Primary" className={className}>
      {links.map(({ href, label, current }) => (
        <Link
          key={href}
          href={href}
          aria-current={current ? "page" : undefined}
          className={`border-b-2 pb-1 text-label-lg max-md:text-label-sm whitespace-nowrap transition-colors duration-140 ${
            current ? "border-primary text-primary" : "border-transparent text-on-surface-variant hover:text-primary"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
