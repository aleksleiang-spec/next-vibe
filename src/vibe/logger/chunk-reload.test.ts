import { afterEach, beforeEach, describe, expect, it, spyOn } from "bun:test";

import {
  handleChunkLoadFailure,
  isChunkLoadError,
  isPagehideAbortedChunkLoad,
  observeChunkReloadOutcome,
  resetChunkReloadForTests,
  wasChunkUrlHandledByReload,
} from "./chunk-reload";
import { CHUNK_RELOAD_KEY } from "./chunk-reload-policy";
import { OperationalOutcome } from "./operational-outcomes";
import {
  chunkLoadDiagnostics,
  describeUrl,
  resourceTiming,
  retriedChunkResourceTiming,
} from "./resource-diagnostics";
import type { EndpointLogger, LoggerMetadata } from "./types";

interface LoggedCall {
  level: "error" | "warn" | "debug" | "info";
  message: string;
  context: LoggerMetadata;
}

function createCapturingLogger(calls: LoggedCall[]): EndpointLogger {
  return {
    info: (message, context) => {
      calls.push({ level: "info", message, context });
    },
    vibe: () => undefined,
    debug: (message, context) => {
      calls.push({ level: "debug", message, context });
    },
    isDebugEnabled: false,
    error: (message, context) => {
      calls.push({ level: "error", message, context });
    },
    warn: (message, context) => {
      calls.push({ level: "warn", message, context });
    },
  };
}

class FakeSessionStorage {
  readonly items = new Map<string, string>();
  get length(): number {
    return this.items.size;
  }
  key(index: number): string | null {
    return [...this.items.keys()][index] ?? null;
  }
  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }
  removeItem(key: string): void {
    this.items.delete(key);
  }
}

function serverTimingEntry(
  name: string,
  description: string,
): PerformanceServerTiming {
  return { name, description, duration: 0, toJSON: () => ({}) };
}

class StubResourceTiming implements PerformanceResourceTiming {
  readonly name: string = "";
  readonly entryType: string = "resource";
  readonly startTime: number = 0;
  readonly duration: number = 0;
  readonly connectEnd: number = 0;
  readonly connectStart: number = 0;
  readonly decodedBodySize: number = 0;
  readonly domainLookupEnd: number = 0;
  readonly domainLookupStart: number = 0;
  readonly encodedBodySize: number = 0;
  readonly fetchStart: number = 0;
  readonly initiatorType: string = "script";
  readonly nextHopProtocol: string = "";
  readonly redirectEnd: number = 0;
  readonly redirectStart: number = 0;
  readonly requestStart: number = 0;
  readonly responseEnd: number = 0;
  readonly responseStart: number = 0;
  readonly responseStatus: number = 0;
  readonly secureConnectionStart: number = 0;
  readonly serverTiming: ReadonlyArray<PerformanceServerTiming> = [];
  readonly transferSize: number = 0;
  readonly workerStart: number = 0;
  toJSON(): string {
    return "";
  }
}

class StubNavigationTiming
  extends StubResourceTiming
  implements PerformanceNavigationTiming
{
  override readonly entryType: string = "navigation";
  readonly domComplete: number = 0;
  readonly domContentLoadedEventEnd: number = 0;
  readonly domContentLoadedEventStart: number = 0;
  readonly domInteractive: number = 0;
  readonly loadEventEnd: number = 0;
  readonly loadEventStart: number = 0;
  readonly redirectCount: number = 0;
  readonly type: NavigationTimingType = "navigate";
  readonly unloadEventEnd: number = 0;
  readonly unloadEventStart: number = 0;
}

function chunkError(id = "4521"): Error {
  const error = new Error(
    `Loading chunk ${id} failed. (error: https://unbottled.ai/_next/static/chunks/${id}-abc.js)`,
  );
  error.name = "ChunkLoadError";
  return error;
}

function waitForReload(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 900);
  });
}

describe("handleChunkLoadFailure", () => {
  let reloads = 0;
  let session: FakeSessionStorage;
  let buildId = "old-build";
  let appRouter = false;
  let visibilityEvents = new EventTarget();
  let visibility: DocumentVisibilityState = "visible";
  let pagePath = "/en-US/chat";
  let pageEvents = new EventTarget();

  beforeEach(() => {
    visibilityEvents = new EventTarget();
    visibility = "visible";
    reloads = 0;
    buildId = "old-build";
    appRouter = false;
    pagePath = "/en-US/chat";
    session = new FakeSessionStorage();
    resetChunkReloadForTests();
    Object.defineProperty(globalThis, "sessionStorage", {
      value: session,
      configurable: true,
      writable: true,
    });
    pageEvents = new EventTarget();
    Object.defineProperty(globalThis, "window", {
      value: {
        addEventListener: pageEvents.addEventListener.bind(pageEvents),
        removeEventListener: pageEvents.removeEventListener.bind(pageEvents),
        location: {
          href: "https://unbottled.ai/en-US/chat",
          origin: "https://unbottled.ai",
          get pathname(): string {
            return pagePath;
          },
          reload: (): void => {
            reloads++;
          },
        },
      },
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, "document", {
      value: {
        addEventListener: visibilityEvents.addEventListener.bind(visibilityEvents),
        removeEventListener: visibilityEvents.removeEventListener.bind(visibilityEvents),
        get visibilityState(): DocumentVisibilityState {
          return visibility;
        },
        readyState: "complete",
        getElementById: () =>
          appRouter ? null : { textContent: JSON.stringify({ buildId }) },
        querySelector: () => null,
        body: {
          querySelectorAll: (): { text: string }[] => {
            const root = `0:${JSON.stringify({ b: buildId })}\n`;
            return [root.slice(0, 8), root.slice(8)].map((part) => ({
              text: `self.__next_f.push(${JSON.stringify([1, part])})`,
            }));
          },
        },
      },
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(globalThis, "sessionStorage", {
      value: undefined,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, "window", {
      value: undefined,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, "document", {
      value: undefined,
      configurable: true,
      writable: true,
    });
  });

  it("detects webpack and native ESM chunk errors", () => {
    expect(isChunkLoadError(chunkError())).toBe(true);
    expect(
      isChunkLoadError(
        new TypeError("Failed to fetch dynamically imported module: /x.js"),
      ),
    ).toBe(true);
    expect(isChunkLoadError(new Error("boom"))).toBe(false);
  });

  it("reloads once on foreground return when the hidden timer is overdue", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const started = Date.now();
    const clock = spyOn(Date, "now").mockReturnValue(started);
    visibility = "hidden";
    try {
      expect(handleChunkLoadFailure(logger, { source: "fixture", error: chunkError() })).toBe(true);
      clock.mockReturnValue(started + 22_000);
      visibilityEvents.dispatchEvent(new Event("visibilitychange"));
      expect(reloads).toBe(0);
      visibility = "visible";
      visibilityEvents.dispatchEvent(new Event("visibilitychange"));
      expect(reloads).toBe(1);
      await waitForReload();
      expect(reloads).toBe(1);
    } finally {
      clock.mockRestore();
    }
  });

  it("keeps only the public same-origin bundle path for edge correlation", () => {
    const path = "/_next/static/chunks/123456-a1b2c3d4e5f6abcd.js";
    expect(describeUrl(path)).toBe(path);
    // App Router segment chunks and fonts keep their hashed names (the 11-26
    // Firefox stale-build row read "chunks/app/%5Blocale%5D/threads/:id").
    const segmentChunk =
      "/_next/static/chunks/app/%5Blocale%5D/threads/page-94fac8c647f3d689.js";
    expect(describeUrl(segmentChunk)).toBe(segmentChunk);
    const routeGroup = "/_next/static/chunks/app/%5Blocale%5D/user/(account)/referral/page-85c5ca321a78b0e7.js";
    expect(chunkLoadDiagnostics(`Loading chunk 42 failed. (error: https://unbottled.ai${routeGroup})`)).toMatchObject({
      chunkUrl: routeGroup,
    });
    expect(
      describeUrl("/_next/static/chunks/app/(auth)/%5B...path%5D/page-0a1b2c3d4e5f6789.js"),
    ).toBe("/_next/static/chunks/app/(auth)/%5B...path%5D/page-0a1b2c3d4e5f6789.js");
    expect(describeUrl("/_next/static/media/e4af272ccee01ff0-s.p.woff2")).toBe(
      "/_next/static/media/e4af272ccee01ff0-s.p.woff2",
    );
    expect(describeUrl("/_next/static/abcde12345abcde12345/_buildManifest.js")).toBe(
      "/_next/static/:id/_buildManifest.js",
    );
    expect(describeUrl("/images/unbottled-icon-white.png?src=private")).toBe(
      "/images/unbottled-icon-white.png",
    );
    expect(describeUrl("/images/abcde12345abcde12345.png")).toBe("/images/:id");
    expect(describeUrl("/images/badges/opensourcealternatives.svg?private=1")).toBe(
      "/images/badges/opensourcealternatives.svg",
    );
    expect(describeUrl("/images/badges/abcde12345abcde12345.svg")).toBe(
      "/images/badges/:id",
    );
    expect(describeUrl(`https://cdn.example${path}`)).toBe(
      "https://cdn.example/_next/static/chunks/:id",
    );
    expect(describeUrl("/account/reset/abcde12345abcde12345?key=sample")).toBe(
      "/account/reset/:id",
    );
    expect(
      chunkLoadDiagnostics(
        `Loading chunk 123456 failed. (error: https://unbottled.ai${path}?dpl=sample#asset)`,
      ),
    ).toMatchObject({ chunkUrl: path });
  });

  it("keeps a failed API timing separate from earlier, concurrent or non-fetch resources", () => {
    const original = Object.getOwnPropertyDescriptor(globalThis, "PerformanceResourceTiming");
    class Sample {
      readonly name = "https://unbottled.ai/api/example";
      readonly entryType = "resource";
      readonly duration = 125;
      readonly nextHopProtocol = "h2";
      readonly responseStatus = 504;
      readonly workerStart = 1;
      readonly deliveryType = "cache";
      readonly transferSize = 0;
      readonly decodedBodySize = 0;
      readonly responseStart = 0;
      readonly requestStart = 0;
      readonly responseEnd = 130;
      constructor(readonly startTime: number, readonly initiatorType: string) {}
      toJSON(): string { return ""; }
    }
    Object.defineProperty(globalThis, "PerformanceResourceTiming", { configurable: true, value: Sample });
    const entries = spyOn(performance, "getEntriesByName");
    const now = spyOn(performance, "now").mockReturnValue(46 * 60_000);
    const wall = Math.floor(performance.timeOrigin + 46 * 60_000 - 15_000);
    const wallClock = spyOn(Date, "now").mockReturnValue(wall);
    try {
      const path = "/api/example";
      const since = 46 * 60_000 - 200;
      entries.mockReturnValue([new Sample(60, "script")]);
      expect(resourceTiming(path)).toMatchObject({
        responseStatus: null,
        resourceFailureKind: "only-earlier-resource-timing",
        resourceTimingInitiator: "script",
        resourceTimingAgeMs: 46 * 60_000 - 185,
        resourceTimingCandidateCount: 1,
      });
      entries.mockReturnValue([new Sample(46 * 60_000 - 200, "script")]);
      expect(resourceTiming(path)).toMatchObject({
        responseStatus: 504,
        resourceTimingAgeMs: 75,
      });
      entries.mockReturnValue([
        new Sample(since - 10, "fetch"),
        new Sample(since + 10, "img"),
      ]);
      expect(resourceTiming(path, since).responseStatus).toBeNull();
      entries.mockReturnValue([
        new Sample(since - 10, "fetch"),
        new Sample(since + 10, "fetch"),
      ]);
      expect(resourceTiming(path, since)).toMatchObject({
        responseStatus: 504,
        nextHopProtocol: "h2",
        workerStartObserved: true,
        resourceOrigin: "same-origin",
        deliveryType: "cache",
        resourceStartedAtMs: wall - 190,
        resourceReportedAtMs: wall,
      });
      entries.mockReturnValue([
        new Sample(since + 5, "fetch"),
        new Sample(since + 10, "fetch"),
      ]);
      expect(resourceTiming(path, since).responseStatus).toBeNull();
    } finally {
      wallClock.mockRestore();
      now.mockRestore();
      entries.mockRestore();
      if (original) {
        Object.defineProperty(globalThis, "PerformanceResourceTiming", original);
      } else {
        Reflect.deleteProperty(globalThis, "PerformanceResourceTiming");
      }
    }
  });

  it("counts nearby asset results without borrowing other origins or cached edge evidence", () => {
    const original = Object.getOwnPropertyDescriptor(globalThis, "PerformanceResourceTiming");
    class Sample extends StubResourceTiming {
      override readonly entryType = "resource";
      override readonly duration = 80;
      override readonly startTime = 20_000;
      override readonly decodedBodySize = 0;
      override readonly serverTiming = [serverTimingEntry("vibe-edge", "s1")];
      constructor(
        override readonly name: string,
        override readonly responseStatus: number,
        override readonly transferSize: number,
        override readonly responseEnd = 20_080,
        override readonly initiatorType = "script",
      ) {
        super();
      }
    }
    const site = "https://unbottled.ai";
    const failed = new Sample(`${site}/example.js`, 504, 0);
    Object.defineProperty(globalThis, "PerformanceResourceTiming", {
      configurable: true,
      value: Sample,
    });
    const byName = spyOn(performance, "getEntriesByName").mockReturnValue([failed]);
    const byType = spyOn(performance, "getEntriesByType").mockReturnValue([
      failed,
      new Sample(`${site}/a.js`, 200, 100),
      new Sample(`${site}/cached.js`, 200, 0),
      new Sample(`${site}/b.js`, 504, 0),
      new Sample(`${site}/logo.png`, 0, 0, 20_100, "img"),
      new Sample(`${site}/earlier.js`, 504, 0, 100),
      new Sample("https://elsewhere.invalid/b.js", 504, 0),
      new Sample(`${site}/api/private`, 500, 0, 20_100, "fetch"),
    ]);
    const now = spyOn(performance, "now").mockReturnValue(20_100);
    try {
      byName.mockReturnValueOnce([]);
      expect(resourceTiming(failed.name)).toMatchObject({
        resourceFailureKind: "no-resource-timing",
        otherResourceTimingsPresent: true,
      });
      byName.mockReturnValueOnce([new Sample("https://elsewhere.invalid/b.js", 0, 0)]);
      expect(resourceTiming("https://elsewhere.invalid/b.js")).toMatchObject({
        resourceTimingPhase: "cross-origin-timing-hidden",
        resourceOrigin: "cross-origin",
      });
      expect(resourceTiming(failed.name)).toMatchObject({
        nearbyAssetResponses: 2,
        nearbyAssetHttpErrors: 1,
        nearbyAssetZeroStatus: 1,
        nearbyAssetEdgeTransfers: 1,
      });
    } finally {
      now.mockRestore();
      byType.mockRestore();
      byName.mockRestore();
      if (original) {
        Object.defineProperty(globalThis, "PerformanceResourceTiming", original);
      } else {
        Reflect.deleteProperty(globalThis, "PerformanceResourceTiming");
      }
    }
  });

  it("joins a failed element only to nearby timing and a retried chunk only to an unambiguous asset", () => {
    const original = Object.getOwnPropertyDescriptor(
      globalThis,
      "PerformanceResourceTiming",
    );
    class Sample extends StubResourceTiming {
      override readonly entryType = "resource";
      override readonly initiatorType = "script";
      override readonly decodedBodySize = 0;
      override readonly duration = 100;
      override readonly responseEnd: number;
      constructor(
        override readonly name: string,
        override readonly startTime: number,
        override readonly responseStatus: number,
      ) {
        super();
        this.responseEnd = startTime + this.duration;
      }
    }
    const path = "/_next/static/chunks/current.js";
    const src = `https://unbottled.ai${path}?dpl=sample`;
    const failed = new Sample(src, 19_950, 503);
    const older = new Sample(src, 1_000, 200);
    const retry = new Sample(src, 20_050, 200);
    Object.defineProperty(globalThis, "PerformanceResourceTiming", {
      configurable: true,
      value: Sample,
    });
    const byName = spyOn(performance, "getEntriesByName").mockImplementation(
      (name) => (name === src ? [older, failed, retry] : []),
    );
    const byType = spyOn(performance, "getEntriesByType").mockReturnValue([
      older,
      failed,
      retry,
    ]);
    const now = spyOn(performance, "now").mockReturnValue(20_500);
    try {
      expect(resourceTiming(src, undefined, 20_000)).toMatchObject({
        responseStatus: 503,
        resourceTimingCandidateCount: 1,
      });
      expect(retriedChunkResourceTiming(path).assetMatch).toBe("ambiguous");
      byName.mockImplementation((name) => (name === src ? [retry] : []));
      byType.mockReturnValue([retry]);
      expect(retriedChunkResourceTiming(path)).toMatchObject({
        assetMatch: "public-asset-path",
        evidence: { responseStatus: 200 },
      });
    } finally {
      now.mockRestore();
      byType.mockRestore();
      byName.mockRestore();
      if (original) {
        Object.defineProperty(
          globalThis,
          "PerformanceResourceTiming",
          original,
        );
      } else {
        Reflect.deleteProperty(globalThis, "PerformanceResourceTiming");
      }
    }
  });

  it("reports each failed chunk and reloads only once when the failure recurs", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);

    expect(
      handleChunkLoadFailure(logger, { source: "test", error: chunkError() }),
    ).toBe(true);
    expect(
      handleChunkLoadFailure(logger, {
        source: "test",
        error: chunkError("4522"),
      }),
    ).toBe(true);
    // Distinct sibling chunks failing while a reload is pending attach to the
    // pending reload record instead of logging a premature error before the
    // reload outcome is observed.
    expect(calls).toHaveLength(0);
    await waitForReload();
    expect(reloads).toBe(1);
    // The reload's own pagehide does not send the stored report.
    pageEvents.dispatchEvent(new Event("pagehide"));
    expect(calls).toHaveLength(0);
    // A secondary chunk failing after location.reload() also attaches cleanly.
    expect(
      handleChunkLoadFailure(logger, {
        source: "window.onerror",
        error: chunkError("4523"),
      }),
    ).toBe(true);
    expect(calls).toHaveLength(0);
    const record: { at: number } = JSON.parse(
      session.getItem("vibe-chunk-reload") ?? "{}",
    );
    const originalRequestId = "eb3a8c4c-de39-4d30-baad-fa32f10d555e";
    session.setItem(
      "vibe-chunk-reload",
      JSON.stringify({
        ...record,
        at: Math.floor(performance.timeOrigin) - 2,
        reloadRequestedAt: Math.floor(performance.timeOrigin) - 1,
        edgeRequestId: originalRequestId,
        edgeTimingNode: "s1",
        resourceStartedAtMs: 1_795_390_000_000,
      }),
    );

    // The reloaded page fails again: reported, no second reload.
    resetChunkReloadForTests();
    buildId = "new-build";
    const entry = Object.assign(new StubNavigationTiming(), {
      name: "https://unbottled.ai/en-US/chat",
      type: "reload" as const,
    });
    const navigation = spyOn(performance, "getEntriesByType").mockImplementation(
      (kind: string) => (kind === "navigation" ? [entry] : []),
    );
    try {
      expect(handleChunkLoadFailure(logger, { source: "after", error: chunkError() })).toBe(false);
    } finally {
      navigation.mockRestore();
    }
    // A second handler seeing the exact same failed chunk (e.g. route-error
    // followed 12ms later by unhandledrejection) does not log a duplicate row.
    expect(
      handleChunkLoadFailure(logger, {
        source: "unhandledrejection",
        error: chunkError(),
      }),
    ).toBe(false);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.message).toBe(
      "[chunk] Load still failing after an automatic reload",
    );
    expect(calls[0]?.context).toMatchObject({
      source: "after",
      firstSource: "test",
      sameFailedAsset: true,
      firstWallClockPageAgeMs: expect.any(Number),
      wallClockPageAgeMs: expect.any(Number),
      firstErrorMessage: expect.stringContaining("Loading chunk 4521 failed"),
      firstChunkId: "4521",
      firstEdgeRequestId: originalRequestId,
      firstEdgeTimingNode: "s1",
      firstResourceStartedAtMs: 1_795_390_000_000,
      secondaryChunkFailures: [
        expect.objectContaining({
          chunkId: "4522",
          afterReloadRequested: false,
        }),
        expect.objectContaining({
          source: "window.onerror",
          chunkId: "4523",
          afterReloadRequested: true,
        }),
      ],
      chunkId: "4521",
      chunkFailKind: "error",
      buildIdBefore: "old-build",
      buildIdAfter: "new-build",
      recoveredByReload: false,
    });
    // A distinct chunk failing on the same page is still reported once.
    expect(
      handleChunkLoadFailure(logger, {
        source: "unhandledrejection",
        error: chunkError("4524"),
      }),
    ).toBe(false);
    expect(calls).toHaveLength(2);
    expect(calls[1]?.context).toMatchObject({
      chunkId: "4524",
      sameFailedAsset: false,
    });
    expect(reloads).toBe(1);
  });

  it.each<{ type: NavigationTimingType; requestOffset: number | null }>([
    { type: "reload", requestOffset: null },
    { type: "navigate", requestOffset: -1 },
    { type: "reload", requestOffset: 1 },
  ])(
    "keeps the reload outcome unverified for $type with request offset $requestOffset",
    ({ type, requestOffset }) => {
      const calls: LoggedCall[] = [];
      const logger = createCapturingLogger(calls);
      const origin = performance.timeOrigin;
      session.setItem(
        CHUNK_RELOAD_KEY,
        JSON.stringify({
          at: origin - 2,
          reloadRequestedAt: requestOffset === null ? null : origin + requestOffset,
          path: "/en-US/chat",
        }),
      );
      const entry = Object.assign(new StubNavigationTiming(), {
        name: "https://unbottled.ai/en-US/chat",
        type,
      });
      const navigation = spyOn(performance, "getEntriesByType").mockImplementation(
        (kind: string) => (kind === "navigation" ? [entry] : []),
      );
      try {
        expect(handleChunkLoadFailure(logger, { source: "fixture", error: chunkError() })).toBe(
          false,
        );
        expect(calls).toMatchObject([
          {
            level: "error",
            message: "[chunk] Load failed during the reload guard window",
            context: { observedNavigationType: type, recoveredByReload: null },
          },
        ]);
        expect(reloads).toBe(0);
      } finally {
        navigation.mockRestore();
      }
    },
  );

  it.each<NavigationTimingType>(["reload", "navigate"])(
    "counts verified %s recovery and keeps an unrelated navigation actionable",
    async (navigationType) => {
      const calls: LoggedCall[] = [];
      const logger = createCapturingLogger(calls);
      const now = spyOn(Date, "now").mockReturnValue(
        Math.floor(performance.timeOrigin) - 1,
      );
      const original = Object.getOwnPropertyDescriptor(
        globalThis,
        "PerformanceNavigationTiming",
      );
      class NavigationSample extends StubNavigationTiming {
        override readonly name = "https://unbottled.ai/en-US/chat";
        override readonly entryType = "navigation";
        override readonly startTime = 0;
        override readonly duration = 0;
        override readonly serverTiming: ReadonlyArray<PerformanceServerTiming>;

        constructor(
          override readonly type: NavigationTimingType,
          node: "s1" | "s2",
          requestId: string,
        ) {
          super();
          this.serverTiming = [
            serverTimingEntry("vibe-edge", node),
            serverTimingEntry("vibe-edge-request", requestId),
          ];
        }
      }
      Object.defineProperty(globalThis, "PerformanceNavigationTiming", {
        configurable: true,
        value: NavigationSample,
      });
      const firstRequestId = "20000000-0000-4000-8000-000000000001";
      const outcomeRequestId = "20000000-0000-4000-8000-000000000002";
      const navigation = spyOn(performance, "getEntriesByType").mockReturnValue(
        [new NavigationSample("navigate", "s1", firstRequestId)],
      );
      try {
        expect(
          handleChunkLoadFailure(logger, {
            source: "icon-loader",
            error: new TypeError(
              "Failed to fetch dynamically imported module: /assets/icon-abc.js",
            ),
            level: "warn",
          }),
        ).toBe(true);
        expect(calls).toHaveLength(0);
        await waitForReload();
        expect(reloads).toBe(1);
        resetChunkReloadForTests();
        buildId = "new-build";
        appRouter = true;
        navigation.mockReturnValue([
          new NavigationSample(navigationType, "s2", outcomeRequestId),
        ]);
        observeChunkReloadOutcome(logger);
        observeChunkReloadOutcome(logger);
        await waitForReload();
        // One row per incident: the failure, merged with its observed outcome.
        expect(calls).toHaveLength(1);
        expect(calls[0]).toMatchObject({
          level: navigationType === "reload" ? "info" : "warn",
          message:
            navigationType === "reload"
              ? "[chunk] Page started after reload"
              : "[chunk] Load failed, page started on a later navigation",
          context: {
            source: "icon-loader",
            errorMessage: expect.stringContaining("icon-abc.js"),
            chunkId: "icon-abc.js",
            buildIdBefore: "old-build",
            buildIdAfter: "new-build",
            reloadRequestedAt: expect.any(Number),
            retriedAssetStatus: null,
            retriedAssetMediaType: null,
            retriedAssetDeliveryType: null,
            retriedAssetFailureKind: "no-resource-timing",
            recoveredByReload: navigationType === "reload" ? true : null,
            recoveryEvidence:
              navigationType === "reload" ? "page-startup" : "later-navigation",
            observedNavigationType: navigationType,
            documentEdgeRequestId:
              navigationType === "reload" ? outcomeRequestId : firstRequestId,
            outcomeDocumentEdgeRequestId: outcomeRequestId,
            outcomeDocumentEdgeTimingNode: "s2",
            outcomeDocumentStartedAfterFailureMs: expect.any(Number),
          },
        });
      } finally {
        if (original) {
          Object.defineProperty(
            globalThis,
            "PerformanceNavigationTiming",
            original,
          );
        } else {
          Reflect.deleteProperty(globalThis, "PerformanceNavigationTiming");
        }
        navigation.mockRestore();
        now.mockRestore();
      }
    },
  );

  it("sends a stored failure when the page is left before the reload", () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    expect(
      handleChunkLoadFailure(logger, {
        source: "test",
        error: chunkError(),
        context: { transport: { attempts: ["initial"] } },
      }),
    ).toBe(true);
    pageEvents.dispatchEvent(new Event("pagehide"));
    expect(calls).toMatchObject([
      {
        level: "error",
        message: "[chunk] Load failed, page left before the reload",
        context: {
          chunkId: "4521",
          recoveryEvidence: "page-left",
          errorName: "ChunkLoadError",
          transport: { attempts: ["initial"] },
        },
      },
    ]);
  });

  it.each([
    ["edge-request-id", "unhandledrejection", "route-error"],
    ["browser-resource-entry", "unhandledrejection", "route-error"],
    ["browser-resource-entry", "route-error", "unhandledrejection"],
  ] as const)(
    "keeps two observers on one transfer report using %s, with %s first",
    (evidence, firstObserver, secondObserver) => {
      const calls: LoggedCall[] = [];
      const logger = createCapturingLogger(calls);
      const original = Object.getOwnPropertyDescriptor(
        globalThis,
        "PerformanceResourceTiming",
      );
      class ScriptTiming {
        readonly name = "https://unbottled.ai/_next/static/chunks/4521-abc.js";
        readonly entryType = "resource";
        readonly initiatorType = "script";
        readonly duration = 10;
        readonly responseStatus = evidence === "edge-request-id" ? 200 : 0;
        readonly responseStart = evidence === "edge-request-id" ? 25 : 0;
        readonly requestStart = evidence === "edge-request-id" ? 22 : 0;
        readonly decodedBodySize = evidence === "edge-request-id" ? 100 : 0;
        readonly serverTiming: PerformanceServerTiming[];

        constructor(readonly startTime: number, requestId: string) {
          this.serverTiming = evidence === "edge-request-id" ? [
            {
              name: "vibe-edge-request",
              description: requestId,
              duration: 0,
              toJSON: () => ({}),
            },
          ] : [];
        }

        toJSON(): string {
          return "";
        }
      }
      Object.defineProperty(globalThis, "PerformanceResourceTiming", {
        configurable: true,
        value: ScriptTiming,
      });
      const first = new ScriptTiming(20, "eb3a8c4c-de39-4d30-baad-fa32f10d555e");
      const second = new ScriptTiming(20, "376c0f68-aa4a-43e8-8595-7a82cd498831");
      const byName = spyOn(performance, "getEntriesByName").mockReturnValue([first]);
      const now = spyOn(performance, "now").mockReturnValue(70);
      const wallClock = spyOn(Date, "now").mockReturnValue(1_795_390_000_000);
      try {
        expect(handleChunkLoadFailure(logger, {
          source: firstObserver,
          error: chunkError(),
          level: "warn",
        })).toBe(true);
        expect(handleChunkLoadFailure(logger, {
          source: secondObserver,
          error: chunkError(),
        })).toBe(true);
        expect(calls).toHaveLength(0);

        // Another entry at the same timestamp can be a different request.
        byName.mockReturnValue([second]);
        expect(handleChunkLoadFailure(logger, {
          source: secondObserver,
          error: chunkError(),
        })).toBe(true);
        byName.mockReturnValue([first, second]);
        expect(handleChunkLoadFailure(logger, {
          source: secondObserver,
          error: chunkError(),
        })).toBe(true);
        pageEvents.dispatchEvent(new Event("pagehide"));
        expect(calls).toMatchObject([
          {
            level: "error",
            message: "[chunk] Load failed while a reload is pending",
            context: { sameFailedAsset: true, source: secondObserver },
          },
          {
            level: "error",
            message: "[chunk] Load failed while a reload is pending",
            context: { sameFailedAsset: true, source: secondObserver },
          },
          {
            level: "error",
            message: "[chunk] Load failed, page left before the reload",
            context: {
              source: firstObserver,
              repeatedTransferObserver: secondObserver,
              repeatedTransferEvidence: evidence,
            },
          },
        ]);
      } finally {
        wallClock.mockRestore();
        now.mockRestore();
        byName.mockRestore();
        if (original) {
          Object.defineProperty(globalThis, "PerformanceResourceTiming", original);
        } else {
          Reflect.deleteProperty(globalThis, "PerformanceResourceTiming");
        }
      }
    },
  );

  it("sends a stored failure whose outcome a later page cannot observe", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const now = spyOn(Date, "now").mockReturnValue(
      Math.floor(performance.timeOrigin) - 1,
    );
    try {
      handleChunkLoadFailure(logger, {
        source: "test",
        error: chunkError(),
        context: { transport: { attempts: ["initial"] } },
      });
      await waitForReload();
      resetChunkReloadForTests();
      // The next document of this tab opened another route.
      pagePath = "/en-US/story";
      observeChunkReloadOutcome(logger);
      observeChunkReloadOutcome(logger);
      expect(calls).toMatchObject([
        {
          level: "error",
          message: "[chunk] Load failed, reload outcome not observed",
          context: {
            chunkId: "4521",
            recoveryEvidence: "not-observed",
            errorName: "ChunkLoadError",
            transport: { attempts: ["initial"] },
          },
        },
      ]);
    } finally {
      now.mockRestore();
    }
  });

  it("flags a loader timeout that fired before the 120 s limit (virtual-time renderer)", () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const timeout = new Error(
      "Loading chunk 936326 failed.\n(timeout: https://unbottled.ai/_next/static/chunks/936326-1c5b1769a7fdd7bd.js)",
    );
    timeout.name = "ChunkLoadError";
    handleChunkLoadFailure(logger, { source: "test", error: timeout });
    handleChunkLoadFailure(logger, { source: "test", error: chunkError() });
    pageEvents.dispatchEvent(new Event("pagehide"));
    // The test process is seconds old, like the prod tab that "timed out" 4 s in.
    expect(calls).toHaveLength(1);
    expect(calls[0]?.context).toMatchObject({
      chunkFailKind: "timeout",
      timeoutBeforeLoaderLimit: true,
      secondaryChunkFailures: [
        expect.objectContaining({
          chunkId: "4521",
          failKind: "error",
          timeoutBeforeLoaderLimit: null,
        }),
      ],
    });
  });

  it("reports the failure when the reload guard cannot be stored", () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const setItem = spyOn(session, "setItem").mockImplementation(
      () => undefined,
    );
    try {
      expect(
        handleChunkLoadFailure(logger, { source: "test", error: chunkError() }),
      ).toBe(false);
      expect(calls).toMatchObject([
        {
          level: "error",
          context: {
            chunkId: "4521",
            reloadSkipped: true,
            recoveredByReload: false,
          },
        },
      ]);
      expect(reloads).toBe(0);
    } finally {
      setItem.mockRestore();
    }
  });

  it("tracks handled chunk URLs so the script resource listener skips duplicate warnings", () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const chunkUrl = "/_next/static/chunks/4521-abc.js";
    const now = spyOn(Date, "now").mockReturnValue(1_796_558_871_026);
    try {
      expect(wasChunkUrlHandledByReload(chunkUrl, 1_796_558_871_023)).toBe(
        false,
      );
      handleChunkLoadFailure(logger, {
        source: "definition-loader:execute-tool",
        error: chunkError(),
      });
      // Matches the exact chunk URL when <script> failed 3 ms earlier (UKPfGQ4O2Dx4ztjM)
      expect(wasChunkUrlHandledByReload(chunkUrl, 1_796_558_871_023)).toBe(
        true,
      );
      // Matches when ChunkLoadError arrived slightly before the <script> event
      expect(wasChunkUrlHandledByReload(chunkUrl, 1_796_558_872_000)).toBe(
        true,
      );
      // Unrelated initial bundle or non-chunk script is still reported
      expect(
        wasChunkUrlHandledByReload(
          "/_next/static/chunks/main-app-123456.js",
          1_796_558_871_023,
        ),
      ).toBe(false);
      // Outside the correlation window returns false
      expect(wasChunkUrlHandledByReload(chunkUrl, 1_796_558_890_000)).toBe(
        false,
      );
      expect(wasChunkUrlHandledByReload(null, 1_796_558_871_023)).toBe(false);
      resetChunkReloadForTests();
      expect(wasChunkUrlHandledByReload(chunkUrl, 1_796_558_871_023)).toBe(
        false,
      );
    } finally {
      now.mockRestore();
    }
  });

  it("attributes automatic reloads when SPA replaceState changes pathname before or after reload", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);

    // 1. SPA changes /threads/private/new -> /threads/private/:id during the
    // 800 ms pre-reload delay (prod 2wdFMfzTRowCjNrL / 7tSxb_5CCEtL6wLd):
    // requestReload() records the pathname actually reloaded.
    pagePath = "/en-GLOBAL/threads/private/new";
    expect(
      handleChunkLoadFailure(logger, { source: "test", error: chunkError() }),
    ).toBe(true);
    pagePath = "/en-GLOBAL/threads/private/11111111-1111-4111-8111-111111111111";
    await waitForReload();
    const storedAfterRequest: { path?: string; at: number } = JSON.parse(
      session.getItem("vibe-chunk-reload") ?? "{}",
    );
    expect(storedAfterRequest.path).toBe(
      "/en-GLOBAL/threads/private/11111111-1111-4111-8111-111111111111",
    );

    // 2. Reload loads /threads/incognito/new, then SPA replaces URL to
    // /threads/incognito/:id before a later chunk fails (prod eyvipln1ubvqw2zQ):
    // matchesReloadPath still recognizes navigation[0].name as the automatic reload.
    resetChunkReloadForTests();
    const t0 = Math.floor(performance.timeOrigin);
    session.setItem(
      "vibe-chunk-reload",
      JSON.stringify({
        at: t0 - 10,
        reloadRequestedAt: t0 - 3,
        source: "unhandledrejection",
        path: "/en-GLOBAL/threads/incognito/new",
        level: "error",
        buildId: "build-1",
        chunkId: "996843",
        chunkUrl: "/_next/static/chunks/996843-abc.js",
        failKind: "error",
        responseStatus: 200,
        edgeRequestId: null,
        edgeTimingNode: "s1",
        resourceStartedAtMs: t0 - 500,
        outcome: null,
        report: JSON.stringify({ errorMessage: "Loading chunk 996843 failed." }),
        reported: false,
      }),
    );
    pagePath =
      "/en-GLOBAL/threads/incognito/22222222-2222-4222-8222-222222222222";
    const navEntry = Object.assign(new StubNavigationTiming(), {
      name: "https://unbottled.ai/en-GLOBAL/threads/incognito/new",
      type: "reload" as const,
    });
    const navigation = spyOn(performance, "getEntriesByType").mockImplementation(
      (kind: string) => (kind === "navigation" ? [navEntry] : []),
    );
    try {
      expect(
        handleChunkLoadFailure(logger, {
          source: "unhandledrejection",
          error: chunkError("882513"),
        }),
      ).toBe(false);
      expect(calls).toMatchObject([
        {
          level: "error",
          message: "[chunk] Load still failing after an automatic reload",
          context: {
            recoveredByReload: false,
            observedNavigationType: "reload",
            sinceReloadMs: expect.any(Number),
          },
        },
      ]);
    } finally {
      navigation.mockRestore();
    }
  });

  it("counts verified unload-aborted lazy chunks on non-persisted pagehide while keeping real failures at error", () => {
    expect(
      isPagehideAbortedChunkLoad({
        reloadRequestedAt: null,
        persisted: false,
        failKind: "error",
        edgeRequestId: null,
        responseStatus: 0,
        responseSource: "never-sent",
        resourceTimingPhase: "no-request-start",
        nearbyAssetEdgeTransfers: 47,
        nearbyAssetHttpErrors: 0,
        elapsedSinceFailureMs: 12,
      }),
    ).toBe(true);
    // Negative guards: timeout, HTTP 404, edge receipt, bfcache persisted, no nearby edge transfers
    expect(
      isPagehideAbortedChunkLoad({
        reloadRequestedAt: null,
        persisted: false,
        failKind: "timeout",
        edgeRequestId: null,
        responseStatus: 0,
        responseSource: "never-sent",
        resourceTimingPhase: "no-request-start",
        nearbyAssetEdgeTransfers: 47,
        nearbyAssetHttpErrors: 0,
        elapsedSinceFailureMs: 12,
      }),
    ).toBe(false);
    expect(
      isPagehideAbortedChunkLoad({
        reloadRequestedAt: null,
        persisted: true,
        failKind: "error",
        edgeRequestId: null,
        responseStatus: 0,
        responseSource: "never-sent",
        resourceTimingPhase: "no-request-start",
        nearbyAssetEdgeTransfers: 47,
        nearbyAssetHttpErrors: 0,
        elapsedSinceFailureMs: 12,
      }),
    ).toBe(false);
    expect(
      isPagehideAbortedChunkLoad({
        reloadRequestedAt: null,
        persisted: false,
        failKind: "error",
        edgeRequestId: null,
        responseStatus: 0,
        responseSource: "never-sent",
        resourceTimingPhase: "no-request-start",
        nearbyAssetEdgeTransfers: 0,
        nearbyAssetHttpErrors: 0,
        elapsedSinceFailureMs: 12,
      }),
    ).toBe(false);
    expect(
      isPagehideAbortedChunkLoad({
        reloadRequestedAt: null,
        persisted: false,
        failKind: "error",
        edgeRequestId: "9b141663-0371-4a3c-8fc6-4524f2d96f16",
        responseStatus: 404,
        responseSource: "edge",
        resourceTimingPhase: "response",
        nearbyAssetEdgeTransfers: 47,
        nearbyAssetHttpErrors: 0,
        elapsedSinceFailureMs: 12,
      }),
    ).toBe(false);

    // End-to-end pagehide handler test (EYsDgcGufO6J_nR0)
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const original = Object.getOwnPropertyDescriptor(
      globalThis,
      "PerformanceResourceTiming",
    );
    class ScriptTiming extends StubResourceTiming {
      override readonly entryType = "resource";
      override readonly initiatorType = "script";
      override readonly duration = 943;
      override readonly requestStart: number;
      override readonly responseStart: number;
      override readonly responseEnd: number;
      override readonly decodedBodySize = 0;
      override readonly transferSize: number;
      override readonly serverTiming: PerformanceServerTiming[];

      constructor(
        override readonly name: string,
        override readonly startTime: number,
        override readonly responseStatus: number,
        edgeNode?: string,
      ) {
        super();
        this.requestStart = responseStatus === 0 ? 0 : startTime + 1;
        this.responseStart = responseStatus === 0 ? 0 : startTime + 5;
        this.responseEnd = startTime + 10;
        this.transferSize = responseStatus === 0 ? 0 : 1200;
        this.serverTiming = edgeNode
          ? [serverTimingEntry("vibe-edge", edgeNode)]
          : [];
      }
    }
    Object.defineProperty(globalThis, "PerformanceResourceTiming", {
      configurable: true,
      value: ScriptTiming,
    });
    const aborted = new ScriptTiming(
      "https://unbottled.ai/_next/static/chunks/4521-abc.js",
      7000,
      0,
    );
    const healthySibling = new ScriptTiming(
      "https://unbottled.ai/_next/static/chunks/main-123.js",
      6900,
      200,
      "s1",
    );
    const byName = spyOn(performance, "getEntriesByName").mockReturnValue([
      aborted,
    ]);
    const byType = spyOn(performance, "getEntriesByType").mockImplementation(
      (kind: string) => (kind === "resource" ? [healthySibling, aborted] : []),
    );
    const now = spyOn(performance, "now").mockReturnValue(8000);
    try {
      expect(
        handleChunkLoadFailure(logger, {
          source: "unhandledrejection",
          error: chunkError(),
        }),
      ).toBe(true);
      pageEvents.dispatchEvent(
        Object.assign(new Event("pagehide"), { persisted: false }),
      );
      expect(calls).toMatchObject([
        {
          level: "info",
          message: OperationalOutcome.CHUNK_ABORTED_ON_PAGEHIDE,
          context: {
            chunkId: "4521",
            recoveryEvidence: "page-left-aborted",
          },
        },
      ]);
      // Guard record is cleared so the destination page is not locked into a reload guard
      expect(session.getItem("vibe-chunk-reload")).toBeNull();
    } finally {
      now.mockRestore();
      byType.mockRestore();
      byName.mockRestore();
      if (original) {
        Object.defineProperty(
          globalThis,
          "PerformanceResourceTiming",
          original,
        );
      } else {
        Reflect.deleteProperty(globalThis, "PerformanceResourceTiming");
      }
    }
  });

  it("defers reload while offline and clears stale pending reload if the document stays alive", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const onlineDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    let online = false;
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => online,
    });
    const started = Date.now();
    const clock = spyOn(Date, "now").mockReturnValue(started);
    try {
      expect(
        handleChunkLoadFailure(logger, {
          source: "route-error",
          error: chunkError("641516"),
        }),
      ).toBe(true);
      await waitForReload();
      // Browser is offline: do not call location.reload() yet.
      expect(reloads).toBe(0);
      // Browser returns online after the 800ms delay: reload fires once.
      clock.mockReturnValue(started + 2_000);
      online = true;
      pageEvents.dispatchEvent(new Event("online"));
      expect(reloads).toBe(1);
      // Suppose mobile Firefox aborted the reload and kept this document alive
      // for 6 minutes (prod i5c9gjjj6JmPi7rh). A later chunk failure clears
      // the stale pendingReload instead of logging "while a reload is pending".
      clock.mockReturnValue(started + 368_000);
      expect(
        handleChunkLoadFailure(logger, {
          source: "route-error",
          error: chunkError("641516"),
        }),
      ).toBe(true);
      expect(calls).toHaveLength(0);
      await waitForReload();
      expect(reloads).toBe(2);
    } finally {
      clock.mockRestore();
      if (onlineDescriptor) {
        Object.defineProperty(navigator, "onLine", onlineDescriptor);
      } else {
        Reflect.deleteProperty(navigator, "onLine");
      }
    }
  });

  it("attributes a slow-hydrating automatic reload by performance.timeOrigin (prod hRl3Dw9GmYEPf7C2)", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const failedAt = Math.floor(performance.timeOrigin) - 2_000;
    const requestedAt = failedAt + 800;
    session.setItem(
      CHUNK_RELOAD_KEY,
      JSON.stringify({
        at: failedAt,
        reloadRequestedAt: requestedAt,
        source: "error-boundary:ErrorBoundary",
        path: "/en-US/chat",
        level: "error",
        buildId: "old-build",
        chunkId: "304499",
        chunkUrl: "/_next/static/chunks/304499.73adb69d91322eb0.js",
        failKind: "timeout",
        responseStatus: null,
        edgeRequestId: null,
        edgeTimingNode: null,
        resourceStartedAtMs: null,
        outcome: null,
        report: JSON.stringify({
          chunkId: "304499",
          errorName: "ChunkLoadError",
        }),
        reported: false,
      }),
    );
    class SlowReloadNavigation extends StubNavigationTiming {
      override readonly entryType = "navigation";
      override readonly name = "https://unbottled.ai/en-US/chat";
      override readonly startTime = 0;
      override readonly duration = 120;
      override readonly type: NavigationTimingType = "reload";
      override readonly serverTiming: PerformanceServerTiming[] = [];
    }
    const navigation = spyOn(performance, "getEntriesByType").mockImplementation(
      (kind: string) => (kind === "navigation" ? [new SlowReloadNavigation()] : []),
    );
    // Document started 2s after failure, but hydrated 11 minutes later (slow link/hidden tab).
    const clock = spyOn(Date, "now").mockReturnValue(failedAt + 661_000);
    try {
      observeChunkReloadOutcome(logger);
      await waitForReload();
      expect(calls).toMatchObject([
        {
          level: "info",
          message: OperationalOutcome.CHUNK_RELOAD,
          context: {
            chunkId: "304499",
            recoveredByReload: true,
            recoveryEvidence: "page-startup",
          },
        },
      ]);
    } finally {
      clock.mockRestore();
      navigation.mockRestore();
    }
  });

  it("merges concurrent same-source rejections for the same chunk before reloadPage() runs (prod G_ybILqqXQE3v1D2)", async () => {
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);
    const timeoutError = (): Error => {
      const error = new Error(
        "Loading chunk 353720 failed.\n(timeout: https://unbottled.ai/_next/static/chunks/353720.98cbec7c75995a28.js)",
      );
      error.name = "ChunkLoadError";
      return error;
    };
    const started = Date.now();
    const clock = spyOn(Date, "now").mockReturnValue(started);
    visibility = "hidden";
    try {
      expect(
        handleChunkLoadFailure(logger, {
          source: "icon-loader",
          error: timeoutError(),
          level: "warn",
          context: { component: "Icon", operation: "loadIcon", icon: "SiZdotai" },
        }),
      ).toBe(true);
      clock.mockReturnValue(started + 2);
      expect(
        handleChunkLoadFailure(logger, {
          source: "icon-loader",
          error: timeoutError(),
          level: "warn",
          context: { component: "Icon", operation: "loadIcon", icon: "SiZdotai" },
        }),
      ).toBe(true);
      clock.mockReturnValue(started + 4);
      expect(
        handleChunkLoadFailure(logger, {
          source: "icon-loader",
          error: timeoutError(),
          level: "warn",
          context: { component: "Icon", operation: "loadIcon", icon: "SiZdotai" },
        }),
      ).toBe(true);
      expect(calls).toHaveLength(0);

      // Once reloadPage() has actually been called, a further failure on the
      // same document must still report `[chunk] Load failed while a reload is pending`.
      clock.mockReturnValue(started + 2_000);
      visibility = "visible";
      visibilityEvents.dispatchEvent(new Event("visibilitychange"));
      expect(reloads).toBe(1);
      clock.mockReturnValue(started + 2_500);
      expect(
        handleChunkLoadFailure(logger, {
          source: "icon-loader",
          error: timeoutError(),
          level: "warn",
        }),
      ).toBe(true);
      expect(calls).toMatchObject([
        {
          level: "warn",
          message: "[chunk] Load failed while a reload is pending",
          context: {
            source: "icon-loader",
            chunkId: "353720",
            sameFailedAsset: true,
          },
        },
      ]);
      const storedRaw = session.getItem(CHUNK_RELOAD_KEY);
      expect(storedRaw).toContain('\\"duplicatePendingFailures\\":2');
    } finally {
      clock.mockRestore();
    }
  });
});
