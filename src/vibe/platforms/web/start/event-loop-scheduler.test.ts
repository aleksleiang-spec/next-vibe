import { describe, expect, it } from "bun:test";

import {
  cgroupCpuUsageMs,
  cpuPressureWindow,
  cpuThrottleWindow,
  describeHostCpuSteal,
  describeSchedulerEvidence,
  hostCpuStealPercent,
  hostCpuWindow,
  isHostCpuStealLag,
  parseCgroupCpuStat,
  parseHostCpuSample,
  readSchedulerAfterStall,
  readThreadSchedulerSample,
  schedulerReadBeforeStall,
  schedulerReadWindow,
  schedulerStallBounds,
  threadSchedulerDelta,
} from "./event-loop-scheduler";

describe("hostCpuStealPercent", () => {
  it("matches the hourly host capture and excludes already counted guest ticks", () => {
    const before = parseHostCpuSample("cpu  200 0 100 600 0 0 0 100 20 0");
    const after = parseHostCpuSample(
      "cpu  230 0 120 890 30 0 0 730 40 0\ncpu0 0 0 0 0 0 0 0 0",
    );
    expect(hostCpuStealPercent(before, after)).toBe(63);
    expect(
      hostCpuStealPercent(before, { totalTicks: 1100, stealTicks: 100 }),
    ).toBe(0);
  });

  it("omits missing, reset and inconsistent measurements", () => {
    const before = parseHostCpuSample("cpu  200 0 100 600 0 0 0 100");
    expect(parseHostCpuSample("cpu0 1 2 3 4 5 6 7 8")).toBeUndefined();
    expect(parseHostCpuSample("cpu  1 2 3 4 5 6 7")).toBeUndefined();
    expect(parseHostCpuSample("cpu  1 2 3 4 5 6 broken 8")).toBeUndefined();
    expect(hostCpuStealPercent(before, undefined)).toBeUndefined();
    expect(hostCpuStealPercent(before, before)).toBeUndefined();
    expect(
      hostCpuStealPercent(before, { totalTicks: 1100, stealTicks: 99 }),
    ).toBeUndefined();
    expect(
      hostCpuStealPercent(before, { totalTicks: 1100, stealTicks: 201 }),
    ).toBeUndefined();
  });
});

describe("hostCpuWindow", () => {
  it("separates guest utilization from steal and identifies uneven vCPU contention", () => {
    const before = parseHostCpuSample(
      [
        "cpu  20 0 20 120 10 0 0 30 5 0",
        "cpu0 10 0 10 60 5 0 0 15",
        "cpu1 10 0 10 60 5 0 0 15",
      ].join("\n"),
      true,
    );
    const after = parseHostCpuSample(
      [
        "cpu  40 0 40 200 20 0 0 100 10 0",
        "cpu0 20 0 20 75 10 0 0 75",
        "cpu1 20 0 20 125 10 0 0 25",
        "cpu2 5 0 5 60 0 0 0 30",
      ].join("\n"),
      true,
    );
    expect(hostCpuStealPercent(before, after)).toBe(35);
    expect(hostCpuWindow(before, after)).toEqual({
      guestBusyPct: 20,
      idlePct: 40,
      ioWaitPct: 5,
      measuredVcpus: 2,
      peakVcpuStealPct: 60,
    });
  });

  it("omits a breakdown across a counter regression but keeps valid steal evidence", () => {
    const before = parseHostCpuSample("cpu  20 0 20 120 10 0 0 30");
    const after = parseHostCpuSample("cpu  40 0 40 200 9 0 0 100");
    expect(hostCpuStealPercent(before, after)).toBe(37);
    expect(hostCpuWindow(before, after)).toBeUndefined();
  });
});

describe("describeHostCpuSteal", () => {
  it("reports measured percentages for each qualifying interval", () => {
    expect(describeHostCpuSteal(40, 67)).toBe(
      "40% host CPU steal in the lag window, 67% host CPU steal in the scheduler sample bracketing the stall",
    );
    expect(describeHostCpuSteal(30, 42)).toBe(
      "30% host CPU steal in the lag window",
    );
    expect(describeHostCpuSteal(undefined, 50)).toBe(
      "50% host CPU steal in the scheduler sample bracketing the stall",
    );
    expect(describeHostCpuSteal(29, 49)).toBeUndefined();
    expect(describeHostCpuSteal(undefined, undefined)).toBeUndefined();
  });
});

describe("host CPU steal attribution", () => {
  it("keeps a stall dominated by application CPU in the application path", () => {
    const steal = describeHostCpuSteal(38, 58);
    expect(isHostCpuStealLag(steal, "main-thread-cpu")).toBe(false);
    expect(isHostCpuStealLag(undefined, "no-timer-sample")).toBe(false);
    expect(isHostCpuStealLag(steal, "mostly-off-cpu-with-runnable-wait")).toBe(
      true,
    );
  });
});

describe("describeSchedulerEvidence", () => {
  it("distinguishes main-thread work from runnable scheduler wait", () => {
    expect(describeSchedulerEvidence({ stallThreadCpuMs: 130 }, 135)).toBe(
      "main-thread-cpu",
    );
    expect(
      describeSchedulerEvidence(
        { stallThreadCpuMs: 12, stallRunQueueMs: 174 },
        200,
      ),
    ).toBe("main-thread-runnable-wait");
  });

  it("excludes the scheduled 50 ms from CPU attribution and identifies off-CPU time", () => {
    expect(
      describeSchedulerEvidence(
        { stallThreadCpuMs: 78, stallRunQueueMs: 35 },
        84,
        50,
      ),
    ).toBe("no-dominant-scheduler-counter");
    expect(
      describeSchedulerEvidence(
        { stallThreadCpuMs: 418, stallRunQueueMs: 6 },
        917,
        50,
      ),
    ).toBe("outside-cpu-and-runnable-wait");
  });

  it("bounds runnable wait without assigning the whole sampled interval to the stall", () => {
    // 94 ms of timer delay, 144 ms between read starts and 22 ms for the trailing read.
    const counters = { stallThreadCpuMs: 18, stallRunQueueMs: 90 };
    expect(schedulerStallBounds(counters, 94, 72)).toEqual({
      maxOutsideStallMs: 72,
      minOnCpuMs: 0,
      minOffCpuMs: 75,
      minRunnableWaitMs: 17,
      minOffCpuOutsideRunnableWaitMs: 0,
    });
    expect(describeSchedulerEvidence(counters, 94, 72)).toBe(
      "mostly-off-cpu-with-runnable-wait",
    );
    // All 90 ms of runnable wait could have fallen outside a shorter stall.
    expect(describeSchedulerEvidence(counters, 70, 90)).toBe(
      "no-dominant-scheduler-counter",
    );
    expect(schedulerStallBounds(undefined, 94, 72)).toBeUndefined();
  });

  it("keeps ambiguous or unavailable scheduler evidence explicit", () => {
    expect(describeSchedulerEvidence({ stallThreadCpuMs: 12 }, 200)).toBe(
      "no-dominant-scheduler-counter",
    );
    expect(describeSchedulerEvidence(undefined, 200)).toBe(
      "no-scheduler-sample",
    );
  });

  it("reports the measured CPU and off-CPU lower bounds for mixed stalls", () => {
    expect(
      schedulerStallBounds(
        { stallThreadCpuMs: 60, stallRunQueueMs: 31 },
        120,
        50,
      ),
    ).toEqual({
      maxOutsideStallMs: 50,
      minOnCpuMs: 9,
      minOffCpuMs: 59,
      minRunnableWaitMs: 0,
      minOffCpuOutsideRunnableWaitMs: 28,
    });
    expect(
      schedulerStallBounds({ stallThreadCpuMs: 60 }, 120, 50),
    ).toMatchObject({
      minOnCpuMs: 9,
      minOffCpuOutsideRunnableWaitMs: undefined,
    });
  });
});

describe("scheduler sample coverage", () => {
  it("keeps the last complete pre-stall read when a newer read overlaps", () => {
    const preceding = { readStartedAt: 10, readElapsedMs: 8 };
    const overlapping = { readStartedAt: 45, readElapsedMs: 90 };
    const trailing = { readStartedAt: 252, readElapsedMs: 12 };
    const before = schedulerReadBeforeStall(overlapping, preceding, 50);
    expect(before).toBe(preceding);
    expect(schedulerReadWindow(before, trailing, 50, 250)).toEqual({
      coverage: "bracketed",
      outsideStallMs: 54,
    });
    expect(schedulerReadBeforeStall(overlapping, preceding, 135)).toBe(
      overlapping,
    );
    expect(schedulerReadBeforeStall(overlapping, preceding, 17)).toBe(
      overlapping,
    );
  });

  it("starts a trailing read if the ticker shared a read already in flight", async () => {
    const pending = { readStartedAt: 50, readElapsedMs: 221 };
    const trailing = { readStartedAt: 272, readElapsedMs: 6 };
    let additionalReads = 0;
    const read = async (): Promise<typeof trailing> => {
      additionalReads++;
      return trailing;
    };
    expect(
      await readSchedulerAfterStall(Promise.resolve(pending), read, 270),
    ).toBe(trailing);
    expect(
      await readSchedulerAfterStall(Promise.resolve(trailing), read, 270),
    ).toBe(trailing);
    expect(additionalReads).toBe(1);
  });

  it("bounds counters across slow reads that still bracket the delay", () => {
    const before = { readStartedAt: 0, readElapsedMs: 85 };
    const after = { readStartedAt: 252, readElapsedMs: 82 };
    expect(schedulerReadWindow(before, after, 50, 252)).toEqual({
      coverage: "before-read-overlapped-stall",
    });
    expect(schedulerReadWindow(before, after, 90, 252)).toEqual({
      coverage: "bracketed",
      outsideStallMs: 172,
    });
    expect(schedulerReadWindow(undefined, after, 90, 252)).toEqual({
      coverage: "no-before-read",
    });
    expect(schedulerReadWindow(before, after, 90, 270)).toEqual({
      coverage: "after-read-started-during-stall",
    });
  });
});

describe("cpuThrottleWindow", () => {
  it("distinguishes quota throttling from an available zero sample", () => {
    const initial = { periods: 2, microseconds: 20_000 };
    expect(cpuThrottleWindow(initial, initial)).toEqual({
      throttledPeriods: 0,
      throttledMs: 0,
    });
    expect(
      cpuThrottleWindow(initial, { periods: 5, microseconds: 112_500 }),
    ).toEqual({ throttledPeriods: 3, throttledMs: 93 });
    expect(
      cpuThrottleWindow(initial, { periods: 1, microseconds: 19_000 }),
    ).toBeUndefined();
  });
});

describe("cgroupCpuUsageMs", () => {
  it("records used CPU across cores even when there was no quota throttling", () => {
    const before = parseCgroupCpuStat(
      "usage_usec 1234000\nnr_throttled 0\nthrottled_usec 0\n",
    );
    const after = parseCgroupCpuStat(
      "usage_usec 8234000\nnr_throttled 0\nthrottled_usec 0\n",
    );
    expect(cgroupCpuUsageMs(before, after)).toBe(7000);
    expect(cpuThrottleWindow(before?.quota, after?.quota)).toEqual({
      throttledPeriods: 0,
      throttledMs: 0,
    });
  });

  it("keeps missing and reset usage counters distinct from measured zero", () => {
    const usageOnly = parseCgroupCpuStat("usage_usec 1000\n");
    expect(usageOnly?.quota).toBeUndefined();
    expect(cgroupCpuUsageMs(usageOnly, usageOnly)).toBe(0);
    expect(
      cgroupCpuUsageMs(usageOnly, parseCgroupCpuStat("usage_usec 0")),
    ).toBeUndefined();
    expect(
      cgroupCpuUsageMs(usageOnly, parseCgroupCpuStat("usage_usec broken")),
    ).toBeUndefined();
  });
});

describe("threadSchedulerDelta", () => {
  it("reports the loop thread's CPU and runnable wait between ticks", () => {
    expect(
      threadSchedulerDelta(
        { cpuNs: 20_000_000, runQueueNs: 10_000_000 },
        { cpuNs: 32_000_000, runQueueNs: 184_000_000 },
      ),
    ).toEqual({ stallThreadCpuMs: 12, stallRunQueueMs: 174 });
  });

  it("leaves runnable wait absent when the host reports no increase", () => {
    expect(
      threadSchedulerDelta(
        { cpuNs: 20_000_000, runQueueNs: 0 },
        { cpuNs: 102_000_000, runQueueNs: 0 },
      ),
    ).toEqual({ stallThreadCpuMs: 82 });
  });

  it("leaves the measurement absent when a sample is unavailable", () => {
    expect(
      threadSchedulerDelta(
        { cpuNs: 20_000_000, runQueueNs: 10_000_000 },
        undefined,
      ),
    ).toBeUndefined();
  });

  it("samples the main thread when Linux exposes schedstat", async () => {
    const before = await readThreadSchedulerSample();
    if (before) {
      const target = performance.now() + 10;
      while (performance.now() < target) {
        // Burn CPU on the calling thread.
      }
      const delta = threadSchedulerDelta(
        before,
        await readThreadSchedulerSample(),
      );
      expect(delta?.stallThreadCpuMs).toBeGreaterThan(0);
    }
  });
});

describe("cpuPressureWindow", () => {
  it("reports host and cgroup contention over the lag window in milliseconds", () => {
    expect(
      cpuPressureWindow({ host: 1000, cgroup: 0 }, { host: 281400, cgroup: 0 }),
    ).toEqual({ hostSomeMs: 280, cgroupSomeMs: 0 });
  });

  it("keeps missing and reset counters distinct from measured zero pressure", () => {
    expect(cpuPressureWindow(undefined, { host: 100 })).toBeUndefined();
    expect(cpuPressureWindow({ cgroup: 2000 }, { cgroup: 0 })).toBeUndefined();
    expect(cpuPressureWindow({ host: 0 }, { host: 23000 })).toEqual({
      hostSomeMs: 23,
      cgroupSomeMs: undefined,
    });
  });
});
