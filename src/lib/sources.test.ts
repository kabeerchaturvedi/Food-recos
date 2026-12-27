import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { Mention } from "@/types/food";
import { guideName, pickedBy, REDDIT_USER } from "./sources.ts";

test("every guide has a readable name", () => {
  const mentions: Mention[] = JSON.parse(readFileSync(new URL("../data/mentions.json", import.meta.url), "utf8"));
  for (const { source, voice } of mentions) if (source === "blog") assert.notEqual(guideName(voice), voice, voice);
});

test("names the best-known guides first and Reddit last", () => {
  assert.equal(pickedBy([REDDIT_USER, "Lazyatra", "Time Out"]), "Time Out, Lazyatra and others");
  assert.equal(pickedBy([REDDIT_USER, "Lazyatra"]), "Lazyatra and a Reddit user");
  assert.equal(pickedBy([REDDIT_USER, REDDIT_USER]), REDDIT_USER);
});
