import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "bun:test";
import { SEO_LOCALES } from "next-vibe/core/i18n/core/seo-locales";

import { PAGE_CONTENT_REVISIONS } from "@/generated/seo/page-revisions";

import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_PATH,
  INDEXNOW_STREAM_BATCH_SIZE,
  INDEXNOW_STREAM_MAX_URLS_PER_TICK,
} from "./constants";
import {
  chunk,
  expandPathsToSeoUrls,
  fingerprintUrl,
  fingerprintUrls,
  parseFingerprints,
  pendingUrls,
  prioritizePendingUrls,
  serializeFingerprints,
  withContentRevisions,
} from "./diff";
import { checkIndexNowKey } from "./key-check";
import { submitIndexNowUrls } from "./notify";
import { contentRevisionForPath, sitemapPathFromUrl } from "./revisions";

const urls = [
  { url: "https://unbottled.ai/en-US/story", lastmod: null },
  { url: "https://unbottled.ai/de-DE/story", lastmod: null },
  { url: "https://unbottled.ai/en-US/story/blog/a", lastmod: "2026-11-20" },
];

describe("IndexNow key file", () => {
  it("public/<key>.txt holds exactly the key", () => {
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/);
    const file = join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
    expect(readFileSync(file, "utf8").trim()).toBe(INDEXNOW_KEY);
  });
});

describe("IndexNow diff", () => {
  it("submits everything the first time", () => {
    expect(pendingUrls(urls, new Set(), false)).toHaveLength(3);
  });

  it("skips URLs already submitted and is stable across a round trip", () => {
    const stored = serializeFingerprints(urls.map(fingerprintUrl));
    expect(pendingUrls(urls, parseFingerprints(stored), false)).toHaveLength(
      0,
    );
  });

  it("resubmits a URL whose lastmod changed", () => {
    const stored = new Set(urls.map(fingerprintUrl));
    const changed = urls.map((entry, index) =>
      index === 2 ? { ...entry, lastmod: "2026-11-25" } : entry,
    );
    expect(pendingUrls(changed, stored, false).map(({ url }) => url)).toEqual([
      "https://unbottled.ai/en-US/story/blog/a",
    ]);
  });

  it("force resubmits all", () => {
    expect(
      pendingUrls(urls, new Set(urls.map(fingerprintUrl)), true),
    ).toHaveLength(3);
  });

  it("treats malformed state as empty", () => {
    expect(parseFingerprints("not json").size).toBe(0);
    expect(parseFingerprints('{"a":1}').size).toBe(0);
    expect(parseFingerprints(null).size).toBe(0);
  });

  it("batches at the protocol limit", () => {
    const items = [...Array.from({ length: 25_001 }).keys()];
    expect(chunk(items, 10_000).map((batch) => batch.length)).toEqual([
      10_000, 10_000, 5001,
    ]);
  });
});

describe("IndexNow fingerprint slicing", () => {
  const many = Array.from(Array.from({ length: 1234 }).keys(), (index) => ({
    url: `https://unbottled.ai/en-US/page-${index}`,
    lastmod: index % 3 === 0 ? "2026-11-25" : null,
  }));

  it("matches the synchronous fingerprints in order", async () => {
    expect(await fingerprintUrls(many, 250)).toEqual(many.map(fingerprintUrl));
  });

  it("yields while resolving revisions and preserves the sitemap order", async () => {
    let yielded = false;
    const timer = new Promise<void>((resolve) => {
      setImmediate(() => {
        yielded = true;
        resolve();
      });
    });
    const revisions = { "/page-0": "first", "/page-1233": "last" };
    const revised = await withContentRevisions(many, revisions);
    const yieldedBeforeCompletion = yielded;
    await timer;
    expect(yieldedBeforeCompletion).toBe(true);
    expect(revised.map((entry) => entry.url)).toEqual(
      many.map((entry) => entry.url),
    );
    expect(revised[0]?.revision).toBe("first");
    expect(revised.at(-1)?.revision).toBe("last");
  });

  it("yields to the event loop between slices", async () => {
    const timer = new Promise<boolean>((resolve) => {
      setImmediate(() => resolve(true));
    });
    const fingerprints = fingerprintUrls(many, 50);
    expect(await Promise.race([timer, fingerprints.then(() => false)])).toBe(
      true,
    );
    await fingerprints;
  });

  it("reuses precomputed fingerprints in pendingUrls", async () => {
    const fingerprints = await fingerprintUrls(urls, 2);
    const submitted = new Set([fingerprints[0] ?? ""]);
    expect(pendingUrls(urls, submitted, false, fingerprints)).toEqual(
      pendingUrls(urls, submitted, false),
    );
  });
});

function serve(
  handler: (request: Request) => Response,
): ReturnType<typeof Bun.serve> {
  return Bun.serve({ port: 0, fetch: handler });
}

describe("IndexNow key preflight", () => {
  it("passes when the key file answers 200 with the key", async () => {
    const server = serve((request) =>
      new URL(request.url).pathname === INDEXNOW_KEY_PATH
        ? new Response(`${INDEXNOW_KEY}\n`, {
            headers: { "content-type": "text/plain; charset=utf-8" },
          })
        : new Response("missing", { status: 404 }),
    );
    try {
      const result = await checkIndexNowKey(`${server.url.origin}/`);
      expect(result.ok).toBe(true);
      expect(result.status).toBe(200);
      expect(result.keyUrl).toBe(`${server.url.origin}${INDEXNOW_KEY_PATH}`);
    } finally {
      void server.stop(true);
    }
  });

  it("fails on a locale redirect and reports the location", async () => {
    const server = serve(
      () =>
        new Response(null, {
          status: 307,
          headers: { location: `/en-GLOBAL${INDEXNOW_KEY_PATH}` },
        }),
    );
    try {
      const result = await checkIndexNowKey(server.url.origin);
      expect(result.ok).toBe(false);
      expect(result.status).toBe(307);
      expect(result.location).toBe(`/en-GLOBAL${INDEXNOW_KEY_PATH}`);
    } finally {
      void server.stop(true);
    }
  });

  it("fails on a 200 with the wrong body", async () => {
    const server = serve(
      () =>
        new Response("<html></html>", {
          headers: { "content-type": "text/html" },
        }),
    );
    try {
      const result = await checkIndexNowKey(server.url.origin);
      expect(result.ok).toBe(false);
      expect(result.contentType).toBe("text/html");
    } finally {
      void server.stop(true);
    }
  });

  it("fails without throwing when the host is unreachable", async () => {
    const result = await checkIndexNowKey("http://127.0.0.1:1");
    expect(result.ok).toBe(false);
    expect(result.status).toBeNull();
  });
});

describe("IndexNow streaming mode", () => {
  it("reports a pre-response transport failure without retaining the request URL", async () => {
    const server = serve(() => new Response(null, { status: 204 }));
    const endpoint = `${server.url.origin}/indexnow`;
    await server.stop(true);

    const result = await submitIndexNowUrls(
      "unbottled.ai",
      "https://unbottled.ai",
      urls.slice(0, 1),
      endpoint,
    );

    expect(result).toMatchObject({
      ok: false,
      status: null,
      body: "",
      transportFailure: { method: "GET", phase: "response-headers" },
    });
    expect(result.transportFailure?.errorName.length).toBeGreaterThan(0);
    expect(JSON.stringify(result)).not.toContain(INDEXNOW_KEY);
  });

  it("prioritizes dated content before core pages and compare pairs last", () => {
    const input = [
      { url: "https://unbottled.ai/en-GLOBAL/models/compare/a/b", lastmod: null },
      { url: "https://unbottled.ai/en-GLOBAL/story/about-us", lastmod: null },
      {
        url: "https://unbottled.ai/en-GLOBAL/story/blog/older",
        lastmod: "2026-11-10",
      },
      {
        url: "https://unbottled.ai/en-GLOBAL/story/blog/newer",
        lastmod: "2026-11-29",
      },
    ];
    expect(prioritizePendingUrls(input).map(({ url }) => url)).toEqual([
      "https://unbottled.ai/en-GLOBAL/story/blog/newer",
      "https://unbottled.ai/en-GLOBAL/story/blog/older",
      "https://unbottled.ai/en-GLOBAL/story/about-us",
      "https://unbottled.ai/en-GLOBAL/models/compare/a/b",
    ]);
  });

  it("expands locale-less paths across all SEO locales without duplicates", () => {
    const expanded = expandPathsToSeoUrls(
      "https://unbottled.ai/",
      ["/skill/thea", "skill/thea", "/"],
      "2026-11-29",
    );
    expect(expanded.length).toBeGreaterThanOrEqual(8);
    expect(expanded.every((e) => e.lastmod === "2026-11-29")).toBe(true);
    expect(
      expanded.some((e) => e.url === "https://unbottled.ai/en-GLOBAL/skill/thea"),
    ).toBe(true);
    expect(
      expanded.some((e) => e.url === "https://unbottled.ai/de-DE/skill/thea"),
    ).toBe(true);
    expect(new Set(expanded.map((e) => e.url)).size).toBe(expanded.length);
  });

  it("uses single-URL GET for 1 URL and JSON POST for multiple URLs", async () => {
    const seen: { method: string; url: string; body: string }[] = [];
    const server = Bun.serve({
      port: 0,
      async fetch(request) {
        const body = request.method === "POST" ? await request.text() : "";
        seen.push({ method: request.method, url: request.url, body });
        return new Response("ok", { status: 200 });
      },
    });
    try {
      const endpoint = `${server.url.origin}/indexnow`;
      const single = await submitIndexNowUrls(
        "unbottled.ai",
        "https://unbottled.ai",
        [{ url: "https://unbottled.ai/en-GLOBAL/skill/thea", lastmod: null }],
        endpoint,
      );
      expect(single.ok).toBe(true);
      expect(seen[0]?.method).toBe("GET");
      expect(seen[0]?.url).toContain(
        `url=${encodeURIComponent("https://unbottled.ai/en-GLOBAL/skill/thea")}`,
      );
      expect(seen[0]?.url).toContain(`key=${INDEXNOW_KEY}`);

      const multi = await submitIndexNowUrls(
        "unbottled.ai",
        "https://unbottled.ai",
        [
          { url: "https://unbottled.ai/en-GLOBAL/skill/thea", lastmod: null },
          { url: "https://unbottled.ai/de-DE/skill/thea", lastmod: null },
        ],
        endpoint,
      );
      expect(multi.ok).toBe(true);
      expect(seen[1]?.method).toBe("POST");
      expect(JSON.parse(seen[1]?.body ?? "{}")).toMatchObject({
        host: "unbottled.ai",
        key: INDEXNOW_KEY,
        urlList: [
          "https://unbottled.ai/en-GLOBAL/skill/thea",
          "https://unbottled.ai/de-DE/skill/thea",
        ],
      });
    } finally {
      void server.stop(true);
    }
  });

  it("resubmits every SEO locale of a page when its deploy content revision changes", async () => {
    const base = "https://unbottled.ai";
    const before = {
      "/story/dpa": "1111aaaa",
      "/story/uncensored-ai": "2222bbbb",
      "/models/[modelId]": "3333cccc",
    };
    const after = {
      ...before,
      "/story/dpa": "9999ffff",
    };
    const rawUrls = [
      ...expandPathsToSeoUrls(base, ["/story/dpa", "/story/uncensored-ai"]),
      ...expandPathsToSeoUrls(base, ["/models/claude-sonnet-5-5"]),
    ];
    const submittedBefore = new Set(
      (await withContentRevisions(rawUrls, before)).map(fingerprintUrl),
    );
    const pendingAfter = pendingUrls(
      await withContentRevisions(rawUrls, after),
      submittedBefore,
      false,
    );
    expect(pendingAfter).toHaveLength(SEO_LOCALES.length);
    for (const locale of SEO_LOCALES) {
      expect(pendingAfter.map((entry) => entry.url)).toContain(
        `${base}/${locale}/story/dpa`,
      );
    }
    expect(
      pendingAfter.some((entry) => entry.url.includes("/story/uncensored-ai")),
    ).toBe(false);
    expect(
      pendingAfter.some((entry) =>
        entry.url.includes("/models/claude-sonnet-5-5"),
      ),
    ).toBe(false);
  });

  it("aligns streaming batch/tick limits to full SEO locale sets and tracks generated revisions", async () => {
    expect(INDEXNOW_STREAM_BATCH_SIZE % SEO_LOCALES.length).toBe(0);
    expect(INDEXNOW_STREAM_MAX_URLS_PER_TICK % SEO_LOCALES.length).toBe(0);
    expect(PAGE_CONTENT_REVISIONS["/story/dpa"]).toMatch(/^[a-f0-9]{8}$/);
    expect(PAGE_CONTENT_REVISIONS["/story/uncensored-ai-faq"]).toMatch(
      /^[a-f0-9]{8}$/,
    );
    expect(contentRevisionForPath("/models/claude-sonnet-5-5")).toBe(
      PAGE_CONTENT_REVISIONS["/models/[modelId]"] ?? null,
    );
    expect(
      contentRevisionForPath("/models/compare/claude-sonnet-5-5/gpt-6-2-sol"),
    ).toBe(PAGE_CONTENT_REVISIONS["/models/compare/[a]/[b]"] ?? null);
    expect(contentRevisionForPath("/create/image")).toBe(
      PAGE_CONTENT_REVISIONS["/create/[kind]"] ?? null,
    );
    expect(
      sitemapPathFromUrl("https://unbottled.ai/de-DE/story/uncensored-ai-faq"),
    ).toBe("/story/uncensored-ai-faq");
    // Immediate notify paths compute the exact same fingerprint as sitemap reconciliation.
    const immediate = expandPathsToSeoUrls(
      "https://unbottled.ai",
      ["/story/dpa"],
      null,
      PAGE_CONTENT_REVISIONS,
    );
    const reconciled = await withContentRevisions(
      SEO_LOCALES.map((locale) => ({
        url: `https://unbottled.ai/${locale}/story/dpa`,
        lastmod: null,
      })),
    );
    expect(immediate.map(fingerprintUrl)).toEqual(
      reconciled.map(fingerprintUrl),
    );
  });
});
