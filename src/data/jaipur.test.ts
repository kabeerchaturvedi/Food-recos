import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { Mention } from "@/types/food";
import { debated, mustTries, newPlaces, oldCityStops, restaurants } from "./jaipur.ts";

const mentions: Mention[] = JSON.parse(readFileSync(new URL("./mentions.json", import.meta.url), "utf8"));
const named = (id: string) => {
  const place = restaurants.find((r) => r.id === id);
  return place && mentions.filter((m) => m.place === (place.mentionedAs ?? place.name));
};

test("every restaurant is named in at least one guide", () => {
  for (const { id } of restaurants) assert.ok(named(id)?.length, id);
});

test("every must-try is recommended by a guide of its restaurant, or is our own pick", () => {
  for (const { restaurantId, dish, ownPick } of mustTries) {
    if (ownPick) continue;
    assert.ok(named(restaurantId)?.some((m) => m.dish === dish && m.sentiment > 0), `${restaurantId}: ${dish}`);
  }
});

test("every pick points to a known restaurant", () => {
  const ids = [...[...debated, ...mustTries, ...oldCityStops].map((pick) => pick.restaurantId), ...newPlaces];
  for (const id of ids) assert.ok(named(id), id);
});

test("hours and costs always have a source", () => {
  for (const { id, hours, costForTwo, detailsUrl } of restaurants) {
    if (hours !== null || costForTwo !== null) assert.ok(detailsUrl, id);
  }
});
