import { createHash } from "node:crypto";

import { describe, expect, it } from "bun:test";

import {
  readEdgeRequestTimingHeader,
  readEdgeTimingHeader,
  readProxyTimingHeader,
} from "../realtime/core/proxy-timing";
import { attachmentTargetTag } from "./attachment-target";
import {
  recordApplicationScriptFailure,
  recordBrowserTransportFailure,
  routeRenderTransportEvidence,
} from "./browser-transport-evidence";
import { identifyBrowserAutomation } from "./client-context";
import {
  classifyResourceFailure,
  classifyResponseSource,
  describeConnectionTiming,
  describeResourceResponse,
  isApplicationBundlePath,
  resourceSourceKind,
  resourceTiming,
  responseMediaType,
  scriptLocationEvidence,
  transferredResourceAfter,
} from "./resource-diagnostics";

describe("browser failure attribution", () => {
  it("joins only local attachment targets across locales and image loaders", async () => {
    const origin = "https://example.test";
    const file = "/api/en-GLOBAL/vibe/agent/chat/threads/files/thread/image.webp";
    const viaLoader = `/_next/image?url=${encodeURIComponent(file)}&w=640`;
    const server = await attachmentTargetTag(
      `${origin}${file}?download=example`,
      origin,
    );
    expect(server).toBe(
      createHash("sha256").update("thread/image.webp").digest("base64url").slice(0, 12),
    );
    expect(await attachmentTargetTag(viaLoader, origin)).toBe(server);
    expect(
      await attachmentTargetTag(file.replace("en-GLOBAL", "de-DE"), origin),
    ).toBe(server);
    expect(
      await attachmentTargetTag(`https://foreign.test${file}`, origin),
    ).toBeNull();
    expect(
      await attachmentTargetTag(file.replace("image.webp", "other.webp"), origin),
    ).not.toBe(server);
  });

  it("keeps script attribution bounded to public bundle paths and foreign origins", () => {
    const origin = "https://unbottled.ai";
    expect(
      scriptLocationEvidence(
        "https://cdn.test/private.js?token=fixture",
        origin,
      ),
    ).toEqual({
      kind: "cross-origin",
      origin: "https://cdn.test",
      applicationAsset: null,
    });
    expect(
      scriptLocationEvidence(
        "/_next/static/chunks/runtime.js?v=fixture",
        origin,
      ),
    ).toEqual({
      kind: "application-bundle",
      origin: null,
      applicationAsset: "/_next/static/chunks/runtime.js",
    });
    expect(
      scriptLocationEvidence("chrome-extension://fixture/injected.js", origin),
    ).toEqual({ kind: "non-http", origin: null, applicationAsset: null });
    expect(scriptLocationEvidence(null, origin)).toBeNull();
  });

  it("correlates a route render failure with a nearby script and connection failure", () => {
    const script = {
      resource: "/_next/static/chunks/renderer.js",
      edgeRequestId: null,
      responseStatus: 0,
      timingPhase: "response",
    };
    recordApplicationScriptFailure(script, 1_000);
    recordBrowserTransportFailure("http", "fixture-http", 1_040);
    recordBrowserTransportFailure("websocket", "fixture-ws", 1_020);

    expect(routeRenderTransportEvidence(1_100)).toEqual({
      script: { ...script, offsetMs: -100 },
      http: { transport: "http", requestId: "fixture-http", offsetMs: -60 },
      websocket: {
        transport: "websocket",
        requestId: "fixture-ws",
        offsetMs: -80,
      },
    });
    expect(routeRenderTransportEvidence(12_000)).toEqual({
      script: null,
      http: null,
      websocket: null,
    });
  });

  it("identifies cached script MIME mismatches without retaining arbitrary header text", () => {
    expect(responseMediaType("text/html; charset=utf-8")).toBe("html");
    expect(responseMediaType("application/javascript")).toBe("javascript");
    expect(responseMediaType("image/png")).toBe("image");
    expect(responseMediaType("text/private-value")).toBe("other");
    expect(responseMediaType("")).toBeNull();
  });

  it("distinguishes DNS, connection and TLS waits from masked phases", () => {
    expect(
      describeConnectionTiming({
        domainLookupStart: 11,
        domainLookupEnd: 31,
        connectStart: 31,
        secureConnectionStart: 41,
        connectEnd: 91,
      }),
    ).toEqual({ dnsMs: 20, connectMs: 60, tlsMs: 50 });
    expect(
      describeConnectionTiming({
        domainLookupStart: 11,
        domainLookupEnd: 11,
        connectStart: 0,
        secureConnectionStart: 100,
        connectEnd: 90,
      }),
    ).toEqual({ dnsMs: 0, connectMs: null, tlsMs: null });
  });

  it("distinguishes relative markup from resolved and missing resource sources", () => {
    expect(resourceSourceKind("/static/menu.svg")).toBe("root-relative");
    expect(resourceSourceKind("./menu.svg")).toBe("relative");
    expect(resourceSourceKind("//example.test/menu.svg")).toBe(
      "protocol-relative",
    );
    expect(resourceSourceKind("https://example.test/menu.svg")).toBe(
      "absolute",
    );
    expect(resourceSourceKind(" ")).toBe("empty");
    expect(resourceSourceKind(null)).toBe("missing");
  });

  it("keeps Meta crawlers and safety scanners distinct from ordinary browsers", () => {
    expect(
      identifyBrowserAutomation("Mozilla/5.0 meta-externalagent/1.1"),
    ).toBe("meta-crawler");
    expect(identifyBrowserAutomation("facebookexternalhit/1.1")).toBe(
      "meta-crawler",
    );
    expect(identifyBrowserAutomation("Mozilla/5.0 meta-webindexer/1.1")).toBe(
      "meta-crawler",
    );
    expect(identifyBrowserAutomation("Google-Safety")).toBe(
      "google-safety-scanner",
    );
    expect(
      identifyBrowserAutomation(
        "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36 (compatible; Google-Read-Aloud; +https://support.google.com/webmasters/answer/1061943)",
      ),
    ).toBe("other-crawler");
    expect(
      identifyBrowserAutomation(
        "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; HubSpot Crawler; +https://www.hubspot.com/) Chrome/131.0.0.0 Safari/537.36",
      ),
    ).toBe("other-crawler");
    expect(
      identifyBrowserAutomation("Mozilla/5.0 Chrome/143.0 Safari/537.36"),
    ).toBeNull();
  });

  it("preserves HTTP failure evidence even when the response delivered a body", () => {
    expect(classifyResourceFailure(429, 100)).toBe("http-rate-limited");
    expect(classifyResourceFailure(504, 100)).toBe("http-server-error");
    expect(classifyResourceFailure(404, 100)).toBe("http-client-error");
    expect(classifyResourceFailure(200, 100)).toBe("body-received");
  });

  it("recognizes app router bundles regardless of who inserted the DOM node", () => {
    const signupBundle =
      "/_next/static/chunks/app/%5Blocale%5D/user/(auth)/signup/page-cfba2cd259297070.js";
    expect(isApplicationBundlePath(signupBundle)).toBe(true);
    expect(
      isApplicationBundlePath(`https://other.example${signupBundle}`),
    ).toBe(false);
    expect(isApplicationBundlePath("/_next/image")).toBe(false);
    expect(isApplicationBundlePath(null)).toBe(false);
  });

  it("requires a successful resource attempt that started after the error", () => {
    const earlier = {
      entryType: "resource",
      startTime: 1_000,
      responseEnd: 1_300,
      responseStatus: 200,
    };
    const later = { ...earlier, startTime: 1_400, responseEnd: 1_500 };
    expect(transferredResourceAfter(earlier, 1_200)).toBe(false);
    expect(transferredResourceAfter(later, 1_200)).toBe(true);
    expect(
      transferredResourceAfter({ ...later, entryType: "navigation" }, 1_200),
    ).toBe(false);
    expect(
      transferredResourceAfter({ ...later, responseStatus: 0 }, 1_200),
    ).toBe(false);
    expect(
      transferredResourceAfter({ ...later, responseStatus: 418 }, 1_200),
    ).toBe(false);
  });

  it("distinguishes an opaque timing entry from unavailable timing", () => {
    expect(classifyResourceFailure(0, 0)).toBe("opaque-or-no-response");
    expect(classifyResourceFailure(null, 0)).toBe("status-unavailable");
    expect(resourceTiming(null).resourceFailureKind).toBe("no-resource-timing");
    expect(resourceTiming(null).resourceTimingPhase).toBe("unavailable");
  });

  it("separates waiting for headers from reading a response body", () => {
    expect(
      describeResourceResponse({
        requestStart: 100,
        responseStart: 140,
        responseEnd: 77_351,
        decodedBodySize: 0,
      }),
    ).toEqual({
      decodedBodySize: 0,
      responseWaitMs: 40,
      responseReadMs: 77_211,
    });
  });

  it("leaves masked phases unavailable", () => {
    expect(
      describeResourceResponse({
        requestStart: 0,
        responseStart: 0,
        responseEnd: 300,
        decodedBodySize: 0,
      }),
    ).toEqual({
      decodedBodySize: 0,
      responseWaitMs: null,
      responseReadMs: null,
    });
  });

  it("reads independent edge and app markers from one response", () => {
    const edgeRequestId = "eb3a8c4c-de39-4d30-baad-fa32f10d555e";
    const header = `vibe-edge;desc="s2", vibe-edge-request;desc="${edgeRequestId}", vibe-proxy;desc="upstream-timeout"`;
    expect(readEdgeTimingHeader(header)).toBe("s2");
    expect(readEdgeRequestTimingHeader(header)).toBe(edgeRequestId);
    expect(
      readEdgeRequestTimingHeader('vibe-edge-request;desc="unexpected"'),
    ).toBeNull();
    expect(readProxyTimingHeader(header)).toBe("upstream-timeout");
    expect(readEdgeTimingHeader('vibe-edge;desc="unknown"')).toBeNull();
    expect(readEdgeTimingHeader(null)).toBeNull();
  });

  it("names who answered a failed asset, replaying prod 2026-11-26 reports", () => {
    const base = {
      edgeTimingNode: null,
      resourceOrigin: "same-origin" as const,
      resourceTimingPhase: "no-request-start" as const,
      resourceTimingInitiator: "script",
    };
    // Stale tab after a deploy: our edge answered 404 (Server-Timing s1).
    expect(
      classifyResponseSource({
        ...base,
        edgeTimingNode: "s1",
        responseStatus: 404,
        resourceTimingPhase: "response",
        nearbyAssetResponses: 2,
        nearbyAssetEdgeTransfers: 2,
      }),
    ).toBe("edge");
    // Meta crawler: synthetic 504 for a chunk the edge served 200, and none of
    // its ~100 other assets came from the edge either.
    expect(
      classifyResponseSource({
        ...base,
        responseStatus: 504,
        nearbyAssetResponses: 91,
        nearbyAssetEdgeTransfers: 0,
      }),
    ).toBe("outside-edge");
    // Headless scraper: 6 chunks never left the browser, 53 came from the edge.
    expect(
      classifyResponseSource({
        ...base,
        responseStatus: 0,
        nearbyAssetResponses: 53,
        nearbyAssetEdgeTransfers: 53,
      }),
    ).toBe("never-sent");
    // Both the Bun proxy and an API handler saw failed fetches with these
    // browser timings. Missing timestamps cannot identify the failing hop.
    expect(
      classifyResponseSource({
        ...base,
        responseStatus: 0,
        resourceTimingInitiator: "fetch",
      }),
    ).toBeNull();
    // A 504 without edge timing next to edge-served assets is not proof.
    expect(
      classifyResponseSource({
        ...base,
        responseStatus: 504,
        nearbyAssetResponses: 53,
        nearbyAssetEdgeTransfers: 53,
      }),
    ).toBeNull();
    expect(
      classifyResponseSource({
        ...base,
        resourceOrigin: "cross-origin",
        responseStatus: 0,
      }),
    ).toBeNull();
    expect(resourceTiming(null).responseSource).toBeNull();
  });
});
