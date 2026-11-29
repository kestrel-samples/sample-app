import assert from "node:assert/strict";
import { test } from "node:test";
import { area, perimeter, scale } from "../src/lib/shapes.js";

test("area", () => assert.equal(area(2, 3), 6));
test("perimeter", () => assert.equal(perimeter(2, 3), 10));
test("scale", () => assert.deepEqual(scale({ width: 2, height: 3 }, 2), { width: 4, height: 6 }));
