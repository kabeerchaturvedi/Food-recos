import assert from "node:assert/strict";
import { test } from "node:test";
import { MAP, NEIGHBOURHOODS, neighbourhoodOf, project } from "./city-map.ts";

test("every neighbourhood lands inside the map, clear of its edges", () => {
  for (const { id, at } of NEIGHBOURHOODS) {
    const { x, y } = project(at);
    assert.ok(x > 18 && x < MAP.width - 18 && y > 18 && y < MAP.height - 18, `${id} is at ${x}, ${y}`);
  }
});

test("areas from the guides match their neighbourhood", () => {
  assert.equal(neighbourhoodOf("C-Scheme and other branches"), "c-scheme");
  assert.equal(neighbourhoodOf("Gopalji Ka Rasta, Old City"), "johari-bazaar");
  assert.equal(neighbourhoodOf(""), null);
});
