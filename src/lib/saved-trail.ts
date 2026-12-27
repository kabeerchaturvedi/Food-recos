"use client";

import { useSyncExternalStore } from "react";

/** Saved places live in the visitor's browser only. */
export interface SavedSpot {
  id: string;
  name: string;
  area: string;
}

const KEY = "kachori-club:trail";
const NONE: SavedSpot[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; spots: SavedSpot[] } = { raw: null, spots: NONE };
/** Used when the browser blocks storage, so saving still works until the page closes. */
let fallback: string | null = null;

function readRaw(): string | null {
  try {
    return localStorage.getItem(KEY) ?? fallback;
  } catch {
    return fallback;
  }
}

function read(): SavedSpot[] {
  const raw = readRaw();
  if (raw !== cache.raw) {
    let spots = NONE;
    try {
      const parsed: unknown = JSON.parse(raw ?? "[]");
      if (Array.isArray(parsed)) spots = parsed;
    } catch {
      // Unreadable data counts as an empty trail.
    }
    cache = { raw, spots };
  }
  return cache.spots;
}

function write(spots: SavedSpot[]) {
  fallback = JSON.stringify(spots);
  try {
    localStorage.setItem(KEY, fallback);
  } catch {
    // Storage is blocked or full, so the fallback holds the trail.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function toggleSpot({ id, name, area }: SavedSpot) {
  const spots = read();
  write(spots.some((s) => s.id === id) ? spots.filter((s) => s.id !== id) : [...spots, { id, name, area }]);
}

export const useSavedTrail = () => useSyncExternalStore(subscribe, read, () => NONE);
