import { describe, expect, it, spyOn } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { createEndpointLogger } from "next-vibe/logger/server";

import { getStorageAdapter } from "../chat/storage";
import { agentEnv } from "../env";
import * as htmlConversion from "./html-conversion";
import { scopedTranslation } from "./i18n";
import {
  FetchUrlContentRepository,
  type ScrapeAttempt,
  shouldRetryScrapeMode,
} from "./repository";

/** A fresh Response per call: the fallback mode reads the body again. */
function proxyResponse(makeResponse: () => Response): typeof fetch {
  return Object.assign(async () => makeResponse(), {
    preconnect: fetch.preconnect,
  });
}

const rawDownloadCases: {
  primaryStatus: number;
  modes: ScrapeAttempt["mode"][];
}[] = [
  { primaryStatus: 200, modes: ["request"] },
  { primaryStatus: 500, modes: ["request", "browser"] },
  { primaryStatus: 429, modes: ["request"] },
];

describe("Scrappey proxy failures", () => {
  it.each([true, false])(
    "prefers request mode after a browser timeout only when the verified 404 matches the URL (%s)",
    async (sameUrl) => {
      const service = FetchUrlContentRepository.getFetchUrlService();
      const list = spyOn(
        getStorageAdapter(),
        "listFilesByThread",
      ).mockResolvedValue([]);
      const deadline = new DOMException("Fixture deadline", "TimeoutError");
      const timeout = spyOn(AbortSignal, "timeout").mockImplementationOnce(() =>
        AbortSignal.abort(deadline),
      );
      const url = `https://example.test/${crypto.randomUUID()}?view=full`;
      const modes: ScrapeAttempt["mode"][] = [];
      const fixture = Object.assign(
        async (
          ...[, init]: [input: RequestInfo | URL, init?: RequestInit]
        ): Promise<Response> => {
          modes.push(
            typeof init?.body === "string" &&
              init.body.includes('"requestType"')
              ? "request"
              : "browser",
          );
          if (init?.signal?.aborted) {
            return Promise.reject(deadline);
          }
          return Response.json({
            data: "success",
            solution: {
              currentUrl: sameUrl ? url : url.replace("full", "summary"),
              response: "<p>Not found</p>",
              statusCode: 404,
              verified: true,
            },
          });
        },
        { preconnect: fetch.preconnect },
      );
      try {
        expect(await service.fetchUrl(url, fixture)).toMatchObject({
          ok: false,
          targetStatusCode: 404,
          requestModePreference: { prior: "absent", saved: sameUrl },
        });
        expect(await service.fetchUrl(url, fixture)).toMatchObject({
          ok: false,
          targetStatusCode: 404,
          requestModePreference: {
            prior: sameUrl ? "active" : "absent",
            saved: false,
          },
        });
        expect(await service.fetchUrl(url, fixture)).toMatchObject({
          ok: false,
          targetStatusCode: 404,
        });
        const expectedModes: ScrapeAttempt["mode"][] = sameUrl
          ? ["browser", "request", "request", "request"]
          : ["browser", "request", "browser", "browser"];
        expect(modes).toEqual(expectedModes);
      } finally {
        timeout.mockRestore();
        list.mockRestore();
      }
    },
  );

  it.each(rawDownloadCases)("starts raw GitHub downloads in request mode after HTTP $primaryStatus", async ({
    primaryStatus,
    modes,
  }) => {
    const requests: ScrapeAttempt["mode"][] = [];
    const fixture = Object.assign(
      async (
        ...[, init]: [input: RequestInfo | URL, init?: RequestInit]
      ): Promise<Response> => {
        requests.push(
          typeof init?.body === "string" && init.body.includes('"requestType"')
            ? "request"
            : "browser",
        );
        const status = requests.length === 1 ? primaryStatus : 200;
        return Response.json(
          status === 200
            ? {
                solution: {
                  response: "<pre>Saved raw file</pre>",
                  statusCode: 200,
                  verified: true,
                },
              }
            : { data: "error", solution: { verified: false } },
          { status },
        );
      },
      { preconnect: fetch.preconnect },
    );

    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://raw.githubusercontent.com/example/project/main/readme.md",
        fixture,
      );
    expect(requests).toEqual(modes);
    expect(result.ok).toBe(primaryStatus !== 429);
    expect(result.scraperAttempts?.map(({ mode }) => mode) ?? []).toEqual(modes);
  });

  it("decodes a large successful proxy envelope off the request thread", async () => {
    const html = "<p>Saved page</p>".repeat(8_000);
    const service = FetchUrlContentRepository.getFetchUrlService();
    const result = await service.fetchRawHtml(
      "https://example.test",
      proxyResponse(() =>
        Response.json({
          data: "success",
          solution: {
            response: html,
            verified: true,
            statusCode: 200,
          },
        }),
      ),
    );
    expect(result).toMatchObject({
      ok: true,
      data: { html, statusCode: 200, currentUrl: "https://example.test" },
      scraperAttempts: [
        {
          mode: "browser",
          proxyBodyRead: "complete",
          decodeMode: "worker",
          decodeMs: expect.any(Number),
        },
      ],
    });
  });

  it.each([
    { failure: "header deadline", stage: "proxy-headers" },
    { failure: "missing target status", stage: "proxy-body" },
    { failure: "proxy authentication", stage: "proxy-result" },
    { failure: "unverified CODE-0002", stage: "proxy-result" },
    { failure: "supplier CODE-0019", stage: "proxy-status" },
  ])("tries request mode first for an exact URL after recovery from $failure", async ({
    failure,
    stage,
  }) => {
    const service = FetchUrlContentRepository.getFetchUrlService();
    const storage = getStorageAdapter();
    const list = spyOn(storage, "listFilesByThread").mockResolvedValue([]);
    const write = spyOn(storage, "uploadFile").mockImplementation(() =>
      Promise.reject(new Error("Fixture cache disabled")),
    );
    const deadline = new DOMException("Fixture deadline", "TimeoutError");
    const timeout = spyOn(AbortSignal, "timeout");
    if (failure === "header deadline") {
      timeout.mockImplementationOnce(() => AbortSignal.abort(deadline));
    }
    const expiresAfterMs = 5 * 60 * 1000 + 1;
    let now = Date.now();
    const clock = spyOn(Date, "now").mockImplementation(() => now);
    const url = `https://example.test/${crypto.randomUUID()}?view=full`;
    const modes: ScrapeAttempt["mode"][] = [];
    const fixture = Object.assign(
      async (
        ...[, init]: [input: RequestInfo | URL, init?: RequestInit]
      ): Promise<Response> => {
        modes.push(
          typeof init?.body === "string" && init.body.includes('"requestType"')
            ? "request"
            : "browser",
        );
        if (init?.signal?.aborted) {
          return Promise.reject(deadline);
        }
        if (modes.length === 1) {
          if (failure === "unverified CODE-0002") {
            return Response.json({
              data: "error",
              error: "CODE-0002",
              solution: { verified: false },
            });
          }
          if (failure === "supplier CODE-0019") {
            return Response.json(
              { data: "error", error: "CODE-0019" },
              { status: 500 },
            );
          }
          return Response.json({
            data: "success",
            solution: {
              currentUrl: url,
              response: "<p>Not a verified target page</p>",
              statusCode: failure === "proxy authentication" ? 407 : undefined,
              verified: true,
            },
          });
        }
        if (modes.length === 4) {
          return Response.json({ data: "error" }, { status: 500 });
        }
        return Response.json({
          data: "success",
          solution: {
            currentUrl: url,
            response: "<p>Recovered fixture page</p>",
            statusCode: 200,
            verified: true,
          },
        });
      },
      { preconnect: fetch.preconnect },
    );
    try {
      expect(await service.fetchUrl(url, fixture)).toMatchObject({
        ok: true,
        requestModePreference: { prior: "absent", saved: true },
        scraperAttempts: [
          { mode: "browser", failureStage: stage },
          { mode: "request", ok: true },
        ],
      });
      const cacheReadsAfterRecovery = list.mock.calls.length;
      const cachePrefix = list.mock.calls[0]?.[1]?.fileIdPrefix;
      expect(cachePrefix).toMatch(/^[a-f0-9]{8}-[a-f0-9]{4}-$/);
      expect(write).toHaveBeenCalledWith(
        expect.any(Buffer),
        expect.objectContaining({ fileIdPrefix: cachePrefix }),
      );
      expect(await service.fetchUrl(url, fixture)).toMatchObject({
        ok: true,
        cacheLookup: { outcome: "hit", source: "memory" },
        data: { content: "Recovered fixture page" },
      });
      expect(list).toHaveBeenCalledTimes(cacheReadsAfterRecovery);
      expect(
        await service.fetchUrl(url.replace("?view=full", "?view=summary"), fixture),
      ).toMatchObject({ ok: true, scraperAttempts: [{ mode: "browser" }] });
      now += expiresAfterMs;
      expect(await service.fetchUrl(url, fixture)).toMatchObject({
        ok: true,
        requestModePreference: { prior: "active", saved: false },
        scraperAttempts: [
          { mode: "request", upstreamStatus: 500 },
          { mode: "browser", ok: true },
        ],
      });
      now += expiresAfterMs;
      expect(await service.fetchUrl(url, fixture)).toMatchObject({
        ok: true,
        scraperAttempts: [{ mode: "browser" }],
      });
      expect(modes).toEqual([
        "browser",
        "request",
        "browser",
        "request",
        "browser",
        "browser",
      ]);
    } finally {
      clock.mockRestore();
      timeout.mockRestore();
      write.mockRestore();
      list.mockRestore();
    }
  });

  it("preserves the fallback and diagnostics for malformed large JSON", async () => {
    let calls = 0;
    const service = FetchUrlContentRepository.getFetchUrlService();
    const result = await service.fetchRawHtml(
      "https://example.test",
      proxyResponse(() =>
        ++calls === 1
          ? new Response(`{"solution":"${"x".repeat(80_000)}`)
          : Response.json({
              solution: { response: "<p>Recovered page</p>", statusCode: 200 },
            }),
      ),
    );
    expect(result).toMatchObject({
      ok: true,
      data: { html: "<p>Recovered page</p>" },
      scraperAttempts: [
        { mode: "browser", proxyBodyRead: "invalid-json", decodeMode: "worker" },
        { mode: "request", proxyBodyRead: "complete", decodeMode: "inline" },
      ],
    });
  });

  it("distinguishes missing and differently encoded target statuses", async () => {
    const service = FetchUrlContentRepository.getFetchUrlService();
    let attempts = 0;
    const result = await service.fetchRawHtml(
      "https://example.test",
      proxyResponse(() =>
        Response.json({
          data: "success",
          solution: {
            response: "Saved fixture body",
            verified: true,
            statusCode: ++attempts === 1 ? undefined : "200",
          },
        }),
      ),
    );

    expect(result).toMatchObject({
      ok: false,
      failureStage: "proxy-body",
      invalidTargetStatusShape: "numeric-string",
      scraperAttempts: [
        { mode: "browser", invalidTargetStatusShape: "missing" },
        { mode: "request", invalidTargetStatusShape: "numeric-string" },
      ],
    });
    expect(JSON.stringify(result)).not.toContain("Saved fixture body");
  });

  it("retains the proxy HTTP status and reported target status", async () => {
    const service = FetchUrlContentRepository.getFetchUrlService();
    const result = await service.fetchRawHtml(
      "https://example.test",
      proxyResponse(() =>
        Response.json(
          { status: "success", solution: { statusCode: 407, verified: false } },
          { status: 500 },
        ),
      ),
    );

    expect(result).toMatchObject({
      ok: false,
      upstreamStatus: 500,
      targetStatusCode: 407,
      solutionVerified: false,
      proxyBodyRead: "complete",
      failureStage: "proxy-status",
    });
  });

  it("keeps the failed stage evidence when the next mode succeeds", async () => {
    let calls = 0;
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(() =>
          ++calls === 1
            ? Response.json(
                { solution: { statusCode: 407, verified: false } },
                { status: 500 },
              )
            : Response.json({
                solution: {
                  statusCode: 200,
                  response: "fixture",
                  currentUrl: "https://example.test",
                },
              }),
        ),
      );
    expect(result.ok).toBe(true);
    expect(result.scraperAttempts?.[0]).toMatchObject({
      mode: "browser",
      targetStatusCode: 407,
      solutionVerified: false,
      proxyBodyRead: "complete",
      headersMs: expect.any(Number),
      bodyMs: expect.any(Number),
    });
  });

  it("recovers a missing target response once in plain-request mode", async () => {
    const bodies: string[] = [];
    const signals: Array<AbortSignal | null | undefined> = [];
    const fetchImpl = Object.assign(
      async (
        ...[, init]: [input: RequestInfo | URL, init?: RequestInit]
      ): Promise<Response> => {
        bodies.push(typeof init?.body === "string" ? init.body : "");
        signals.push(init?.signal);
        return bodies.length === 1
          ? Response.json(
              {
                solution: { verified: false, ipInfo: { city: "fixture-city" } },
              },
              { status: 500 },
            )
          : Response.json({
              solution: {
                statusCode: 200,
                currentUrl: "https://example.test",
                response: "fixture page",
              },
              timeElapsed: 11,
            });
      },
      { preconnect: fetch.preconnect },
    );
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        fetchImpl,
      );
    expect(result).toMatchObject({ ok: true, data: { html: "fixture page" } });
    expect(bodies).toHaveLength(2);
    expect(bodies[0]).not.toContain("requestType");
    expect(bodies[1]).toContain('"requestType":"request"');
    // Each mode runs under its own deadline.
    expect(signals[1]).not.toBe(signals[0]);
    expect(result.scraperAttempts?.map((a) => [a.mode, a.ok])).toEqual([
      ["browser", false],
      ["request", true],
    ]);
  });

  it.each([
    { upstreamStatus: 500, failureStage: "proxy-status" },
    { upstreamStatus: 200, failureStage: "proxy-result" },
  ])(
    "recovers an unverified target 405 from Scrappey HTTP $upstreamStatus",
    async ({ upstreamStatus, failureStage }) => {
      let attempts = 0;
      const result =
        await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
          "https://example.test",
          proxyResponse(() =>
            ++attempts === 1
              ? Response.json(
                  {
                    data: "error",
                    error: "CODE-0021 fixture provider details",
                    solution: { statusCode: 405, verified: false },
                  },
                  { status: upstreamStatus },
                )
              : Response.json({
                  data: "success",
                  solution: {
                    statusCode: 200,
                    response: "fixture page",
                    currentUrl: "https://example.test",
                    verified: true,
                  },
                }),
          ),
        );
      expect(result).toMatchObject({
        ok: true,
        data: { html: "fixture page", statusCode: 200 },
        scraperAttempts: [
          {
            mode: "browser",
            ok: false,
            upstreamStatus,
            targetStatusCode: 405,
            failureStage,
            solutionVerified: false,
            proxyErrorCode: "CODE-0021",
          },
          { mode: "request", ok: true },
        ],
      });
    },
  );

  it("reports the rejected schema field when a verified scraper response has no target status", async () => {
    let attempts = 0;
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(() => {
          attempts++;
          return Response.json({
            data: "success",
            solution: {
              verified: true,
              response: "fixture page",
              ...(attempts === 2 ? { statusCode: 200 } : {}),
            },
          });
        }),
      );
    expect(result).toMatchObject({
      ok: true,
      data: { html: "fixture page", statusCode: 200 },
      scraperAttempts: [
        {
          mode: "browser",
          ok: false,
          failureStage: "proxy-body",
          proxyPageIssues: ["solution.statusCode"],
        },
        { mode: "request", ok: true },
      ],
    });
  });

  it("keeps the separate scraper request IDs and envelope statuses after a proxy refusal", async () => {
    let attempts = 0;
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(() => {
          attempts++;
          return Response.json(
            {
              status: "failed",
              solution: {
                verified: false,
                ...(attempts === 1 ? { statusCode: 407 } : {}),
              },
            },
            { status: 500, headers: { "x-request-id": `scrape-${attempts}` } },
          );
        }),
      );
    expect(result.scraperAttempts).toMatchObject([
      {
        mode: "browser",
        proxyRequestId: "scrape-1",
        proxyBodyStatus: "failed",
        targetStatusCode: 407,
      },
      {
        mode: "request",
        proxyRequestId: "scrape-2",
        proxyBodyStatus: "failed",
        solutionVerified: false,
      },
    ]);
  });

  it("retries an HTTP 200 Scrappey failure and correlates both provider sessions", async () => {
    const failedSession = "a38acee2-c175-40ef-a2e8-26c886b1e1b2";
    const servedSession = "c31d8154-0d23-4f49-b5d7-99b1d109865b";
    let calls = 0;
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test/page",
        proxyResponse(() => {
          calls++;
          return calls === 1
            ? Response.json(
                {
                  data: "error",
                  error: "CODE-0010 fixture provider details",
                  session: failedSession,
                  timeElapsed: 4100,
                  solution: {
                    verified: false,
                    statusCode: 200,
                    response: "<p>fixture verification page</p>",
                  },
                },
                { headers: { "cf-ray": "947fb8313e8fd6db-IAD" } },
              )
            : Response.json({
                data: "success",
                session: servedSession,
                timeElapsed: 800,
                solution: {
                  verified: true,
                  statusCode: 200,
                  response: "<p>fixture page</p>",
                },
              });
        }),
      );
    expect(result).toMatchObject({
      ok: true,
      data: {
        currentUrl: "https://example.test/page",
        html: "<p>fixture page</p>",
      },
    });
    expect(result.scraperAttempts).toMatchObject([
      {
        mode: "browser",
        ok: false,
        startedAt: expect.any(String),
        upstreamStatus: 200,
        failureStage: "proxy-result",
        proxyEdgeRequestId: "947fb8313e8fd6db-IAD",
        proxySessionId: failedSession,
        proxyBodyStatus: "error",
        proxyErrorCode: "CODE-0010",
        proxyReportedElapsedMs: 4100,
        solutionVerified: false,
      },
      {
        mode: "request",
        ok: true,
        startedAt: expect.any(String),
        upstreamStatus: 200,
        proxySessionId: servedSession,
        proxyBodyStatus: "success",
        proxyReportedElapsedMs: 800,
      },
    ]);
    const phases = JSON.stringify(result.scraperAttempts);
    expect(phases).not.toContain("fixture provider details");
    expect(phases).not.toContain("fixture verification page");
  });

  it("keeps a Bun socket code when no scraper headers arrived", async () => {
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        Object.assign(
          () =>
            Promise.reject(
              Object.assign(
                new Error(
                  "connection reset: https://example.test/?key=fixture",
                ),
                {
                  code: "ECONNRESET",
                  syscall: "read",
                },
              ),
            ),
          { preconnect: fetch.preconnect },
        ),
      );
    const transportFailure = {
      failureStage: "proxy-headers",
      transportErrorName: "Error",
      transportCode: "ECONNRESET",
      transportSyscall: "read",
      deadlineFired: false,
    };
    expect(result.scraperAttempts).toMatchObject([
      transportFailure,
      transportFailure,
    ]);
    expect(JSON.stringify(result)).not.toContain("key=fixture");
  });

  it("falls back to plain-request mode when the browser run sends no headers", async () => {
    const bodies: string[] = [];
    const fetchImpl = Object.assign(
      async (
        ...[, init]: [input: RequestInfo | URL, init?: RequestInit]
      ): Promise<Response> => {
        bodies.push(typeof init?.body === "string" ? init.body : "");
        if (bodies.length === 1) {
          return Promise.reject(
            new DOMException("The operation timed out.", "TimeoutError"),
          );
        }
        return Response.json({
          solution: {
            statusCode: 200,
            currentUrl: "https://example.test/repo",
            response: "<p>fixture repo</p>",
          },
          timeElapsed: 900,
        });
      },
      { preconnect: fetch.preconnect },
    );
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test/repo",
        fetchImpl,
      );
    expect(result.ok).toBe(true);
    expect(result.scraperAttempts?.[0]).toMatchObject({
      mode: "browser",
      ok: false,
      failureStage: "proxy-headers",
      transportErrorName: "TimeoutError",
      deadlineFired: false,
    });
    expect(result.scraperAttempts?.[0]?.deadlineAbortMs).toBeUndefined();
    expect(bodies[1]).toContain('"requestType":"request"');
  });

  it("records the deadline delivery and overlapping scraper calls when no headers arrive", async () => {
    const deadline = new AbortController();
    const timeout = spyOn(AbortSignal, "timeout").mockReturnValueOnce(
      deadline.signal,
    );
    const fetchImpl = Object.assign(
      (...[, init]: [input: RequestInfo | URL, init?: RequestInit]) => {
        if (init?.signal === deadline.signal) {
          const { promise, reject } = Promise.withResolvers<Response>();
          deadline.signal.addEventListener(
            "abort",
            () => reject(new DOMException("fixture deadline", "TimeoutError")),
            { once: true },
          );
          return promise;
        }
        return Promise.resolve(
          Response.json({
            data: "success",
            solution: { statusCode: 200, response: "<p>fixture page</p>" },
          }),
        );
      },
      { preconnect: fetch.preconnect },
    );
    const service = FetchUrlContentRepository.getFetchUrlService();
    try {
      const waiting = service.fetchRawHtml(
        "https://example.test/first",
        fetchImpl,
      );
      const overlapping = await service.fetchRawHtml(
        "https://example.test/second",
        fetchImpl,
      );
      deadline.abort();
      const result = await waiting;

      expect(overlapping.scraperAttempts).toMatchObject([
        { ok: true, otherAttemptsAtStart: 1, otherAttemptsAtFinish: 1 },
      ]);
      expect(result.scraperAttempts).toMatchObject([
        {
          ok: false,
          mode: "browser",
          failureStage: "proxy-headers",
          transportErrorName: "TimeoutError",
          deadlineFired: true,
          deadlineAbortMs: expect.any(Number),
          otherAttemptsAtStart: 0,
          otherAttemptsAtFinish: 0,
        },
        { ok: true, mode: "request", otherAttemptsAtStart: 0 },
      ]);
      expect(JSON.stringify(result.scraperAttempts)).not.toContain(
        "fixture deadline",
      );
    } finally {
      deadline.abort();
      timeout.mockRestore();
    }
  });

  it("reports a timeout on both modes as one timeout failure with both phases", async () => {
    const fetchImpl = Object.assign(
      (): Promise<Response> =>
        Promise.reject(
          new DOMException("The operation timed out.", "TimeoutError"),
        ),
      { preconnect: fetch.preconnect },
    );
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test/slow",
        fetchImpl,
      );
    expect(result).toMatchObject({
      ok: false,
      isTimeout: true,
      failureStage: "proxy-headers",
    });
    expect(result.scraperAttempts?.map((a) => a.mode)).toEqual([
      "browser",
      "request",
    ]);
  });

  it.each([521, 522])(
    "rejects target HTTP %i even when request mode returns HTML in a successful proxy response",
    async (targetStatusCode) => {
      let attempts = 0;
      const result =
        await FetchUrlContentRepository.getFetchUrlService().fetchUrl(
          "https://example.test",
          proxyResponse(() => {
            attempts++;
            return attempts === 1
              ? Response.json(
                  { solution: { statusCode: 407 } },
                  { status: 500 },
                )
              : Response.json(
                  {
                    solution: {
                      statusCode: targetStatusCode,
                      response: "<p>Gateway error</p>",
                    },
                  },
                  { headers: { "x-request-id": "request-mode-fixture" } },
                );
          }),
        );

      expect(result).toMatchObject({
        ok: false,
        upstreamStatus: 200,
        targetStatusCode,
        failureStage: "target-status",
        proxyRequestId: "request-mode-fixture",
      });
      expect(result.scraperAttempts).toMatchObject([
        { mode: "browser", ok: false, targetStatusCode: 407 },
        { mode: "request", ok: false, targetStatusCode },
      ]);
    },
  );

  it("records a target 403 as a refusal and skips the second scrape", async () => {
    let attempts = 0;
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(() => {
          attempts++;
          return Response.json({ solution: { statusCode: 403 } });
        }),
      );

    expect(attempts).toBe(1);
    expect(result).toMatchObject({
      ok: false,
      targetStatusCode: 403,
      failureStage: "target-status",
    });
  });

  it.each([
    {
      statusCode: 400,
      verified: true,
      detail: "The site rejected the request",
    },
    {
      statusCode: 401,
      verified: true,
      detail: "Use a public link to the content",
    },
    { statusCode: 403, verified: true, detail: "The site denied access" },
    {
      statusCode: 404,
      verified: true,
      detail: "The site could not find this page",
    },
    {
      statusCode: 405,
      verified: true,
      detail: "The site rejected the GET request",
    },
  ])(
    "explains target HTTP $statusCode (verified: $verified) in the tool response",
    async ({ statusCode, verified, detail }) => {
      const apiKey = agentEnv.SCRAPPEY_API_KEY;
      agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
      const service = FetchUrlContentRepository.getFetchUrlService();
      const fetchUrl = service.fetchUrl.bind(service);
      let scrapes = 0;
      const fixture = proxyResponse(() => {
        scrapes++;
        return Response.json({
          data: "success",
          solution: {
            statusCode,
            verified,
            response: "fixture body",
            currentUrl:
              "https://example.test/private-landing?value=landing-fixture",
          },
        });
      });
      const serviceSpy = spyOn(service, "fetchUrl").mockImplementation((url) =>
        fetchUrl(url, fixture),
      );
      const logger = createEndpointLogger(false, "en-US");
      const reportOutcome = spyOn(logger, "info").mockImplementation(
        () => undefined,
      );
      const reportError = spyOn(logger, "error").mockImplementation(
        () => undefined,
      );
      const { t } = scopedTranslation.scopedT("en-US");
      try {
        const result = await FetchUrlContentRepository.fetchUrl(
          `https://example.test/${crypto.randomUUID()}/private-request?value=request-fixture`,
          undefined,
          logger,
          t,
          rootlessToolExecutionContext(),
        );

        expect(result).toMatchObject({
          success: true,
          isErrorResponse: true,
          data: {
            message: expect.stringContaining(detail),
            statusCode,
            content: "",
          },
        });
        expect(reportError).not.toHaveBeenCalled();
        expect(reportOutcome).toHaveBeenCalledWith(
          "[Fetch URL] Site returned a refusal",
          expect.objectContaining({
            failureStage: "target-status",
            upstreamStatus: 200,
            targetStatusCode: statusCode,
            solutionVerified: verified,
            requestedPathTag: expect.stringMatching(/^[0-9a-f]{16}$/),
            scrapeCallerContext: {
              hasAssistantTurn: false,
              hasToolMessage: false,
              assistantTurnTag: null,
              toolMessageTag: null,
              headless: true,
              relayReceiver: false,
              subAgent: false,
            },
            phases: [
              expect.objectContaining({
                targetUrlEvidence: verified
                  ? {
                      reportedRelation: "different-path",
                      requestedPathDepth: 2,
                      requestedPathTag: expect.stringMatching(/^[0-9a-f]{16}$/),
                      requestedHasQuery: true,
                    }
                  : undefined,
              }),
            ],
          }),
        );
        const recordedOutcome = JSON.stringify(reportOutcome.mock.calls);
        expect(recordedOutcome).not.toContain("private-request");
        expect(recordedOutcome).not.toContain("private-landing");
        expect(recordedOutcome).not.toContain("request-fixture");
        expect(recordedOutcome).not.toContain("landing-fixture");
        expect(scrapes).toBe(1);
      } finally {
        reportOutcome.mockRestore();
        reportError.mockRestore();
        serviceSpy.mockRestore();
        agentEnv.SCRAPPEY_API_KEY = apiKey;
      }
    },
  );

  it.each([
    { statusCode: 404, detail: "could not find this page" },
    { statusCode: 500, detail: "Try another source or retry later" },
    { statusCode: 503, detail: "Try another source or retry later" },
    { statusCode: 502, detail: "Try another source or retry later" },
    { statusCode: 504, detail: "Try another source or retry later" },
    { statusCode: 451, detail: "Try another source or retry later" },
    { statusCode: 565, detail: "Try another source or retry later" },
    { statusCode: 522, detail: "timed out" },
    { statusCode: 404, detail: "could not find this page", proxyAuth: true },
    { statusCode: 429, detail: "Try another source or retry later", proxyAuth: true },
  ])(
    "returns a verified fallback $statusCode and still reports the browser failure",
    async ({ detail, statusCode, proxyAuth }) => {
      const apiKey = agentEnv.SCRAPPEY_API_KEY;
      agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
      const service = FetchUrlContentRepository.getFetchUrlService();
      const fetchUrl = service.fetchUrl.bind(service);
      let attempts = 0;
      const fixture: typeof fetch = Object.assign(
        async () => {
          if (++attempts === 1) {
            if (proxyAuth) {
              return Response.json(
                {
                  data: "error",
                  error: "CODE-0059",
                  solution: { verified: false, statusCode: 407 },
                },
                { status: 500 },
              );
            }
            return Promise.reject(
              new DOMException("Fixture deadline", "TimeoutError"),
            );
          }
          return Response.json({
            data: "success",
            solution: {
              verified: true,
              statusCode,
              currentUrl: "https://example.test/redirected",
            },
          });
        },
        { preconnect: fetch.preconnect },
      );
      const scrape = spyOn(service, "fetchUrl").mockImplementation((url) =>
        fetchUrl(url, fixture),
      );
      const logger = createEndpointLogger(false, "en-US");
      const info = spyOn(logger, "info").mockImplementation(() => undefined);
      const error = spyOn(logger, "error").mockImplementation(() => undefined);
      const { t } = scopedTranslation.scopedT("en-US");
      const url = `https://example.test/${crypto.randomUUID()}`;
      const failureStage = proxyAuth ? "proxy-status" : "proxy-headers";
      try {
        const result = await FetchUrlContentRepository.fetchUrl(
          url,
          undefined,
          logger,
          t,
          rootlessToolExecutionContext(),
        );
        expect(result).toMatchObject({
          success: true,
          isErrorResponse: true,
          data: {
            fetchedUrl: url,
            statusCode,
            content: "",
            message: expect.stringContaining(detail),
          },
        });
        expect(info).toHaveBeenCalledWith(
          "[Fetch URL] Site returned a refusal",
          expect.objectContaining({
            phases: [
              expect.objectContaining({
                mode: "browser",
                failureStage,
              }),
              expect.objectContaining({
                mode: "request",
                failureStage: "target-status",
              }),
            ],
          }),
        );
        expect(error).toHaveBeenCalledTimes(1);
        expect(error).toHaveBeenCalledWith(
          "Fetch URL error",
          expect.objectContaining({
            scraperMode: "browser",
            failureStage,
            failureKind: proxyAuth ? "proxy-authentication" : "deadline",
            isTimeout: !proxyAuth,
            siteRefusal: { statusCode },
            ...(proxyAuth ? { targetStatusCode: 407, upstreamStatus: 500 } : {}),
          }),
        );
      } finally {
        error.mockRestore();
        info.mockRestore();
        scrape.mockRestore();
        agentEnv.SCRAPPEY_API_KEY = apiKey;
      }
    },
  );

  it.each([
    { fallback: "timeout", expectedStatus: 503 },
    { fallback: "proxy-outage", expectedStatus: 503 },
    { fallback: "scraper-quota", expectedStatus: undefined },
  ])(
    "retains a verified browser response when fallback ends in $fallback",
    async ({ fallback, expectedStatus }) => {
      const apiKey = agentEnv.SCRAPPEY_API_KEY;
      agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
      const service = FetchUrlContentRepository.getFetchUrlService();
      const fetchUrl = service.fetchUrl.bind(service);
      let attempts = 0;
      const fixture: typeof fetch = Object.assign(
        async () => {
          if (++attempts === 1) {
            return Response.json({
              data: "success",
              solution: { verified: true, statusCode: 503 },
            });
          }
          if (fallback === "timeout") {
            return Promise.reject(new DOMException("Fixture deadline", "TimeoutError"));
          }
          return Response.json(
            { data: "error", error: "CODE-0031" },
            { status: fallback === "proxy-outage" ? 500 : 429 },
          );
        },
        { preconnect: fetch.preconnect },
      );
      const scrape = spyOn(service, "fetchUrl").mockImplementation((url) => fetchUrl(url, fixture));
      const logger = createEndpointLogger(false, "en-US");
      const report = spyOn(logger, "error").mockImplementation(() => undefined);
      const { t } = scopedTranslation.scopedT("en-US");
      try {
        const result = await FetchUrlContentRepository.fetchUrl(
          `https://example.test/${crypto.randomUUID()}`,
          undefined,
          logger,
          t,
          rootlessToolExecutionContext(),
        );
        if (expectedStatus === undefined) {
          expect(result).toMatchObject({
            success: false,
            errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
          });
        } else {
          expect(result).toMatchObject({
            success: true,
            isErrorResponse: true,
            data: { statusCode: expectedStatus, content: "" },
          });
        }
        expect(attempts).toBe(2);
        expect(report).toHaveBeenCalledWith(
          "Fetch URL error",
          expect.objectContaining({
            ...(expectedStatus === undefined
              ? {}
              : { siteRefusal: { statusCode: expectedStatus } }),
            phases: [
              expect.objectContaining({
                mode: "browser",
                solutionVerified: true,
                targetStatusCode: 503,
              }),
              expect.objectContaining({
                mode: "request",
                failureStage: fallback === "timeout" ? "proxy-headers" : "proxy-status",
              }),
            ],
          }),
        );
      } finally {
        report.mockRestore();
        scrape.mockRestore();
        agentEnv.SCRAPPEY_API_KEY = apiKey;
      }
    },
  );

  it("shows a scraper outage after both modes fail and keeps the proxy details in the log", async () => {
    const apiKey = agentEnv.SCRAPPEY_API_KEY;
    agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
    const service = FetchUrlContentRepository.getFetchUrlService();
    const fetchUrl = service.fetchUrl.bind(service);
    const browserSession = "11111111-1111-4111-8111-111111111111";
    const requestSession = "22222222-2222-4222-8222-222222222222";
    let attempts = 0;
    const fixture = proxyResponse(() => {
      attempts++;
      return Response.json(
        {
          data: "error",
          error: attempts === 1 ? "CODE-0059" : "CODE-0031",
          session: attempts === 1 ? browserSession : requestSession,
          solution: {
            verified: false,
            ...(attempts === 1 ? { statusCode: 407 } : {}),
          },
        },
        { status: 500 },
      );
    });
    const scrape = spyOn(service, "fetchUrl").mockImplementation((url) =>
      fetchUrl(url, fixture),
    );
    const logger = createEndpointLogger(false, "en-US");
    const reportError = spyOn(logger, "error").mockImplementation(
      () => undefined,
    );
    const { t } = scopedTranslation.scopedT("en-US");
    try {
      const result = await FetchUrlContentRepository.fetchUrl(
        `https://example.test/${crypto.randomUUID()}`,
        undefined,
        logger,
        t,
        rootlessToolExecutionContext(),
      );
      expect(result).toMatchObject({
        success: false,
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        message:
          "The service could not fetch this page. Try again later or use another source.",
      });
      expect(attempts).toBe(2);
      expect(reportError).toHaveBeenCalledWith(
        "Fetch URL error",
        expect.objectContaining({
          failureStage: "proxy-status",
          failureKind: "http-500-CODE-0031",
          upstreamStatus: 500,
          phases: [
            expect.objectContaining({
              mode: "browser",
              proxyErrorCode: "CODE-0059",
              proxySessionId: browserSession,
              targetStatusCode: 407,
              solutionVerified: false,
              upstreamStatus: 500,
            }),
            expect.objectContaining({
              mode: "request",
              proxyErrorCode: "CODE-0031",
              proxySessionId: requestSession,
              solutionVerified: false,
              upstreamStatus: 500,
            }),
          ],
        }),
      );
    } finally {
      reportError.mockRestore();
      scrape.mockRestore();
      agentEnv.SCRAPPEY_API_KEY = apiKey;
    }
  });

  it.each([
    ["Target host DNS lookup failed: net::ERR_NAME_NOT_RESOLVED", "dns", "could not be resolved"],
    ["Target server TLS handshake failed", "tls", "secure connection"],
    ["Target connection reset (ECONNRESET)", "reset", "was reset"],
    ["Target site timed out", "timeout", "timed out"],
    ["CODE-0024: Proxy timeout", "proxy", "The service could not fetch"],
  ])(
    "routes a saved supplier outcome %s to the appropriate result",
    async (reason, kind, message) => {
      const apiKey = agentEnv.SCRAPPEY_API_KEY;
      agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
      const service = FetchUrlContentRepository.getFetchUrlService();
      const fetchUrl = service.fetchUrl.bind(service);
      const fixture = proxyResponse(() =>
        Response.json({
          data: "error",
          error: reason,
          solution: { verified: false },
        }),
      );
      const scrape = spyOn(service, "fetchUrl").mockImplementation((url) => fetchUrl(url, fixture));
      const logger = createEndpointLogger(false, "en-US");
      const error = spyOn(logger, "error").mockImplementation(() => undefined);
      const info = spyOn(logger, "info").mockImplementation(() => undefined);
      const { t } = scopedTranslation.scopedT("en-US");
      try {
        const result = await FetchUrlContentRepository.fetchUrl(
          `https://example.test/${crypto.randomUUID()}`,
          undefined,
          logger,
          t,
          rootlessToolExecutionContext(),
        );
        if (kind === "proxy") {
          expect(result).toMatchObject({
            success: false,
            message: expect.stringContaining(message),
          });
          expect(error).toHaveBeenCalledWith(
            "Fetch URL error",
            expect.objectContaining({
              failureStage: "proxy-result",
              failureKind: "CODE-0024",
              attemptCount: 2,
            }),
          );
          expect(info).not.toHaveBeenCalled();
        } else {
          expect(result).toMatchObject({
            success: true,
            isErrorResponse: true,
            data: {
              content: "",
              message: expect.stringContaining(message),
            },
          });
          expect(error).not.toHaveBeenCalled();
          expect(info).toHaveBeenCalledWith(
            "[Fetch URL] Site returned a refusal",
            expect.objectContaining({
              failureStage: "target-network",
              failureKind: kind,
              attemptCount: 2,
            }),
          );
        }
      } finally {
        error.mockRestore();
        info.mockRestore();
        scrape.mockRestore();
        agentEnv.SCRAPPEY_API_KEY = apiKey;
      }
    },
  );

  it("correlates a scraper header timeout and a later recovery by path", async () => {
    const apiKey = agentEnv.SCRAPPEY_API_KEY;
    agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
    const service = FetchUrlContentRepository.getFetchUrlService();
    const failedAttempt = {
      mode: "browser",
      ok: false,
      failureStage: "proxy-headers",
      startedAt: "2026-12-01T22:12:00.000Z",
      elapsedMs: 50_002,
      deadlineMs: 50_000,
      deadlineFired: true,
    } satisfies ScrapeAttempt;
    const scrape = spyOn(service, "fetchUrl")
      .mockResolvedValueOnce({
        ok: false,
        error: "Scrappey request timed out",
        isTimeout: true,
        failureStage: "proxy-headers",
        scraperAttempts: [failedAttempt],
      })
      .mockResolvedValueOnce({
        ok: true,
        data: {
          url: "https://example.test/fixture-recovery",
          content: "fixture body",
          statusCode: 200,
          timeElapsed: 50,
          timestamp: 0,
        },
        scraperAttempts: [failedAttempt],
      });
    const logger = createEndpointLogger(false, "en-US");
    const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
    const error = spyOn(logger, "error").mockImplementation(() => undefined);
    const { t } = scopedTranslation.scopedT("en-US");
    const context = rootlessToolExecutionContext();
    context.aiMessageId = "fixture-assistant-turn";
    context.currentToolMessageId = "fixture-first-tool";
    try {
      await FetchUrlContentRepository.fetchUrl(
        "https://example.test/fixture-recovery?value=first-fixture",
        undefined,
        logger,
        t,
        context,
      );
      context.currentToolMessageId = "fixture-second-tool";
      await FetchUrlContentRepository.fetchUrl(
        "https://example.test/fixture-recovery?value=second-fixture",
        undefined,
        logger,
        t,
        context,
      );
      const requestedPathTag = "c5f91a7eb82428c9";
      expect(error.mock.calls).toEqual([
        [
          "Fetch URL error",
          expect.objectContaining({
            requestedPathTag,
            scrapeCallerContext: expect.objectContaining({
              assistantTurnTag: expect.stringMatching(/^[0-9a-f]{16}$/),
              toolMessageTag: expect.stringMatching(/^[0-9a-f]{16}$/),
            }),
          }),
        ],
      ]);
      expect(warn.mock.calls).toEqual([
        [
          "Fetch URL recovered via scraper request mode",
          expect.objectContaining({ requestedPathTag, failureKind: "deadline" }),
        ],
      ]);
      const evidence = JSON.stringify([...warn.mock.calls, ...error.mock.calls]);
      expect(evidence).not.toContain("fixture-recovery");
      expect(evidence).not.toContain("first-fixture");
      expect(evidence).not.toContain("second-fixture");
      expect(evidence).not.toContain(context.aiMessageId);
      expect(evidence).not.toContain(context.currentToolMessageId);
    } finally {
      warn.mockRestore();
      error.mockRestore();
      scrape.mockRestore();
      agentEnv.SCRAPPEY_API_KEY = apiKey;
    }
  });

  it("reports conversion failure after a verified scraper response", async () => {
    const apiKey = agentEnv.SCRAPPEY_API_KEY;
    agentEnv.SCRAPPEY_API_KEY = "local-proxy-fixture";
    const html = "<p>Private fixture page text</p>";
    const target = `https://example.test/${crypto.randomUUID()}`;
    const service = FetchUrlContentRepository.getFetchUrlService();
    const fetchUrl = service.fetchUrl.bind(service);
    const fixture = proxyResponse(() =>
      Response.json({
        data: "success",
        solution: { response: html, verified: true, statusCode: 200 },
      }),
    );
    const scrape = spyOn(service, "fetchUrl").mockImplementation((url) =>
      fetchUrl(url, fixture),
    );
    const convert = spyOn(htmlConversion, "convertHtmlInWorker").mockResolvedValue({
      ok: false,
      conversionStatus: "worker-failed",
      error: "Failed to convert fetched HTML to Markdown",
    });
    const logger = createEndpointLogger(false, "en-US");
    const report = spyOn(logger, "error").mockImplementation(() => undefined);
    const { t } = scopedTranslation.scopedT("en-US");
    try {
      const result = await FetchUrlContentRepository.fetchUrl(
        target,
        undefined,
        logger,
        t,
        rootlessToolExecutionContext(),
      );
      expect(result).toMatchObject({
        success: false,
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
      expect(convert).toHaveBeenCalledWith(html, target);
      expect(report).toHaveBeenCalledWith(
        "Fetch URL error",
        expect.objectContaining({
          htmlConversionDetail: {
            elapsedMs: expect.any(Number),
            inputChars: html.length,
            status: "worker-failed",
          },
          phases: [
            expect.objectContaining({
              ok: true,
              solutionVerified: true,
              targetStatusCode: 200,
            }),
          ],
        }),
      );
      expect(JSON.stringify(report.mock.calls)).not.toContain(html);
    } finally {
      report.mockRestore();
      convert.mockRestore();
      scrape.mockRestore();
      agentEnv.SCRAPPEY_API_KEY = apiKey;
    }
  });

  it("retains HTTP error HTML for raw page classifiers", async () => {
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(() =>
          Response.json({
            data: "error",
            solution: {
              verified: false,
              currentUrl: "https://example.test",
              response: "<p>Forbidden</p>",
              statusCode: 403,
            },
          }),
        ),
      );

    expect(result).toMatchObject({
      ok: true,
      data: { html: "<p>Forbidden</p>", statusCode: 403 },
    });
  });

  it("does not re-send a target refusal or our own key/quota failure", () => {
    expect(
      shouldRetryScrapeMode({ upstreamStatus: 500, targetStatusCode: 404 }),
    ).toBe(false);
    expect(
      shouldRetryScrapeMode({ upstreamStatus: 500, targetStatusCode: 429 }),
    ).toBe(false);
    expect(
      shouldRetryScrapeMode({
        upstreamStatus: 429,
        targetStatusCode: 405,
        solutionVerified: false,
      }),
    ).toBe(false);
    expect(shouldRetryScrapeMode({ upstreamStatus: 401 })).toBe(false);
    expect(shouldRetryScrapeMode({ upstreamStatus: 402 })).toBe(false);
    expect(shouldRetryScrapeMode({ upstreamStatus: 429 })).toBe(false);
    expect(
      shouldRetryScrapeMode({ upstreamStatus: 400, isCallerError: true }),
    ).toBe(false);
    expect(shouldRetryScrapeMode({})).toBe(true);
    expect(
      shouldRetryScrapeMode({ upstreamStatus: 500, targetStatusCode: 407 }),
    ).toBe(true);
    expect(
      shouldRetryScrapeMode({ upstreamStatus: 500, targetStatusCode: 307 }),
    ).toBe(true);
    expect(shouldRetryScrapeMode({ upstreamStatus: 502 })).toBe(true);
    expect(shouldRetryScrapeMode({ upstreamStatus: 200 })).toBe(true);
  });

  it("reports a repeated unverified scrape without copying upstream location data", async () => {
    let attempts = 0;
    const fetchImpl = Object.assign(
      async () => {
        attempts++;
        return Response.json(
          { solution: { verified: false, ipInfo: { city: "fixture-city" } } },
          { status: 500 },
        );
      },
      { preconnect: fetch.preconnect },
    );
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        fetchImpl,
      );
    expect(attempts).toBe(2);
    expect(result).toMatchObject({
      ok: false,
      upstreamStatus: 500,
      solutionVerified: false,
    });
    expect(JSON.stringify(result)).toContain("No target HTTP status reported");
    expect(JSON.stringify(result)).not.toContain("fixture-city");
  });

  it("records bounded framing evidence when reading the proxy body fails", async () => {
    let attempts = 0;
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(
          () =>
            new Response(
              new ReadableStream({
                start(controller): void {
                  controller.error(new Error("fixture body stream reset"));
                },
              }),
              {
                status: 502,
                headers: ++attempts === 1
                  ? { "content-length": "32768", "content-encoding": "GZip" }
                  : { "content-length": "429e3", "content-encoding": "private-fixture" },
              },
            ),
        ),
      );

    expect(result).toMatchObject({
      ok: false,
      upstreamStatus: 502,
      proxyBodyRead: "stream-error",
      proxyBodyEncoding: "other",
      failureStage: "proxy-status",
      scraperAttempts: [
        { mode: "browser", proxyBodyDeclaredBytes: 32_768, proxyBodyEncoding: "gzip" },
        { mode: "request", proxyBodyDeclaredBytes: undefined, proxyBodyEncoding: "other" },
      ],
    });
    expect(JSON.stringify(result)).not.toContain("private-fixture");
  });

  it("retains scraper correlation headers when a successful response cannot be parsed", async () => {
    const result =
      await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
        "https://example.test",
        proxyResponse(
          () =>
            new Response("{", {
              headers: { "x-request-id": "fixture-incomplete-json" },
            }),
        ),
      );

    expect(result).toMatchObject({
      ok: false,
      upstreamStatus: 200,
      proxyRequestId: "fixture-incomplete-json",
      proxyBodyRead: "invalid-json",
      failureStage: "proxy-body",
    });
  });
});
