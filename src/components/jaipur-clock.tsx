"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });

function subscribe(tick: () => void) {
  const timer = setInterval(tick, 10_000);
  return () => clearInterval(timer);
}

/** The time in Jaipur, to go with opening hours. Blank until the browser takes over. */
export function JaipurClock() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => null);
  return (
    <span className="inline-flex items-center rounded-full border border-outline-variant bg-surface-low px-4 py-1.5 font-mono text-mono-sm text-on-surface-variant tabular-nums max-lg:hidden">
      JAIPUR{time && ` · ${time}`}
    </span>
  );
}
