// Run: node tools/check-story.mjs
import assert from "node:assert/strict";
import { interpolate, shockwave } from "../src/lib/story.ts";

const stops = [[0, 0], [100, 3], [200, 2], [300, 3], [300, 3]];
assert.equal(interpolate(-5, stops), 0);
assert.equal(interpolate(50, stops), 1.5);
assert.equal(interpolate(100, stops), 3);
assert.equal(interpolate(150, stops), 2.5);
assert.equal(interpolate(999, stops), 3);
assert.equal(shockwave(0, 0), 1);
assert.equal(shockwave(0, Infinity), 0);
assert.equal(shockwave(0, -0.1), 0);
assert.ok(shockwave(3.5, 0.5) > shockwave(0, 0.5), "the wave travels outwards");
console.log("story scroll mapping ok");
