/**
 * Client logger dedup: the first occurrence is sent at once, repeats inside
 * the window are counted and flushed as one report with `occurrences`.
 */

import { afterAll, beforeAll, describe, expect, it, jest, mock } from "bun:test";

import type { WidgetData } from "../core/utils/json";
import type { createClientLogger as clientLoggerFactory } from "./client";
import { OperationalOutcome, OUTCOME_REPORT_PREFIX } from "./operational-outcomes";

interface SentReport {
  level: string;
  message: string;
  metadata: Array<Record<string, WidgetData>> | undefined;
}

const sent: SentReport[] = [];

void mock.module("../unified-ui/hooks/mutation-executor", () => ({
  executeMutation: (args: { requestData: SentReport }): Promise<{ success: true; data: { ok: true } }> => {
    sent.push(args.requestData);
    return Promise.resolve({ success: true, data: { ok: true } });
  },
}));

let createClientLogger: typeof clientLoggerFactory;

/** Drain microtasks until `count` reports for `message` went out. */
async function waitForSent(message: string, count: number): Promise<void> {
  for (let i = 0; i < 1000; i++) {
    if (sent.filter((r) => r.message === message).length >= count) {
      return;
    }
    await Promise.resolve();
  }
}

describe("client logger dedup", () => {
  beforeAll(async () => {
    ({ createClientLogger } = await import("./client"));
    // Pre-load what the logger imports lazily, so under fake timers its
    // transmit chain settles on microtasks alone.
    await import("../unified-ui/hooks/mutation-executor");
    await import("./error-monitor/client-log/definition");
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });

  it("sends the first occurrence immediately and flushes repeats as a count", async () => {
    const logger = createClientLogger(false, "en-US", "tab-1");
    const error = new Error("dedup-test-boom");

    for (let i = 0; i < 5; i++) {
      logger.error("Dedup test failure", error, { component: "test" });
    }
    await waitForSent("Dedup test failure", 1);

    const first = sent.filter((r) => r.message === "Dedup test failure");
    expect(first).toHaveLength(1);
    expect(first[0]?.level).toBe("error");
    // Context travels with every report
    const flat = Object.assign({}, ...(first[0]?.metadata ?? []));
    expect(flat).toMatchObject({
      component: "test",
      error: "dedup-test-boom",
      errorName: "Error",
      tabId: "tab-1",
    });
    expect(flat).toHaveProperty("platform");

    jest.advanceTimersByTime(30_000);
    await waitForSent("Dedup test failure", 2);

    const all = sent.filter((r) => r.message === "Dedup test failure");
    expect(all).toHaveLength(2);
    const flush = Object.assign({}, ...(all[1]?.metadata ?? []));
    expect(flush["occurrences"]).toBe(4);
  });

  it("does not merge distinct errors", async () => {
    const logger = createClientLogger(false, "en-US", "tab-1");
    logger.warn("Distinct A", { component: "x" });
    logger.warn("Distinct B", { component: "x" });
    logger.warn("Distinct A", { component: "y" });
    await waitForSent("Distinct B", 1);
    await waitForSent("Distinct A", 2);
    expect(sent.filter((r) => r.message.startsWith("Distinct "))).toHaveLength(3);
  });

  it("keeps reports local on a verified crawler document", async () => {
    const logger = createClientLogger(false, "en-US", "tab-1");
    const querySelector = mock(() => ({ content: "1" }));
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { querySelector },
    });
    try {
      logger.error("Crawler fixture failure");
      await waitForSent("Crawler fixture failure", 1);
      expect(querySelector).toHaveBeenCalledWith(
        'meta[name="vibe-verified-crawler"][content="1"]',
      );
      expect(
        sent.filter((r) => r.message === "Crawler fixture failure"),
      ).toHaveLength(0);
    } finally {
      Reflect.deleteProperty(globalThis, "document");
    }
  });

  it("reports bounded outcome counts without browser or caller context", async () => {
    const logger = createClientLogger(false, "en-US", "private-tab");
    const message = `${OUTCOME_REPORT_PREFIX}${OperationalOutcome.DOM_ADJUSTED}`;
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {},
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { querySelector: () => null },
    });
    try {
      logger.info(OperationalOutcome.DOM_ADJUSTED, { outcomeCount: 3, privateContext: "tree" });
      logger.info(OperationalOutcome.DOM_ADJUSTED, { outcomeCount: 5 });
      logger.info(OperationalOutcome.DOM_ADJUSTED, { outcomeCount: 7 });
      logger.info("Ordinary info stays local");
      await waitForSent(message, 1);
      expect(sent.filter((entry) => entry.message === message)).toEqual([
        { level: "warn", message, metadata: [{ occurrences: 3 }] },
      ]);
      jest.advanceTimersByTime(30_000);
      await waitForSent(message, 2);
      expect(sent.filter((entry) => entry.message === message).at(-1)?.metadata)
        .toEqual([{ occurrences: 12, dedupWindowMs: 30_000 }]);
      expect(sent.some((entry) => entry.message === "Ordinary info stays local")).toBe(false);
    } finally {
      Reflect.deleteProperty(globalThis, "window");
      Reflect.deleteProperty(globalThis, "document");
    }
  });

  it("counts repeats that differ only in per-occurrence measurements", async () => {
    const logger = createClientLogger(false, "en-US", "tab-1");
    for (let i = 0; i < 4; i++) {
      logger.error("Measured failure", {
        endpoint: "notifications/unread-count/GET",
        durationMs: 1000 + i,
        requestId: `req-${i}`,
      });
    }
    await waitForSent("Measured failure", 1);
    expect(sent.filter((r) => r.message === "Measured failure")).toHaveLength(1);

    jest.advanceTimersByTime(30_000);
    await waitForSent("Measured failure", 2);
    const all = sent.filter((r) => r.message === "Measured failure");
    expect(all).toHaveLength(2);
    const flush = Object.assign({}, ...(all[1]?.metadata ?? []));
    expect(flush["occurrences"]).toBe(3);
  });

  it("sends WebSocket retry and close evidence as records with secrets redacted", async () => {
    const message = "[WS Client] Connection lost";
    const logger = createClientLogger(false, "en-US", "tab-1");
    logger.error(message, {
      code: 1006,
      handshakeContext: { backgroundActivityRemainingMs: 0 },
      retryHandshakes: [{ requestId: "fixture-retry", durationMs: 37 }],
      closeObservation: { source: "native-close", token: "fixture-secret" },
    });
    await waitForSent(message, 1);
    const report = sent.find((entry) => entry.message === message);
    expect(report?.metadata).toContainEqual(
      expect.objectContaining({
        handshakeContext: { backgroundActivityRemainingMs: 0 },
        retryHandshakes: [{ requestId: "fixture-retry", durationMs: 37 }],
        closeObservation: expect.objectContaining({ source: "native-close" }),
      }),
    );
    expect(JSON.stringify(report?.metadata)).not.toContain("fixture-secret");
  });
});
