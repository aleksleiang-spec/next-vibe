import { expect, it, spyOn } from "bun:test";

import { getStorageAdapter } from "../chat/storage";
import { selectFetchUrlContent } from "./content-preview";
import { FetchUrlContentRepository } from "./repository";

it("keeps a query miss within the response budget", () => {
  const page = "paragraph from the saved page\n\n".repeat(165_000);
  const result = selectFetchUrlContent(page, "absent phrase");
  expect(result.content).toHaveLength(12_000);
  expect(result.truncated).toBe(true);
  expect(result.truncatedNote).toContain("No sections matched");
  expect(result.truncatedNote).toContain("middle section");
  expect(selectFetchUrlContent("small page", "absent phrase")).toMatchObject({
    content: "small page",
    truncated: false,
  });
});

it("returns a bounded excerpt containing the match in an oversized paragraph", () => {
  const page = `${"a".repeat(15_000)}needle${"b".repeat(15_000)}`;
  const result = selectFetchUrlContent(page, "needle");
  expect(result.content).toHaveLength(12_000);
  expect(result.content).toContain("needle");
  expect(result.truncated).toBe(true);
});

it("separates the scraper HTTP failure from its reported target status", async () => {
  const fetch = spyOn(globalThis, "fetch").mockImplementation(
    Object.assign(
      async () =>
        Response.json(
          {
            status: "success",
            solution: { statusCode: 429, verified: false, response: "fixture body" },
          },
          { status: 500 },
        ),
      { preconnect: globalThis.fetch.preconnect },
    ),
  );
  try {
    const result = await FetchUrlContentRepository.getFetchUrlService().fetchRawHtml(
      "https://example.test/item",
      globalThis.fetch,
    );
    expect(result).toMatchObject({
      ok: false,
      failureStage: "proxy-status",
      upstreamStatus: 500,
      proxyBodyStatus: "success",
      targetStatusCode: 429,
      solutionVerified: false,
      deadlineFired: false,
    });
    expect(result.scraperAttempts).toHaveLength(2);
  } finally {
    fetch.mockRestore();
  }
});

it("continues to Scrappey when an optional cache lookup does not finish", async () => {
  const listCacheFiles = spyOn(
    getStorageAdapter(),
    "listFilesByThread",
  ).mockImplementation(
    () => new Promise<never>(() => {
      // The fixture lookup stays open until the scrape bypasses it.
    }),
  );
  const scraper = spyOn(globalThis, "fetch").mockResolvedValue(
    Response.json({
      solution: { statusCode: 405, verified: true },
    }),
  );
  try {
    const result = await FetchUrlContentRepository.getFetchUrlService().fetchUrl(
      "https://example.test/item",
      globalThis.fetch,
    );
    expect(result).toMatchObject({
      ok: false,
      targetStatusCode: 405,
      cacheLookup: {
        outcome: "deadline",
        elapsedMs: expect.any(Number),
        source: "storage",
        phase: "prefix-list",
      },
      scraperAttempts: [{ mode: "browser", failureStage: "target-status" }],
    });
    expect(listCacheFiles.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);
    expect(listCacheFiles.mock.calls[0]?.[1]?.uploadedAfter).toBeInstanceOf(Date);
    expect(scraper).toHaveBeenCalledTimes(1);
  } finally {
    listCacheFiles.mockRestore();
    scraper.mockRestore();
  }
});

it("distinguishes a cache read failure from an ordinary miss", async () => {
  const listCacheFiles = spyOn(
    getStorageAdapter(),
    "listFilesByThread",
  ).mockRejectedValue(new Error("storage fixture unavailable"));
  const scraper = spyOn(globalThis, "fetch").mockResolvedValue(
    Response.json({ solution: { statusCode: 404, verified: true } }),
  );
  try {
    const result = await FetchUrlContentRepository.getFetchUrlService().fetchUrl(
      "https://example.test/item",
      globalThis.fetch,
    );
    expect(result).toMatchObject({
      ok: false,
      targetStatusCode: 404,
      cacheLookup: { outcome: "read-failed" },
    });
    expect(scraper).toHaveBeenCalledTimes(1);
  } finally {
    listCacheFiles.mockRestore();
    scraper.mockRestore();
  }
});
