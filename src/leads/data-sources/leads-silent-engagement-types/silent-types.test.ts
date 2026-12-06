import { describe, expect, test } from "bun:test";
import { EngagementTypes } from "next-vibe/identity/lead/enum";

import { detectSilentEngagementTypes } from "./silent-types";

const DAY = 86_400_000;
const start = Date.UTC(2026, 10, 26);
const grid = Array.from({ length: 11 }, (_, i) => start + i * DAY);

function series(values: number[]): Map<number, number> {
  const map = new Map<number, number>();
  values.forEach((value, i) => {
    const bucket = grid[i];
    if (bucket !== undefined && value > 0) {
      map.set(bucket, value);
    }
  });
  return map;
}

describe("detectSilentEngagementTypes", () => {
  test("flags a busy type that stops writing (the 2026-12-03 visit drop)", () => {
    const counts = new Map([
      [
        EngagementTypes.FORM_SUBMIT,
        series([3000, 3500, 3600, 3700, 3745, 4020, 505, 0, 0, 0, 0]),
      ],
      [
        EngagementTypes.CREDIT_WALL,
        series([40, 50, 60, 45, 55, 50, 48, 52, 47, 51, 49]),
      ],
    ]);
    const points = detectSilentEngagementTypes(grid, counts);
    // 7 warm-up buckets are not scored: 4 scored days remain.
    expect(points.map((p) => p.timestamp.getTime())).toEqual(grid.slice(7));
    expect(points.map((p) => p.value)).toEqual([1, 1, 1, 1]);
    expect(points[0]?.meta?.["types"]).toBe(EngagementTypes.FORM_SUBMIT);
  });

  test("ignores sparse types and quiet days of types that still write", () => {
    const counts = new Map([
      [EngagementTypes.EMAIL_OPEN, series([0, 2, 0, 1, 0, 3, 0, 0, 0, 0, 0])],
      [
        EngagementTypes.CREDIT_WALL,
        series([40, 50, 60, 45, 55, 50, 48, 3, 47, 51, 49]),
      ],
    ]);
    const points = detectSilentEngagementTypes(grid, counts);
    expect(points.every((p) => p.value === 0)).toBe(true);
    expect(points.every((p) => p.meta === undefined)).toBe(true);
  });

  test("lists every silent type, sorted", () => {
    const busyThenDead = series([20, 20, 20, 20, 20, 20, 20, 0, 0, 0, 0]);
    const counts = new Map([
      [EngagementTypes.LEAD_ATTRIBUTION, busyThenDead],
      [EngagementTypes.CREDIT_WALL, busyThenDead],
    ]);
    const [first] = detectSilentEngagementTypes(grid, counts);
    expect(first?.value).toBe(2);
    expect(first?.meta?.["types"]).toBe(
      [EngagementTypes.CREDIT_WALL, EngagementTypes.LEAD_ATTRIBUTION]
        .toSorted()
        .join(","),
    );
  });
});
