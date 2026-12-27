"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icon";
import { Illustration } from "@/components/illustration";
import { pill } from "@/components/pill";
import { SaveButton } from "@/components/save-button";
import type { Featured } from "@/lib/food";
import { placeMeta } from "@/lib/format";
import { GUIDE_HREF } from "@/lib/routes";
import type { Craving } from "@/types/food";

/** The masthead (children) beside an arch that shows the dish you pick. */
export function CravingHero({ cravings, children }: { cravings: Featured<Craving>[]; children: ReactNode }) {
  const [active, setActive] = useState(cravings[0]);

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <div className="flex animate-enter flex-col gap-6 lg:col-span-7">
        {children}

        <div className="flex flex-col gap-2 pt-1">
          <span id="craving-label" className="font-mono text-mono-sm text-on-surface-variant uppercase">Pick a craving to preview</span>
          <div role="group" aria-labelledby="craving-label" className="flex flex-wrap items-center gap-2">
            {cravings.map((craving) => (
              <button
                key={craving.label}
                type="button"
                aria-pressed={craving.label === active.label}
                onClick={() => setActive(craving)}
                className={pill(craving.label === active.label)}
              >
                {craving.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href={GUIDE_HREF}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-label-lg text-on-primary transition duration-140 ease-standard hover:-translate-y-0.5 hover:bg-primary-container"
          >
            <Icon name="directions_walk" className="size-4" />
            Walk Old City Trail
          </Link>
          <a
            href="#trending"
            className="inline-flex items-center rounded-full border border-outline-variant bg-surface-lowest px-6 py-3 text-label-lg transition-colors duration-140 ease-standard hover:bg-surface-container"
          >
            See New Openings
          </a>
        </div>
      </div>

      <div className="@container animate-enter [animation-delay:80ms] lg:col-span-5" aria-live="polite">
        <div className="arch border border-outline-variant bg-surface-lowest p-4">
          <div key={active.label} className="@container flex animate-enter flex-col gap-4">
            <div className="relative arch h-80 overflow-hidden lg:h-96">
              <Illustration scene={active.scene} />
              <div className="absolute bottom-4 left-4 flex animate-float items-center gap-1 rounded-full border border-outline-variant bg-surface-lowest px-4 py-1.5">
                <Icon name="schedule" className="size-3.5 text-accent" />
                <span className="font-mono text-mono-sm">{active.badge}</span>
              </div>
            </div>
            <div className="flex flex-col gap-1 px-2 pb-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-title-lg">{active.place.name}</h2>
                  <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{placeMeta(active.place)}</p>
                </div>
                <SaveButton spot={active.place} look="round" />
              </div>
              <p className="text-body-md text-pretty text-on-surface-variant lg:min-h-18">{active.note}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
