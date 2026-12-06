import { describe, expect, it, setSystemTime, spyOn } from "bun:test";

import { EVALUATOR_DROP_ALIAS } from "@/analytics/evaluators/drop/constants";
import { DropEvaluatorRepository } from "@/analytics/evaluators/drop/repository";
import { EMA_ALIAS } from "@/analytics/indicators/ema/constants";
import { EmaIndicatorRepository } from "@/analytics/indicators/ema/repository";
import { NEWSLETTER_UNSUBSCRIBES_ALIAS } from "@/newsletter/data-sources/newsletter-unsubscribes/constants";

import { defaultLocale } from "../../core/i18n/core/config";
import { scopedTranslation } from "../../core/i18n/shared";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "../../core/route/response.schema";
import { RouteExecutionExecutor } from "../../execute-tool/repository/core";
import { RunningTaskRegistry } from "../../tasks/watchdog/registry";
import { GraphResolution } from "../enum";
import { DataPointSchema } from "../shared/fields";
import { scaleUpSeries } from "../shared/range";
import { runGraph } from "./runner";

it("closes the registered endpoint phase after dispatch", async () => {
  const before = Date.now();
  const label = `dataflow-dispatch:${NEWSLETTER_UNSUBSCRIBES_ALIAS}`;
  const dispatch = spyOn(
    RouteExecutionExecutor,
    "executeGenericHandler",
  ).mockResolvedValueOnce(success({ result: [] }));
  const range = {
    from: new Date("2026-11-01T00:00:00Z"),
    to: new Date("2026-11-02T00:00:00Z"),
  };
  try {
    const running = runGraph(
      "dispatch-phase-fixture",
      {
        trigger: { type: "manual" },
        nodes: { source: { endpointPath: NEWSLETTER_UNSUBSCRIBES_ALIAS } },
        edges: [],
      },
      range,
      undefined,
      { readOnly: true },
    );
    expect(RunningTaskRegistry.activeSince(before)).toContainEqual(
      expect.objectContaining({ label, endedAt: null }),
    );
    await running;
    expect(RunningTaskRegistry.activeSince(before)).toContainEqual(
      expect.objectContaining({ label, endedAt: expect.any(Number) }),
    );
  } finally {
    dispatch.mockRestore();
  }
});

it("records a failed source and keeps dispatching unrelated nodes", async () => {
  const range = {
    from: new Date("2026-11-01T00:00:00Z"),
    to: new Date("2026-11-02T00:00:00Z"),
  };
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const failure = fail({
    message: t("errorTypes.internal_error"),
    errorType: ErrorResponseTypes.INTERNAL_ERROR,
  });
  const healthySource = success({
    result: [{ timestamp: range.to, value: 5 }],
  });
  const dispatch = spyOn(RouteExecutionExecutor, "executeGenericHandler")
    .mockResolvedValue(healthySource)
    .mockResolvedValueOnce(healthySource)
    .mockResolvedValueOnce(failure);
  const nodeProgress: Array<{
    nodeId: string;
    endpointPath: string | undefined;
    previousDispatches: number;
  }> = [];

  try {
    const result = await runGraph(
      "lead-funnel-fixture",
      {
        trigger: { type: "manual" },
        nodes: {
          numerator: { endpointPath: "signups", persist: "never" },
          denominator: { endpointPath: "humans", persist: "never" },
          ratio: { endpointPath: "ratio", persist: "never" },
          trend: { endpointPath: "trend", persist: "never" },
          independent: { endpointPath: "independent", persist: "never" },
        },
        edges: [
          { from: "numerator", to: "ratio", toHandle: "a" },
          { from: "denominator", to: "ratio", toHandle: "b" },
          { from: "ratio", to: "trend" },
        ],
      },
      range,
      undefined,
      {
        readOnly: true,
        onNodeStart: (nodeId, endpointPath) => {
          nodeProgress.push({
            nodeId,
            endpointPath,
            previousDispatches: dispatch.mock.calls.length,
          });
        },
      },
    );

    expect(result.errors).toEqual([
      { nodeId: "denominator", error: failure.message },
    ]);
    expect(dispatch.mock.calls.map(([params]) => params.toolName)).toEqual([
      "signups",
      "humans",
      "independent",
    ]);
    expect(nodeProgress).toContainEqual({
      nodeId: "denominator",
      endpointPath: "humans",
      previousDispatches: 1,
    });
    expect([...result.series.keys()]).toEqual(["numerator", "independent"]);
  } finally {
    dispatch.mockRestore();
  }
});

const day = (iso: string): Date => new Date(`${iso}T00:00:00Z`);

describe("closed-bucket evaluator scoring in runGraph", () => {
  it("does not alert on today's partial 1D bucket at 06:00 and infers lookback from drop window", async () => {
    const now = new Date("2026-11-27T06:00:00Z");
    const range = {
      from: new Date("2026-11-27T00:00:00Z"),
      to: now,
    };
    const dailySeries = [
      { timestamp: day("2026-11-23"), value: 100 },
      { timestamp: day("2026-11-24"), value: 100 },
      { timestamp: day("2026-11-25"), value: 100 },
      { timestamp: day("2026-11-26"), value: 100 },
      // Today at 06:00 only has 6h of data (25 vs 100 baseline = -75%)
      { timestamp: day("2026-11-27"), value: 25 },
    ];
    const dropSignals = DropEvaluatorRepository.computeDrop(
      dailySeries,
      3,
      0.5,
      1,
    );
    expect(dropSignals.at(-1)?.fired).toBe(true);

    const dispatch = spyOn(RouteExecutionExecutor, "executeGenericHandler")
      .mockResolvedValueOnce(success({ result: dailySeries }))
      .mockResolvedValueOnce(success({ signals: dropSignals }));

    setSystemTime(now);
    try {
      const result = await runGraph(
        "drop-1d-partial",
        {
          trigger: { type: "cron", schedule: "0 */6 * * *" },
          nodes: {
            completed: {
              endpointPath: "task-health-series",
              resolution: GraphResolution.ONE_DAY,
              persist: "never",
            },
            eval_drop: {
              endpointPath: EVALUATOR_DROP_ALIAS,
              resolution: GraphResolution.ONE_DAY,
              params: { window: 3, dropPct: 0.5, minBaseline: 1 },
            },
          },
          edges: [{ from: "completed", to: "eval_drop" }],
        },
        range,
        undefined,
        { readOnly: true },
      );

      expect(result.errors).toEqual([]);
      const signals = result.signals.get("eval_drop") ?? [];
      expect(signals.some((s) => s.fired)).toBe(false);
      expect(signals.map((s) => s.timestamp)).toEqual([day("2026-11-26")]);

      // inferLookback picks up params.window (3) -> extends source range by 3 days
      const sourceInput = dispatch.mock.calls[0]?.[0]?.data;
      expect(sourceInput?.["range"]).toEqual({
        from: "2026-11-24T00:00:00.000Z",
        to: "2026-11-27T06:00:00.000Z",
      });
    } finally {
      dispatch.mockRestore();
      setSystemTime();
    }
  });

  it("still alerts at 06:00 on a real drop in the last closed 1D bucket", async () => {
    const now = new Date("2026-11-27T06:00:00Z");
    const range = {
      from: new Date("2026-11-26T00:00:00Z"),
      to: now,
    };
    const dailySeries = [
      { timestamp: day("2026-11-23"), value: 100 },
      { timestamp: day("2026-11-24"), value: 100 },
      { timestamp: day("2026-11-25"), value: 100 },
      // Last closed day genuinely dropped 80%
      { timestamp: day("2026-11-26"), value: 20 },
      // Today is still open at 06:00 and must be excluded
      { timestamp: day("2026-11-27"), value: 10 },
    ];
    const dropSignals = DropEvaluatorRepository.computeDrop(
      dailySeries,
      3,
      0.5,
      1,
    );

    const dispatch = spyOn(RouteExecutionExecutor, "executeGenericHandler")
      .mockResolvedValueOnce(success({ result: dailySeries }))
      .mockResolvedValueOnce(success({ signals: dropSignals }));

    setSystemTime(now);
    try {
      const result = await runGraph(
        "drop-1d-closed-real",
        {
          trigger: { type: "cron", schedule: "0 */6 * * *" },
          nodes: {
            completed: {
              endpointPath: "task-health-series",
              resolution: GraphResolution.ONE_DAY,
              persist: "never",
            },
            eval_drop: {
              endpointPath: EVALUATOR_DROP_ALIAS,
              resolution: GraphResolution.ONE_DAY,
              params: { window: 3, dropPct: 0.5, minBaseline: 1 },
            },
          },
          edges: [{ from: "completed", to: "eval_drop" }],
        },
        range,
        undefined,
        { readOnly: true },
      );

      expect(result.errors).toEqual([]);
      const signals = result.signals.get("eval_drop") ?? [];
      expect(signals).toHaveLength(1);
      expect(signals[0]?.timestamp).toEqual(day("2026-11-26"));
      expect(signals[0]?.fired).toBe(true);
    } finally {
      dispatch.mockRestore();
      setSystemTime();
    }
  });

  it("keeps 1D closed-bucket filtering through a pass-through indicator when displayResolution is finer", async () => {
    const now = new Date("2026-11-27T06:00:00Z");
    const range = {
      from: new Date("2026-11-23T00:00:00Z"),
      to: now,
    };
    const dailySeries = [
      { timestamp: day("2026-11-23"), value: 100 },
      { timestamp: day("2026-11-24"), value: 100 },
      { timestamp: day("2026-11-25"), value: 100 },
      { timestamp: day("2026-11-26"), value: 100 },
      { timestamp: day("2026-11-27"), value: 0 },
    ];
    const emaSeries = EmaIndicatorRepository.computeEma(dailySeries, 2);
    const dropSignals = DropEvaluatorRepository.computeDrop(
      emaSeries,
      3,
      0.5,
      1,
    );
    expect(dropSignals.at(-1)?.fired).toBe(true);

    const dispatch = spyOn(RouteExecutionExecutor, "executeGenericHandler")
      .mockResolvedValueOnce(success({ result: dailySeries }))
      .mockResolvedValueOnce(success({ result: emaSeries }))
      .mockResolvedValueOnce(success({ signals: dropSignals }));

    setSystemTime(now);
    try {
      const result = await runGraph(
        "drop-1d-through-ema",
        {
          trigger: { type: "manual" },
          nodes: {
            source: {
              endpointPath: "task-health-series",
              resolution: GraphResolution.ONE_DAY,
              persist: "never",
            },
            // Pass-through indicator with no explicit resolution
            smooth: {
              endpointPath: EMA_ALIAS,
              params: { period: 2 },
              persist: "never",
            },
            eval_drop: {
              endpointPath: EVALUATOR_DROP_ALIAS,
              params: { window: 3, dropPct: 0.5, minBaseline: 1 },
            },
          },
          edges: [
            { from: "source", to: "smooth" },
            { from: "smooth", to: "eval_drop" },
          ],
        },
        range,
        undefined,
        { readOnly: true, displayResolution: GraphResolution.ONE_HOUR },
      );

      expect(result.errors).toEqual([]);
      const signals = result.signals.get("eval_drop") ?? [];
      expect(signals.some((s) => s.fired)).toBe(false);
      expect(signals.map((s) => s.timestamp)).toEqual([day("2026-11-26")]);
    } finally {
      dispatch.mockRestore();
      setSystemTime();
    }
  });

  it("uses scaled-up displayResolution when coarsening a 1H source to 1D at 06:00", async () => {
    const now = new Date("2026-11-27T06:00:00Z");
    const range = {
      from: new Date("2026-11-23T00:00:00Z"),
      to: now,
    };
    const hourlySeries = [
      { timestamp: new Date("2026-11-23T12:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-24T12:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-25T12:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-26T12:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-27T02:00:00Z"), value: 25 },
    ];
    const expectedScaled = scaleUpSeries(
      hourlySeries,
      GraphResolution.ONE_HOUR,
      GraphResolution.ONE_DAY,
    );
    const dropSignals = DropEvaluatorRepository.computeDrop(
      expectedScaled,
      3,
      0.5,
      1,
    );
    expect(dropSignals.at(-1)?.fired).toBe(true);

    const dispatch = spyOn(RouteExecutionExecutor, "executeGenericHandler")
      .mockResolvedValueOnce(success({ result: hourlySeries }))
      .mockResolvedValueOnce(success({ signals: dropSignals }));

    setSystemTime(now);
    try {
      const result = await runGraph(
        "drop-1h-scaled-1d",
        {
          trigger: { type: "manual" },
          nodes: {
            source: {
              endpointPath: "hourly-series",
              resolution: GraphResolution.ONE_HOUR,
              persist: "never",
            },
            eval_drop: {
              endpointPath: EVALUATOR_DROP_ALIAS,
              params: { window: 3, dropPct: 0.5, minBaseline: 1 },
            },
          },
          edges: [{ from: "source", to: "eval_drop" }],
        },
        range,
        undefined,
        { readOnly: true, displayResolution: GraphResolution.ONE_DAY },
      );

      expect(result.errors).toEqual([]);
      const evalInput = dispatch.mock.calls[1]?.[0]?.data;
      expect(DataPointSchema.array().parse(evalInput?.["source"])).toEqual(
        expectedScaled,
      );
      const signals = result.signals.get("eval_drop") ?? [];
      expect(signals.some((s) => s.fired)).toBe(false);
      expect(signals.map((s) => s.timestamp)).toEqual([day("2026-11-26")]);
    } finally {
      dispatch.mockRestore();
      setSystemTime();
    }
  });

  it("excludes the open 1H bucket at 05:30 while alerting on a real drop in the closed 04:00 bucket", async () => {
    const now = new Date("2026-11-27T05:30:00Z");
    const range = {
      from: new Date("2026-11-27T04:00:00Z"),
      to: now,
    };
    const hourlySeries = [
      { timestamp: new Date("2026-11-27T01:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-27T02:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-27T03:00:00Z"), value: 100 },
      { timestamp: new Date("2026-11-27T04:00:00Z"), value: 20 },
      { timestamp: new Date("2026-11-27T05:00:00Z"), value: 10 },
    ];
    const dropSignals = DropEvaluatorRepository.computeDrop(
      hourlySeries,
      3,
      0.5,
      1,
    );

    const dispatch = spyOn(RouteExecutionExecutor, "executeGenericHandler")
      .mockResolvedValueOnce(success({ result: hourlySeries }))
      .mockResolvedValueOnce(success({ signals: dropSignals }));

    setSystemTime(now);
    try {
      const result = await runGraph(
        "drop-1h-closed-real",
        {
          trigger: { type: "cron", schedule: "*/30 * * * *" },
          nodes: {
            hourly: {
              endpointPath: "hourly-series",
              resolution: GraphResolution.ONE_HOUR,
              persist: "never",
            },
            eval_drop: {
              endpointPath: EVALUATOR_DROP_ALIAS,
              resolution: GraphResolution.ONE_HOUR,
              params: { window: 3, dropPct: 0.5, minBaseline: 1 },
            },
          },
          edges: [{ from: "hourly", to: "eval_drop" }],
        },
        range,
        undefined,
        { readOnly: true },
      );

      expect(result.errors).toEqual([]);
      const signals = result.signals.get("eval_drop") ?? [];
      expect(signals).toHaveLength(1);
      expect(signals[0]?.timestamp).toEqual(new Date("2026-11-27T04:00:00Z"));
      expect(signals[0]?.fired).toBe(true);
    } finally {
      dispatch.mockRestore();
      setSystemTime();
    }
  });
});
