import { describe, expect, test } from "bun:test";

import { GraphResolution } from "../enum";
import { alertContext, freshFiredAlertSignal } from "./alert";

const DAY = 86_400_000;
const dec5 = new Date(Date.UTC(2026, 11, 5));
const dec4 = new Date(Date.UTC(2026, 11, 4));
const now = new Date(Date.UTC(2026, 11, 6, 6));

describe("freshFiredAlertSignal", () => {
  test("alerts when the newest closed bucket fired", () => {
    const signal = freshFiredAlertSignal(
      [
        { timestamp: dec4, fired: true },
        { timestamp: dec5, fired: true, meta: { actual: 0 } },
      ],
      GraphResolution.ONE_DAY,
      now,
    );
    expect(signal?.timestamp).toEqual(dec5);
  });

  test("stays quiet once the newest bucket recovered", () => {
    expect(
      freshFiredAlertSignal(
        [
          { timestamp: dec4, fired: true },
          { timestamp: dec5, fired: false },
        ],
        GraphResolution.ONE_DAY,
        now,
      ),
    ).toBeNull();
  });

  test("never alerts for an old bucket from a backfill run", () => {
    expect(
      freshFiredAlertSignal(
        [{ timestamp: new Date(dec5.getTime() - 10 * DAY), fired: true }],
        GraphResolution.ONE_DAY,
        now,
      ),
    ).toBeNull();
  });

  test("no signals, no alert", () => {
    expect(
      freshFiredAlertSignal([], GraphResolution.ONE_DAY, now),
    ).toBeNull();
  });
});

describe("alertContext", () => {
  test("carries the signal meta and the scored point's meta", () => {
    expect(
      alertContext(
        "graph-1",
        { timestamp: dec5, fired: true, meta: { op: ">", actual: 1 } },
        [
          { timestamp: dec4, value: 0 },
          { timestamp: dec5, value: 1, meta: { types: "enums.x" } },
        ],
      ),
    ).toEqual({
      graphId: "graph-1",
      bucket: dec5.toISOString(),
      op: ">",
      actual: 1,
      source_types: "enums.x",
    });
  });
});
