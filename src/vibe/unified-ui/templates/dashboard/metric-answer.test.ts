import { expect, test } from "bun:test";

import type { SenseMetricContext } from "../../../dataflow/views/contracts/schema";
import { formatSenseCountAnswer } from "./metric-answer";

const context: SenseMetricContext = {
  range: {
    from: "2026-12-01T00:00:00.000Z",
    to: "2026-12-04T00:00:00.000Z",
  },
  timezone: "UTC",
  granularity: "day",
  comparison: {
    kind: "period",
    range: {
      from: "2026-11-28T00:00:00.000Z",
      to: "2026-12-01T00:00:00.000Z",
    },
  },
  filters: [],
  sourceVersion: 1,
  coverage: {
    visits: { state: "ready", coveredFrom: "2026-11-27T00:00:00.000Z", watermark: null },
  },
};

const inputs = { metric: "visits", label: "Visits", current: 12, context, locale: "en-US" } as const;

test("a recorded zero baseline compares absolute counts", () => {
  expect(formatSenseCountAnswer({ ...inputs, previous: 0 })).toBe("Visits rose by 12 to 12.");
});

test("covered periods describe downward and steady counts", () => {
  expect(formatSenseCountAnswer({ ...inputs, previous: 14 })).toBe("Visits fell by 2 to 12.");
  expect(formatSenseCountAnswer({ ...inputs, previous: 12 })).toBe("Visits held at 12.");
});

test("coverage that starts too late only supports the current count", () => {
  const recent = {
    ...context,
    coverage: { visits: { state: "ready", coveredFrom: context.range.from, watermark: null } },
  } satisfies SenseMetricContext;
  expect(formatSenseCountAnswer({ ...inputs, context: recent, previous: 0 })).toBe("Visits reached 12.");
});

test("partial coverage cannot be presented as a zero count", () => {
  const partial = {
    ...context,
    coverage: { visits: { state: "partial", coveredFrom: context.range.from, watermark: null } },
  } satisfies SenseMetricContext;
  expect(formatSenseCountAnswer({ ...inputs, current: 0, context: partial })).toBeUndefined();
});
