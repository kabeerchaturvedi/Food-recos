"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/icon";
import { walkingRouteUrl } from "@/lib/maps";
import { toggleSpot, useSavedTrail } from "@/lib/saved-trail";

const CTA =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-label-lg text-on-primary transition-colors duration-140 hover:bg-primary-container";

export function TrailDrawer({ guideHref }: { guideHref: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const spots = useSavedTrail();
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-outline-variant bg-surface-lowest px-4 py-2 text-label-lg whitespace-nowrap transition-colors duration-140 ease-standard hover:bg-surface-container"
      >
        <Icon name="bookmark" className="size-4 text-primary" />
        <span>
          Saved<span className="max-sm:sr-only"> Trail</span> (<span className="tabular-nums">{spots.length}</span>)
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="trail-title"
        // The dialog's own padding is zero, so a click that lands on it is on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md border-l border-outline-variant bg-surface text-on-surface backdrop:bg-inverse-surface/40 open:animate-enter"
      >
        <div className="flex min-h-full flex-col justify-between gap-6 p-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <div>
                <h2 id="trail-title" className="font-display text-headline-md">Your Jaipur Trail</h2>
                <p className="font-mono text-mono-sm text-on-surface-variant">SAVED ON THIS DEVICE</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close trail"
                className="grid size-10 place-items-center rounded-full border border-outline-variant bg-surface-lowest hover:border-primary"
              >
                <Icon name="close" />
              </button>
            </div>

            {spots.length === 0 ? (
              <p className="text-body-md text-on-surface-variant">
                Nothing saved yet. Tap the bookmark on any place to add it to your trail.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {spots.map((spot) => (
                  <li key={spot.id} className="flex items-center justify-between gap-4 rounded-md border border-outline-variant bg-surface-low p-4">
                    <div>
                      <p className="text-title-md">{spot.name}</p>
                      <p className="font-mono text-mono-sm text-on-surface-variant">{spot.area}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSpot(spot)}
                      aria-label={`Remove ${spot.name}`}
                      className="text-label-sm text-error hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {spots.length === 0 ? (
            <Link href={guideHref} onClick={close} className={CTA}>
              <Icon name="directions_walk" className="size-4" />
              Browse Old City Stops
            </Link>
          ) : (
            <a href={walkingRouteUrl(spots)} target="_blank" rel="noreferrer" className={CTA}>
              <Icon name="directions_walk" className="size-4" />
              Open Walking Route
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
