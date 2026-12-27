"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/icon";
import { walkingRouteUrl } from "@/lib/maps";
import { toggleSpot, useSavedTrail } from "@/lib/saved-trail";

const CTA =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-paper hover:underline";

export function TrailDrawer({ guideHref }: { guideHref: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const spots = useSavedTrail();
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-emerald-line bg-emerald px-4 font-semibold whitespace-nowrap hover:border-white"
      >
        <Icon name="bookmark" className="size-4.5" />
        <span className="tabular-nums"><span className="max-sm:sr-only">Saved </span>({spots.length})</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="trail-title"
        // The dialog's own padding is zero, so a click that lands on it is on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-paper text-ink backdrop:bg-black/60"
      >
        <div className="flex min-h-full flex-col justify-between gap-6 p-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <h2 id="trail-title" className="headline text-[28px]">Your Jaipur trail</h2>
                <p className="text-muted">Saved on this device</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close trail"
                className="grid size-11 place-items-center rounded-full bg-wash hover:bg-line"
              >
                <Icon name="close" />
              </button>
            </div>

            {spots.length === 0 ? (
              <p className="text-muted">
                Nothing saved yet. Tap the bookmark on any place to add it to your trail.
              </p>
            ) : (
              <ul className="flex flex-col">
                {spots.map((spot) => (
                  <li key={spot.id} className="flex items-center justify-between gap-4 border-b border-line py-4">
                    <div>
                      <p className="text-lg font-bold">{spot.name}</p>
                      <p className="text-muted">{spot.area}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSpot(spot)}
                      aria-label={`Remove ${spot.name}`}
                      className="min-h-11 px-2 font-semibold text-new hover:underline"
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
              Browse the Old City walk
            </Link>
          ) : (
            <a href={walkingRouteUrl(spots)} target="_blank" rel="noreferrer" className={CTA}>
              <Icon name="directions_walk" className="size-4" />
              Open walking route
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
