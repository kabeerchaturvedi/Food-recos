import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { Mention } from "@/types/food";
import { cravings, debated, dishes, featuredGem, gems, openings, restaurants, trails } from "./jaipur.ts";

const mentions: Mention[] = JSON.parse(readFileSync(new URL("./mentions.json", import.meta.url), "utf8"));
const named = (id: string) => {
  const place = restaurants.find((r) => r.id === id);
  return place && mentions.filter((m) => m.place === (place.mentionedAs ?? place.name));
};

test("every restaurant is named in at least one guide", () => {
  for (const { id } of restaurants) assert.ok(named(id)?.length, id);
});

test("every dish is named in at least one guide of its restaurant", () => {
  for (const dish of dishes) assert.ok(named(dish.restaurantId)?.some((m) => m.dish === dish.name), dish.id);
});

test("every pick points to a known restaurant", () => {
  const picks = [...cravings, ...openings, ...gems, ...debated, featuredGem, ...trails.flatMap((t) => t.stops)];
  for (const { restaurantId } of picks) assert.ok(named(restaurantId), restaurantId);
});

test("hours and costs always have a source", () => {
  for (const { id, hours, costForTwo, detailsUrl } of restaurants) {
    if (hours !== null || costForTwo !== null) assert.ok(detailsUrl, id);
  }
});
