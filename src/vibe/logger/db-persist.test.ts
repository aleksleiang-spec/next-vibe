/**
 * Error log persistence under a storm: repeats of one fingerprint coalesce into
 * few upserts, and a message whose metadata varies per hit (forged webhook
 * signatures, 2026-11-17) collapses onto one row instead of one row per hit.
 */

import { beforeAll, describe, expect, it, mock } from "bun:test";
import { NextRequest } from "next-vibe/ui/lib/request";

import type {
  normalizeForFingerprint as normalizeForFingerprintFn,
  persistErrorLog as persistErrorLogFn,
} from "./db-persist";
import {
  CLIENT_LOG_FINGERPRINT_IGNORE_KEYS,
  FOREIGN_SOURCE_FINGERPRINT_IGNORE_KEYS,
} from "./error-monitor/client-log/fingerprint-keys";
import { fingerprintFromEvidence } from "./fingerprint-evidence";
import { describeHttpCaller, httpRefusalMetadata } from "./http-refusal";
import {
  logSecurityRejection,
  SECURITY_REJECTION_MESSAGE,
} from "./security-event";
import {
  createEndpointLogger,
  SERVER_LOG_FINGERPRINT_IGNORE_KEYS,
} from "./server";
import type { LoggerMetadata } from "./types";

interface UpsertedRow {
  fingerprint: string;
  occurrences: number;
  message: string;
  metadata: LoggerMetadata[];
}

const upserts: UpsertedRow[] = [];
const aliases = new Map<string, string>();
const dailyFingerprints: string[] = [];
let lastAlias: string | undefined;

function captureErrorLogRow(row: UpsertedRow): {
  onConflictDoUpdate: () => {
    returning: () => Promise<{ fingerprint: string }[]>;
  };
} {
  return {
    onConflictDoUpdate: () => ({
      returning: (): Promise<{ fingerprint: string }[]> => {
        if (aliases.has(row.fingerprint)) {
          lastAlias = row.fingerprint;
          return Promise.resolve([]);
        }
        upserts.push(row);
        return Promise.resolve([{ fingerprint: row.fingerprint }]);
      },
    }),
  };
}

const logWriter = {
  insert: (): { values: typeof captureErrorLogRow } => ({
    values: captureErrorLogRow,
  }),
  select: (): {
    from: () => {
      where: () => Promise<{ mergedInto: string | undefined }[]>;
    };
  } => ({
    from: (): { where: () => Promise<{ mergedInto: string | undefined }[]> } => ({
      where: (): Promise<{ mergedInto: string | undefined }[]> =>
        Promise.resolve([{ mergedInto: lastAlias && aliases.get(lastAlias) }]),
    }),
  }),
};
void mock.module("../database", () => ({
  db: {
    transaction: (
      write: (tx: typeof logWriter) => Promise<void>,
    ): Promise<void> => write(logWriter),
  },
}));
void mock.module("./error-monitor/daily", () => ({
  recordErrorLogDaily: ({
    fingerprint,
  }: {
    fingerprint: string;
  }): Promise<void> => {
    dailyFingerprints.push(fingerprint);
    return Promise.resolve();
  },
}));

let persistErrorLog: typeof persistErrorLogFn;
let normalizeForFingerprint: typeof normalizeForFingerprintFn;

beforeAll(async () => {
  ({ persistErrorLog, normalizeForFingerprint } = await import("./db-persist"));
});

function fingerprintsFor(prefix: string): Set<string> {
  return new Set(
    upserts
      .filter((r) => r.message.startsWith(prefix))
      .map((r) => r.fingerprint),
  );
}

async function settle(ms: number): Promise<void> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

function occurrencesFor(message: string): number {
  return upserts
    .filter((r) => r.message === message)
    .reduce((sum, r) => sum + r.occurrences, 0);
}

describe("persistErrorLog", () => {
  it("routes an existing merged fingerprint and its daily count to the canonical row", async () => {
    const message = "historical merged error";
    persistErrorLog("warn", message, undefined, [], "en-US");
    await settle(50);
    const original = upserts.find(
      (row) => row.message === message,
    )?.fingerprint;
    if (!original) {
      expect(original).toBeDefined();
      return;
    }
    const previousMerge = "merge_target_001";
    const canonical = "merge_target_002";
    aliases.set(original, previousMerge);
    aliases.set(previousMerge, canonical);
    try {
      persistErrorLog("warn", message, undefined, [], "en-US", {
        occurrences: 4,
      });
      await settle(1300);
      expect(upserts.filter((row) => row.message === message)).toEqual([
        expect.objectContaining({ fingerprint: original, occurrences: 1 }),
        expect.objectContaining({ fingerprint: canonical, occurrences: 4 }),
      ]);
      expect(
        dailyFingerprints.filter((key) => key === previousMerge),
      ).toHaveLength(0);
      expect(dailyFingerprints.filter((key) => key === canonical)).toHaveLength(
        1,
      );
    } finally {
      aliases.delete(original);
      aliases.delete(previousMerge);
    }
  });

  it("counts HTTP refusals across routes and preserves caller and class boundaries", async () => {
    const message = "structured API refusal";
    const request = new NextRequest("https://example.test/api/en-US/a", {
      headers: { "x-forwarded-for": "192.0.2.14", "user-agent": "Edg/1.0" },
    });
    const report = (route: string, refusalClass: string, account = 0): void => {
      const userId = `00000000-0000-4000-8000-${String(account).padStart(12, "0")}`;
      persistErrorLog(
        "warn",
        message,
        undefined,
        [
          {
            ...httpRefusalMetadata(
              refusalClass,
              describeHttpCaller(request, {
                userId,
                leadId: null,
              }),
            ),
            route,
          },
        ],
        "en-US",
      );
    };
    for (let i = 0; i < 55; i++) {
      report("a", "permission", i);
    }
    report("b", "permission");
    report("c", "validation");
    await settle(1300);
    expect(occurrencesFor(message)).toBe(57);
    expect(fingerprintsFor(message).size).toBe(56);
    const sample = upserts.findLast(
      (row) =>
        row.message === message &&
        row.metadata.some(
          (entry) =>
            entry &&
            typeof entry === "object" &&
            "route" in entry &&
            entry.route === "b",
        ),
    );
    expect(sample?.metadata).toContainEqual(
      expect.objectContaining({
        route: "b",
        httpCaller: expect.objectContaining({
          ip: "192.0.2.14",
          userAgentFamily: "edge",
        }),
      }),
    );
  });

  it("coalesces a storm of one fingerprint into few upserts without losing counts", async () => {
    const message = "storm same fingerprint";
    for (let i = 0; i < 2000; i++) {
      persistErrorLog("error", message, { path: "/x" }, [], "en-GLOBAL");
    }
    await settle(1300);
    const rows = upserts.filter((r) => r.message === message);
    expect(new Set(rows.map((r) => r.fingerprint)).size).toBe(1);
    expect(rows.length).toBeLessThanOrEqual(3);
    expect(occurrencesFor(message)).toBe(2000);
  });

  it("collapses per-hit varying metadata onto one row after the variant cap", async () => {
    const message = "storm varying metadata";
    for (let i = 0; i < 3000; i++) {
      persistErrorLog(
        "error",
        message,
        { receivedSignature: `sig-${String(i)}` },
        [],
        "en-GLOBAL",
      );
    }
    await settle(1300);
    const rows = upserts.filter((r) => r.message === message);
    // 50 distinct variants + the collapsed row
    expect(new Set(rows.map((r) => r.fingerprint)).size).toBe(51);
    expect(occurrencesFor(message)).toBe(3000);
  });

  it("keeps distinct errors on separate rows", async () => {
    persistErrorLog("error", "distinct a", undefined, [], "en-GLOBAL");
    persistErrorLog("error", "distinct b", undefined, [], "en-GLOBAL");
    await settle(50);
    expect(occurrencesFor("distinct a")).toBe(1);
    expect(occurrencesFor("distinct b")).toBe(1);
  });

  it("retains bounded cause diagnostics without storing response bodies or changing the fingerprint", async () => {
    const privateBody = "private upstream response";
    const cause = Object.assign(new TypeError("request failed"), {
      code: "ETIMEDOUT",
      statusCode: 504,
      responseBody: privateBody,
    });
    persistErrorLog(
      "error",
      "wrapped upstream error",
      new Error("request failed", { cause }),
      [],
      "en-GLOBAL",
    );
    persistErrorLog(
      "error",
      "wrapped upstream error",
      new Error("request failed"),
      [],
      "en-GLOBAL",
    );
    await settle(1300);
    const rows = upserts.filter((r) =>
      r.message.startsWith("wrapped upstream error"),
    );
    expect(new Set(rows.map((r) => r.fingerprint)).size).toBe(1);
    expect(
      rows.some((r) =>
        JSON.stringify(r.metadata).includes('"code":"ETIMEDOUT"'),
      ),
    ).toBe(true);
    expect(
      rows.some((r) => JSON.stringify(r.metadata).includes('"status":504')),
    ).toBe(true);
    expect(
      rows.some((r) => JSON.stringify(r.metadata).includes(privateBody)),
    ).toBe(false);
  });

  it("puts one error class on one row when only ids and numbers vary", async () => {
    const users = [
      "71df9839-1f3d-412f-8fa9-014580b9d7d9",
      "ad22ba94-ea94-4dd2-b257-18cd6114aad9",
      "7f8a5811-3476-41a0-a18d-af0fe1fd36dc",
    ];
    for (const [i, uid] of users.entries()) {
      persistErrorLog(
        "warn",
        `API Error: User ${uid} lacks required roles: Admin [errorTypes.forbidden / 403]`,
        {
          threadId: uid,
          balance: 0.1 * (i + 1),
          path: `/api/en-US/chat/threads/${uid}?cb=${String(i)}`,
          email: `user${String(i)}@example.com`,
          at: `2026-11-1${String(i)}T10:00:00Z`,
        },
        [],
        i === 0 ? "en-US" : "de-DE",
      );
    }
    // repeats of one fingerprint coalesce for 1 s before the next upsert
    await settle(1300);
    expect(fingerprintsFor("API Error: User ").size).toBe(1);
    expect(
      upserts
        .filter((r) => r.message.startsWith("API Error: User "))
        .reduce((sum, r) => sum + r.occurrences, 0),
    ).toBe(3);
  });

  it("counts missing-cost warnings by cause while retaining the latest invoice evidence", async () => {
    const message =
      "[AI Stream] Upstream cost missing for step - billing fallback price";
    for (const [i, reason] of [
      "router-name-unlisted",
      "router-name-unlisted",
      "tariff-missing",
    ].entries()) {
      persistErrorLog(
        "warn",
        message,
        {
          model: "glm-5.3-uncensored",
          upstreamCostEvidence: reason,
          cacheWriteTokens: i,
          reportedUsage: {
            inputTokens: i + 12,
            providerRequestId: `req_fixture_${i}`,
          },
        },
        [],
        "en-US",
        { fingerprintIgnoreKeys: SERVER_LOG_FINGERPRINT_IGNORE_KEYS },
      );
    }
    await settle(1300);
    expect(fingerprintsFor(message).size).toBe(2);
    expect(occurrencesFor(message)).toBe(3);
    expect(
      upserts
        .filter((row) => row.message === message)
        .some((row) => JSON.stringify(row.metadata).includes("req_fixture_1")),
    ).toBe(true);
  });

  it("keeps critical startup lag grouped while persisting the startup phase sample", async () => {
    const message = "[EventLoop] CRITICAL lag - server may appear frozen";
    for (const phase of ["redis-import:connector", "realtime-listener-start"]) {
      persistErrorLog(
        "error",
        message,
        { startupPhaseOverlaps: [{ phase, overlapMs: 2000 }] },
        [],
        "en-US",
        { fingerprintIgnoreKeys: SERVER_LOG_FINGERPRINT_IGNORE_KEYS },
      );
    }
    await settle(1300);
    expect(fingerprintsFor(message).size).toBe(1);
    expect(occurrencesFor(message)).toBe(2);
    expect(
      upserts
        .filter((row) => row.message === message)
        .some((row) => JSON.stringify(row.metadata).includes("realtime-listener-start")),
    ).toBe(true);
  });

  it("persists HTTP and WebSocket rejections as one incident with the latest evidence", async () => {
    const logger = {
      ...createEndpointLogger(false, "en-US"),
      warn: (message: string, ...metadata: LoggerMetadata[]): void => {
        persistErrorLog("warn", message, undefined, metadata, "en-US");
      },
    };
    logSecurityRejection(logger, {
      endpoint: "test/HTTP",
      reason: "unsafe-request-key",
      keys: ["constructor"],
      ip: "192.0.2.1",
    });
    logSecurityRejection(logger, {
      endpoint: "/ws",
      reason: "invalid-frame",
      keys: ["descriptor.method"],
      ip: "198.51.100.1",
    });
    await settle(1300);
    expect(fingerprintsFor(SECURITY_REJECTION_MESSAGE).size).toBe(1);
    expect(occurrencesFor(SECURITY_REJECTION_MESSAGE)).toBe(2);
    expect(
      upserts.findLast((row) => row.message === SECURITY_REJECTION_MESSAGE)
        ?.metadata,
    ).toContainEqual({
      securityRejectionDetail: {
        endpoint: "/ws",
        reason: "invalid-frame",
        keys: ["descriptor.method"],
        ip: "198.51.100.1",
      },
    });
  });

  it("keeps different status codes and endpoints apart", async () => {
    persistErrorLog("warn", "split status", { errorCode: 403 }, [], "en-US");
    persistErrorLog("warn", "split status", { errorCode: 500 }, [], "en-US");
    persistErrorLog(
      "warn",
      "split endpoint",
      { endpoint: "a/GET" },
      [],
      "en-US",
    );
    persistErrorLog(
      "warn",
      "split endpoint",
      { endpoint: "b/GET" },
      [],
      "en-US",
    );
    await settle(50);
    expect(fingerprintsFor("split status").size).toBe(2);
    expect(fingerprintsFor("split endpoint").size).toBe(2);
  });

  it("groups foreign-source client errors across routes, keeps route in metadata", async () => {
    const message =
      "[client] Uncaught error [injected-global: __firefox__]: Can't find variable: __firefox__";
    for (const route of ["/en-US", "/de-DE/threads", "/pl-PL/story"]) {
      persistErrorLog(
        "error",
        message,
        undefined,
        [
          {
            source: "window.onerror",
            file: route,
            line: 1,
            column: 12,
            errorSource: "injected-global",
            injectedGlobal: "__firefox__",
          },
          { platform: "web", route },
        ],
        "en-US",
        { fingerprintIgnoreKeys: FOREIGN_SOURCE_FINGERPRINT_IGNORE_KEYS },
      );
    }
    await settle(1300);
    const rows = upserts.filter((r) => r.message === message);
    expect(new Set(rows.map((r) => r.fingerprint)).size).toBe(1);
    expect(occurrencesFor(message)).toBe(3);
    expect(JSON.stringify(rows[0]?.metadata)).toContain('"route"');
  });

  it("keeps our own client errors split per route", async () => {
    const message = "[client] Uncaught error: our split";
    for (const route of ["/en-US", "/de-DE/threads"]) {
      persistErrorLog(
        "error",
        message,
        undefined,
        [{ errorSource: "our-bundle" }, { route }],
        "en-US",
        { fingerprintIgnoreKeys: CLIENT_LOG_FINGERPRINT_IGNORE_KEYS },
      );
    }
    await settle(50);
    expect(fingerprintsFor(message).size).toBe(2);
  });

  it("counts matching browser transport failures together and keeps the samples", async () => {
    const endpoint = "[client] Endpoint transport failed: credits/GET";
    for (const requestId of ["fixture-transport-a", "fixture-transport-b"]) {
      persistErrorLog(
        "warn",
        endpoint,
        undefined,
        [
          {
            responseReceived: false,
            networkFailureKind: "late-failure",
            failurePhase: "fetch",
            preRequestFailure: "unknown",
            route: `/en-US/${requestId}`,
            requestId,
            fetchTimingCandidate: {
              url: `/api/${requestId}`,
              transferSize: requestId.length,
            },
            error: { stack: `at ${requestId}:18:2` },
          },
        ],
        "en-US",
        { errorType: "TypeError" },
      );
    }
    await settle(1300);
    expect(fingerprintsFor(endpoint).size).toBe(1);
    expect(occurrencesFor(endpoint)).toBe(2);
    const samples = upserts.filter((row) => row.message === endpoint);
    expect(JSON.stringify(samples.at(-1)?.metadata)).toContain(
      "fixture-transport-b",
    );
  });

  it("keeps one refusal class in one row whatever its refusalDetail", async () => {
    const message = "[AiStream] Setup failed: refusal collapse";
    for (const [model, text] of [
      [
        "kimi-k3",
        "Not enough credits: this request costs 9, your balance is 7.",
      ],
      ["glm-5.3", "To zapytanie przekracza Twój dzisiejszy bezpłatny limit."],
    ]) {
      persistErrorLog(
        "warn",
        message,
        undefined,
        [
          {
            errorKey: "errorTypes.payment_required",
            userKind: "user",
            refusalDetail: { model, message: text },
          },
        ],
        "en-US",
      );
    }
    await settle(1300);
    const rows = upserts.filter((r) => r.message === message);
    expect(new Set(rows.map((r) => r.fingerprint)).size).toBe(1);
    expect(occurrencesFor(message)).toBe(2);
  });

  it("normalizes masked emails like plain ones", () => {
    expect(
      normalizeForFingerprint("Login failed for ba***@bg2000.at and a@b.co"),
    ).toBe("Login failed for <email> and <email>");
  });

  it("normalizes per-occurrence parts but keeps the shape", () => {
    expect(
      normalizeForFingerprint(
        'cost: 5.46, balance: 0.039999999999992 at 94.59.19.246 id deadbeef1234cafe (received "x")',
      ),
    ).toBe("cost: <n>, balance: <n> at <ip> id <hex> (received <v>)");
    expect(normalizeForFingerprint("Validation failed (7 errors) [403]")).toBe(
      "Validation failed (7 errors) [403]",
    );
    expect(normalizeForFingerprint("No account yet? Sign up /a?b=1&c=2")).toBe(
      "No account yet? Sign up /a?<q>",
    );
  });
});

describe("fingerprintFromEvidence", () => {
  it("groups scraper failures across hosts and keeps distinct HTTP outcomes", () => {
    const message = "Fetch URL error";
    const first = {
      ok: false,
      mode: "browser",
      failureStage: "proxy-headers",
      deadlineFired: true,
    };
    const last = {
      ok: false,
      mode: "request",
      failureStage: "target-status",
      upstreamStatus: 200,
      targetStatusCode: 404,
      solutionVerified: true,
    };
    const sample = {
      provider: "scrappey",
      targetHost: "first.example",
      phases: [{ ...first, elapsedMs: 55_000 }, last],
    };
    const fingerprint = fingerprintFromEvidence("error", null, message, [
      sample,
    ]);

    expect(fingerprint).toBeDefined();
    expect(
      fingerprintFromEvidence("error", null, message, [
        {
          ...sample,
          targetHost: "second.example",
          phases: [
            { ...first, elapsedMs: 55_150, proxyRequestId: "next-browser" },
            { ...last, proxyRequestId: "next-request" },
          ],
        },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", null, message, [
        { ...sample, phases: [first, { ...last, targetStatusCode: 401 }] },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", null, message, [
        { ...sample, phases: [{ ...first, deadlineFired: false }, last] },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", null, message, [
        { ...sample, phases: [{ mode: "browser", ok: true }] },
      ]),
    ).toBeUndefined();
  });

  it("groups recovered scraper attempts by the browser failure stage", () => {
    const message = "Fetch URL recovered via scraper request mode";
    const failed = {
      mode: "browser",
      ok: false,
      failureStage: "proxy-body",
      proxyBodyRead: "stream-error",
      upstreamStatus: 200,
    };
    const recovered = { mode: "request", ok: true, upstreamStatus: 200 };
    const sample = { provider: "scrappey", phases: [failed, recovered] };
    const fingerprint = fingerprintFromEvidence("warn", null, message, [
      sample,
    ]);

    expect(fingerprint).toBeDefined();
    expect(
      fingerprintFromEvidence("warn", null, message, [
        {
          ...sample,
          phases: [failed, { ...recovered, proxySessionId: "next-session" }],
        },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("warn", null, message, [
        {
          ...sample,
          phases: [{ ...failed, proxyBodyRead: "invalid-json" }, recovered],
        },
      ]),
    ).not.toBe(fingerprint);
    const changedPath = (requestedPathTag: string): string | undefined =>
      fingerprintFromEvidence("warn", null, message, [
        {
          ...sample,
          phases: [
            failed,
            {
              ...recovered,
              targetUrlEvidence: {
                reportedRelation: "different-path",
                requestedPathTag,
              },
            },
          ],
        },
      ]);
    expect(changedPath("first-target")).toBeDefined();
    expect(changedPath("first-target")).not.toBe(fingerprint);
    expect(changedPath("second-target")).toBe(changedPath("first-target"));
  });

  it("groups malformed skill lookups without losing the caller or refusal cause", () => {
    const message = "Skill lookup found no skill visible to this user";
    const refusalDetail = {
      reason: "invalid-id-shape",
      source: "single-skill-endpoint",
      refererPage: "threads",
      containsWhitespace: true,
      containsPathSeparator: false,
    };
    const malformed = {
      skillId: null,
      skillIdLength: 33,
      idShape: "other",
      isPublic: false,
      hasExplicitVariant: false,
      refusalDetail,
    };
    const fingerprint = fingerprintFromEvidence("warn", null, message, [
      malformed,
    ]);

    expect(fingerprint).toBe("aFVKO4mUwr1d9Xnp");
    expect(
      fingerprintFromEvidence("warn", null, message, [
        { ...malformed, skillIdLength: 26, requestId: "next-lookup" },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("warn", null, message, [
        {
          ...malformed,
          refusalDetail: { ...refusalDetail, containsPathSeparator: true },
        },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("warn", null, message, [
        {
          ...malformed,
          refusalDetail: { ...refusalDetail, refererPage: "tools" },
        },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("warn", null, message, [
        {
          ...malformed,
          refusalDetail: { ...refusalDetail, reason: "not-visible" },
        },
      ]),
    ).toBeUndefined();
  });

  it("keeps the endpoint, response phase, and observed browser failure distinct", () => {
    const message = "[client] Endpoint transport failed: credits/GET";
    const evidence = {
      responseReceived: false,
      networkFailureKind: "late-failure",
      failurePhase: "fetch",
    };
    const fingerprint = fingerprintFromEvidence("error", "TypeError", message, [
      evidence,
    ]);
    expect(fingerprint).toBeDefined();
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        { ...evidence, networkFailureKind: "offline" },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        { ...evidence, retryOfRequestId: "original" },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        { ...evidence, responseReceived: true },
      ]),
    ).toBeUndefined();
    expect(
      fingerprintFromEvidence(
        "error",
        "TypeError",
        message.replace("credits", "newsletter/status"),
        [evidence],
      ),
    ).not.toBe(fingerprint);
  });

  it("groups a socket drop across pages and retry outcomes while keeping close codes separate", () => {
    const message = "[client] [WS Client] Connection lost";
    const evidence = { code: 1006, dropCause: "silent-drop", recovered: false };
    const fingerprint = fingerprintFromEvidence("error", null, message, [
      evidence,
    ]);
    expect(fingerprint).toBeDefined();
    expect(
      fingerprintFromEvidence("error", null, message, [
        { ...evidence, route: "/de-DE/story", reconnectHandshakeMs: 19 },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", null, message, [
        { ...evidence, code: 4002, dropCause: "heartbeat-timeout" },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", null, message, [
        { ...evidence, recovered: true },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", null, message, [{ code: 1006 }]),
    ).toBeUndefined();
  });

  it("groups chunk and build hashes while keeping build changes and delivery failures separate", () => {
    const message =
      "[client] [chunk] Load still failing after an automatic reload";
    const evidence = {
      chunkFailKind: "error",
      source: "route-error",
      responseStatus: 404,
      buildIdBefore: "build-a",
      buildIdAfter: "build-a",
    };
    const fingerprint = fingerprintFromEvidence(
      "error",
      "ChunkLoadError",
      message,
      [evidence],
    );
    expect(fingerprint).toBeDefined();
    expect(
      fingerprintFromEvidence("error", "ChunkLoadError", message, [
        {
          ...evidence,
          chunkUrl: "/_next/static/chunks/settings-deadbeef00.js",
          stack: "at loader (settings-deadbeef00.js:971:20)",
          buildIdBefore: "build-b",
          buildIdAfter: "build-b",
        },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", "ChunkLoadError", message, [
        { ...evidence, buildIdAfter: "build-b" },
      ]),
    ).not.toBe(fingerprint);
    expect(
      fingerprintFromEvidence("error", "ChunkLoadError", message, [
        { ...evidence, responseStatus: 503 },
      ]),
    ).not.toBe(fingerprint);
  });

  it("groups scheduler measurements by the observed cause", () => {
    const message = "[EventLoop] Elevated lag";
    const evidence = {
      schedulerEvidence: "runnable-wait",
      profileEvidence: "covered",
    };
    const fingerprint = fingerprintFromEvidence("warn", null, message, [
      evidence,
    ]);
    expect(fingerprint).toBeDefined();
    expect(
      fingerprintFromEvidence("warn", null, message, [
        { ...evidence, windowHostCpuStealPct: 15, timerStallSamples: [81, 96] },
      ]),
    ).toBe(fingerprint);
    expect(
      fingerprintFromEvidence("warn", null, message, [
        { ...evidence, schedulerEvidence: "no-scheduler-sample" },
      ]),
    ).not.toBe(fingerprint);
  });

  it("groups network-loss transport failures by cause across endpoints", () => {
    const message = "[client] Endpoint transport failed: GET request";
    const evidence = {
      responseReceived: false,
      networkFailureKind: "page-hidden",
      failurePhase: "fetch",
      keepalive: false,
      isPublicUser: false,
      requestTrigger: "after-online-event",
    };
    const credits = fingerprintFromEvidence("error", "TypeError", message, [
      { ...evidence, endpoint: "credits/GET", onlineEventBeforeStartMs: 2 },
    ]);
    const folders = fingerprintFromEvidence("error", "TypeError", message, [
      {
        ...evidence,
        endpoint: "vibe/agent/chat/folders/[rootFolderId]/GET",
        onlineEventBeforeStartMs: 4,
      },
    ]);
    expect(credits).toBeDefined();
    expect(folders).toBe(credits);
    // The trigger is timing evidence; an explicit hidden-read recovery is a
    // different branch.
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        { ...evidence, requestTrigger: "steady" },
      ]),
    ).toBe(credits);
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        { ...evidence, hiddenTabRecovered: true },
      ]),
    ).not.toBe(credits);
    // Automation behind a per-request rotating proxy is its own class
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        evidence,
        { leadNetworkPattern: "per-request-rotation" },
      ]),
    ).not.toBe(credits);
    expect(
      fingerprintFromEvidence("error", "TypeError", message, [
        evidence,
        { leadNetworkPattern: "changed", recentEngagementCount: 3 },
      ]),
    ).toBe(credits);
    // Reads and writes stay apart
    expect(
      fingerprintFromEvidence(
        "error",
        "TypeError",
        "[client] Endpoint transport failed: POST request",
        [evidence],
      ),
    ).not.toBe(credits);
  });

  it("normalizes dynamic-segment browser transport endpoints", () => {
    const message =
      "[client] Endpoint transport failed: vibe/agent/chat/folder-contents/[rootFolderId]/GET";
    const evidence = {
      responseReceived: false,
      networkFailureKind: "page-hidden",
      failurePhase: "fetch",
      keepalive: false,
      isPublicUser: false,
    };
    const fp1 = fingerprintFromEvidence("error", "TypeError", message, [
      { locale: "en-US" },
      evidence,
      { route: "/en-US/threads/private/new" },
    ]);
    const fp2 = fingerprintFromEvidence("error", "TypeError", message, [
      { locale: "de-DE" },
      evidence,
      { route: "/de-DE/threads/public/:id/new" },
    ]);
    expect(fp1).toBeDefined();
    expect(fp2).toBe(fp1);
  });

  it("groups dom-guard and chat error bubble reports by cause instead of locale or message id", () => {
    const domMessage =
      "[client] [dom-guard] Foreign DOM mutation tolerated: removeChild (alreadyDetached)";
    const domFp1 = fingerprintFromEvidence("warn", null, domMessage, [
      { locale: "en-US" },
      {
        summary: false,
        operation: "removeChild",
        resolution: "alreadyDetached",
        translatedClass: true,
        extensionMarkers: "googleTranslateFrame,fontWrappers",
        path: "/en-US/threads/incognito/new",
      },
    ]);
    const domFp2 = fingerprintFromEvidence("warn", null, domMessage, [
      { locale: "es-PE" },
      {
        summary: false,
        operation: "removeChild",
        resolution: "alreadyDetached",
        translatedClass: true,
        extensionMarkers: "googleTranslateFrame,fontWrappers",
        path: "/es-PE/threads/private/123",
      },
    ]);
    expect(domFp1).toBeDefined();
    expect(domFp2).toBe(domFp1);

    const bubbleMessage = "[client] Chat: Error message bubble shown to user";
    const bubbleFp1 = fingerprintFromEvidence("error", null, bubbleMessage, [
      { locale: "en-GLOBAL" },
      {
        component: "ErrorMessageBubble",
        errorType: "STREAM_ERROR",
        streamErrorKey: "provider.overloaded",
        presentedErrorCode: 503,
        localOnly: false,
        followsPartialAnswer: false,
        messageId: "11111111-1111-1111-1111-111111111111",
        threadId: "22222222-2222-2222-2222-222222222222",
        errorText: "This model is overloaded right now.",
      },
    ]);
    const bubbleFp2 = fingerprintFromEvidence("error", null, bubbleMessage, [
      { locale: "fr-FR" },
      {
        component: "ErrorMessageBubble",
        errorType: "STREAM_ERROR",
        streamErrorKey: "provider.overloaded",
        presentedErrorCode: 503,
        localOnly: false,
        followsPartialAnswer: false,
        messageId: "33333333-3333-3333-3333-333333333333",
        threadId: "44444444-4444-4444-4444-444444444444",
        errorText: "Ce modele est surcharge.",
      },
    ]);
    const bubbleFp3 = fingerprintFromEvidence("error", null, bubbleMessage, [
      { locale: "en-GLOBAL" },
      {
        component: "ErrorMessageBubble",
        errorType: "CONTENT_FILTERED",
        streamErrorKey: null,
        presentedErrorCode: null,
        localOnly: false,
        followsPartialAnswer: false,
      },
    ]);
    expect(bubbleFp1).toBeDefined();
    expect(bubbleFp2).toBe(bubbleFp1);
    expect(bubbleFp3).not.toBe(bubbleFp1);
  });

  it("groups foreign-source browser extensions, injected globals, and opaque errors while keeping our bundle separate", () => {
    const extErr1 = fingerprintFromEvidence(
      "error",
      "TypeError",
      "[client] Uncaught error [browser-extension: chrome-extension://dcmdiknbnpjcbecpfpipeadobeldbijh]: Cannot read properties of undefined (reading 'onMessage')",
      [
        {
          source: "window.onerror",
          errorSource: "browser-extension",
          extensionScheme: "chrome-extension",
          extensionOrigin:
            "chrome-extension://dcmdiknbnpjcbecpfpipeadobeldbijh",
        },
      ],
    );
    const extErr2 = fingerprintFromEvidence(
      "error",
      "i",
      "[client] Uncaught error [browser-extension: MetaMask (chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn)]: Failed to connect to MetaMask",
      [
        {
          source: "window.onerror",
          errorSource: "browser-extension",
          extensionScheme: "chrome-extension",
          extensionName: "MetaMask",
          extensionOrigin:
            "chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn",
        },
      ],
    );
    const extRej = fingerprintFromEvidence(
      "error",
      "TypeError",
      "[client] Unhandled promise rejection [browser-extension: Urban VPN Proxy (chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon)]: Cannot read properties of undefined (reading 'M_ID')",
      [
        {
          source: "unhandledrejection",
          errorSource: "browser-extension",
          extensionScheme: "chrome-extension",
          extensionName: "Urban VPN Proxy",
          extensionOrigin:
            "chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon",
        },
      ],
    );
    const extErr3 = fingerprintFromEvidence(
      "error",
      "Error",
      "[client] Uncaught error [browser-extension: MetaMask (chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn)]: another failure",
      [
        {
          source: "window.onerror",
          errorSource: "browser-extension",
          extensionScheme: "chrome-extension",
          extensionName: "MetaMask",
          extensionOrigin:
            "chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn",
        },
      ],
    );
    const extUnknown2 = fingerprintFromEvidence(
      "error",
      "Error",
      "[client] Uncaught error [browser-extension: chrome-extension://aaaabbbbccccddddeeeeffffgggghhhh]: Cannot read properties of undefined (reading 'onMessage')",
      [
        {
          source: "window.onerror",
          errorSource: "browser-extension",
          extensionScheme: "chrome-extension",
          extensionOrigin:
            "chrome-extension://aaaabbbbccccddddeeeeffffgggghhhh",
        },
      ],
    );
    expect(extErr1).toBeDefined();
    // Unknown ids with the same scheme and failure kind share a row.
    expect(extUnknown2).toBe(extErr1);
    expect(extErr2).not.toBe(extErr1);
    expect(extErr3).toBe(extErr2);
    expect(extRej).toBeDefined();
    expect(extRej).not.toBe(extErr1);

    const ethSafari = fingerprintFromEvidence(
      "error",
      "TypeError",
      "[client] Uncaught error [injected-global: ethereum]: undefined is not an object",
      [
        {
          source: "window.onerror",
          errorSource: "injected-global",
          injectedGlobal: "ethereum",
        },
      ],
    );
    const ethChrome = fingerprintFromEvidence(
      "error",
      "TypeError",
      "[client] Uncaught error [injected-global: ethereum]: Cannot set properties of undefined",
      [
        {
          source: "window.onerror",
          errorSource: "injected-global",
          injectedGlobal: "ethereum",
        },
      ],
    );
    const firefoxReader = fingerprintFromEvidence(
      "error",
      "ReferenceError",
      "[client] Uncaught error [injected-global: __firefox__]: Can't find variable: __firefox__",
      [
        {
          source: "window.onerror",
          errorSource: "injected-global",
          injectedGlobal: "__firefox__",
        },
      ],
    );
    expect(ethSafari).toBeDefined();
    expect(ethChrome).toBe(ethSafari);
    expect(firefoxReader).not.toBe(ethSafari);

    const opaque1 = fingerprintFromEvidence(
      "error",
      null,
      "[client] Uncaught error [opaque-cross-origin]: Script error.",
      [
        {
          source: "window.onerror",
          errorSource: "opaque-cross-origin",
          opaqueErrorHint: "ios-brave-webkit",
          sameOriginScriptsWithoutCors: 0,
        },
      ],
    );
    const opaque2 = fingerprintFromEvidence(
      "error",
      null,
      "[client] Uncaught error [opaque-cross-origin]: Script error.",
      [
        {
          source: "window.onerror",
          errorSource: "opaque-cross-origin",
          opaqueErrorHint: "ereader-qtwebengine",
          sameOriginScriptsWithoutCors: 12,
        },
      ],
    );
    expect(opaque1).toBeDefined();
    // Different likely causes stay on separate rows; sibling counters do not split.
    expect(opaque2).not.toBe(opaque1);
    const opaque3 = fingerprintFromEvidence(
      "error",
      null,
      "[client] Uncaught error [opaque-cross-origin]: Script error.",
      [
        {
          source: "window.onerror",
          errorSource: "opaque-cross-origin",
          opaqueErrorHint: "ios-brave-webkit",
          sameOriginScriptsWithoutCors: 7,
        },
      ],
    );
    expect(opaque3).toBe(opaque1);

    expect(
      fingerprintFromEvidence(
        "error",
        "TypeError",
        "[client] Uncaught error: Cannot read properties of null",
        [{ source: "window.onerror", errorSource: "our-bundle" }],
      ),
    ).toBeUndefined();
  });

  it("groups resource load bursts by failure evidence while keeping broken same-origin assets separate", () => {
    const chunkA = fingerprintFromEvidence(
      "warn",
      null,
      "[client] Resource failed to load: <script>",
      [
        {
          tag: "script",
          resource: "/_next/static/chunks/501705-1c700a5595b3f402.js",
          applicationBundle: true,
          resourceOrigin: "same-origin",
          resourceFailureKind: "no-resource-timing",
          responseStatus: null,
          responseSource: null,
          recoveredLater: false,
          foreignElement: false,
        },
      ],
    );
    const chunkB = fingerprintFromEvidence(
      "warn",
      null,
      "[client] Resource failed to load: <script>",
      [
        {
          tag: "script",
          resource: "/_next/static/chunks/530200.57fe6b9280031a5b.js",
          applicationBundle: true,
          resourceOrigin: "same-origin",
          resourceFailureKind: "no-resource-timing",
          responseStatus: null,
          responseSource: null,
          recoveredLater: false,
          foreignElement: false,
        },
      ],
    );
    expect(chunkA).toBeDefined();
    expect(chunkB).toBe(chunkA);

    const brokenImgA = fingerprintFromEvidence(
      "warn",
      null,
      "[client] Resource failed to load: <img>",
      [
        {
          tag: "img",
          resource: "/images/badges/a.png",
          applicationBundle: false,
          resourceOrigin: "same-origin",
          resourceFailureKind: "http-client-error",
          responseStatus: 404,
          responseSource: "edge",
          recoveredLater: false,
          foreignElement: false,
        },
      ],
    );
    const brokenImgB = fingerprintFromEvidence(
      "warn",
      null,
      "[client] Resource failed to load: <img>",
      [
        {
          tag: "img",
          resource: "/images/badges/b.png",
          applicationBundle: false,
          resourceOrigin: "same-origin",
          resourceFailureKind: "http-client-error",
          responseStatus: 404,
          responseSource: "edge",
          recoveredLater: false,
          foreignElement: false,
        },
      ],
    );
    expect(brokenImgA).toBeDefined();
    expect(brokenImgB).not.toBe(brokenImgA);

    const bodyLossA = fingerprintFromEvidence(
      "error",
      "TypeError",
      "[client] Endpoint call failed: leads/tracking/POST",
      [
        {
          failurePhase: "response-body",
          networkFailureKind: "page-hidden",
          status: 200,
          keepalive: true,
          isPublicUser: true,
          retryOfRequestId: null,
        },
      ],
    );
    const bodyLossB = fingerprintFromEvidence(
      "error",
      "TypeError",
      "[client] Endpoint call failed: leads/tracking/POST",
      [
        {
          failurePhase: "response-body",
          networkFailureKind: "page-hidden",
          status: 200,
          keepalive: true,
          isPublicUser: true,
          retryOfRequestId: null,
        },
      ],
    );
    expect(bodyLossA).toBeDefined();
    expect(bodyLossB).toBe(bodyLossA);
  });
});
