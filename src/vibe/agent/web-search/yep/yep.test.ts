/**
 * Yep adapter unit tests: request building + response parsing.
 * fetch is mocked, no real calls are made.
 */

import "server-only";

import { describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { WidgetData } from "next-vibe/core/utils/json";
import { createEndpointLogger } from "next-vibe/logger/server";

import { scopedTranslation } from "./i18n";
import { YepSearchRepository } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

function fakeFetch(
  body: WidgetData,
  init: ResponseInit = {},
): {
  impl: typeof globalThis.fetch;
  calls: { url: string; init: RequestInit | undefined }[];
} {
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  const impl: typeof globalThis.fetch = Object.assign(
    (url: string | URL | Request, reqInit?: RequestInit) => {
      calls.push({ url: String(url), init: reqInit });
      return Promise.resolve(
        new Response(JSON.stringify(body), {
          ...init,
        }),
      );
    },
    { preconnect: (): void => undefined },
  );
  return { impl, calls };
}

describe("Yep request building", () => {
  it("builds a limit + select body without any adult filter", () => {
    const body = YepSearchRepository.buildRequestBody("bun runtime", {
      maxResults: 4,
    });
    expect(body.query).toBe("bun runtime");
    expect(body.limit).toBe(4);
    expect(body.select).toContain("highlights");
    expect(body.filter).toBeUndefined();
  });

  it("maps freshness to a publish_time filter", () => {
    const body = YepSearchRepository.buildRequestBody(
      "q",
      { freshness: "past_week" },
      new Date("2026-11-28T12:00:00Z"),
    );
    expect(body.filter).toBe('@publish_time >= "2026-11-21"');
  });

  it("POSTs JSON with a bearer token", async () => {
    const { impl, calls } = fakeFetch({ results: [] });
    await YepSearchRepository.fetchResults(
      "q",
      { maxResults: 2 },
      "secret",
      logger,
      t,
      impl,
    );
    expect(calls[0]?.url).toBe("https://platform.yep.com/api/v1/search");
    expect(calls[0]?.init?.method).toBe("POST");
    expect(JSON.stringify(calls[0]?.init?.headers)).toContain("Bearer secret");
  });
});

describe("Yep response parsing", () => {
  it("normalizes fields, falls back to highlights, skips null urls", async () => {
    const { impl } = fakeFetch({
      results: [
        {
          rank: 1,
          fields: {
            url: "https://a.example/",
            title: "A",
            description: "desc",
            publish_time: "2026-11-01",
            site_name: "Site",
          },
        },
        {
          rank: 2,
          fields: {
            url: "https://b.example/",
            title: null,
            description: null,
            highlights: ["one", "two"],
          },
        },
        { rank: 3, fields: { url: null } },
      ],
    });
    const result = await YepSearchRepository.fetchResults(
      "q",
      {},
      "k",
      logger,
      t,
      impl,
    );
    expect(result.success).toBe(true);
    if (!result.success) {
      return;
    }
    expect(result.data.results).toEqual([
      {
        title: "A",
        url: "https://a.example/",
        snippet: "desc",
        age: "2026-11-01",
        source: "Site",
      },
      {
        title: "https://b.example/",
        url: "https://b.example/",
        snippet: "one ... two",
        age: undefined,
        source: undefined,
      },
    ]);
  });

  it("fails on HTTP 402", async () => {
    const { impl } = fakeFetch({}, { status: 402 });
    const result = await YepSearchRepository.fetchResults(
      "q",
      {},
      "k",
      logger,
      t,
      impl,
    );
    expect(result.success).toBe(false);
  });

  it("reports the rejected field and upstream reference without logging the query", async () => {
    const upstreamRequestId = "104db78d-5ab1-48cb-9767-bf05c6f7e600";
    const query = "private query fixture";
    const { impl } = fakeFetch(
      {
        reason: "malformed_request",
        validation: {
          issues: [
            { path: "/filter", suggestion: query },
            { path: `/${query}` },
          ],
          truncated: false,
        },
      },
      { status: 400, headers: { "x-request-id": upstreamRequestId } },
    );
    const errors = spyOn(logger, "error").mockImplementation(() => undefined);
    try {
      const result = await YepSearchRepository.fetchResults(
        query,
        { freshness: "past_day" },
        "unused-test-key",
        logger,
        t,
        impl,
      );
      expect(result.success).toBe(false);
      expect(errors).toHaveBeenCalledWith(
        "Yep Search API error",
        expect.objectContaining({
          status: 400,
          phases: expect.objectContaining({
            upstreamRequestId,
            reason: "malformed_request",
            validationFields: ["/filter", "other"],
            validationShape: "structured",
            freshness: "past_day",
          }),
        }),
      );
      expect(JSON.stringify(errors.mock.calls)).not.toContain(query);
    } finally {
      errors.mockRestore();
    }
  });

  it("distinguishes a malformed request with no field list from a changed validation envelope", async () => {
    const query = " café\nsecret ";
    const errors = spyOn(logger, "error").mockImplementation(() => undefined);
    try {
      for (const [validation, validationShape] of [
        [undefined, "omitted"],
        [{ issues: [] }, "unrecognized"],
      ]) {
        const { impl } = fakeFetch(
          { reason: "malformed_request", validation },
          { status: 400 },
        );
        const result = await YepSearchRepository.fetchResults(
          query,
          { maxResults: 10 },
          "unused-test-key",
          logger,
          t,
          impl,
        );
        expect(result.success).toBe(false);
        expect(errors).toHaveBeenLastCalledWith(
          "Yep Search API error",
          expect.objectContaining({
            phases: expect.objectContaining({
              reason: "malformed_request",
              validationShape,
              queryUtf8Bytes: Buffer.byteLength(query),
              queryHasOuterWhitespace: true,
              queryHasControlCharacters: true,
            }),
          }),
        );
      }
      expect(JSON.stringify(errors.mock.calls)).not.toContain("secret");
    } finally {
      errors.mockRestore();
    }
  });
});
