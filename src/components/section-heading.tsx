import type { ReactNode } from "react";

export function SectionHeading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-mono-sm text-secondary uppercase">{eyebrow}</span>
        <h2 id={id} className="font-display text-headline-md text-balance lg:text-headline-lg">{title}</h2>
      </div>
      {children}
    </div>
  );
}
