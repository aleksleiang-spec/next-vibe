import { describe, expect, it } from "bun:test";

// oxlint-disable-next-line vibe-boundary/vibe-internal-boundary -- Verify the actual Next.js script CORS policy.
import nextConfig from "../../../next.config";
import {
  describeCspViolation,
  foreignPageEvidence,
  inferOpaqueCrossOriginHint,
  opaqueScriptTimingEvidence,
} from "./global-error-listeners";

describe("inferOpaqueCrossOriginHint", () => {
  const base = {
    crossOriginScripts: "",
    crossOriginScriptsWithoutCors: "",
    extensionMarkers: "",
    translatedClass: false,
    isEmbeddedDocument: false,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  };

  it("flags cross-origin scripts missing crossorigin before anything else", () => {
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        crossOriginScripts: "https://cdn.example.com",
        crossOriginScriptsWithoutCors: "https://cdn.example.com",
      }),
    ).toBe("cross-origin-script-without-cors");
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        crossOriginScripts: "https://cdn.example.com",
      }),
    ).toBe("cross-origin-script");
  });

  it("identifies iOS Brave WKWebView and eReader QtWebEngine opaque errors", () => {
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        extensionMarkers: "googleTranslateFrame",
        userAgent:
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2.1 Mobile/15E148 Safari/604.1 Brave",
      }),
    ).toBe("ios-brave-webkit");
    // Brave for iOS in desktop mode sends a Mac UA; the touch screen gives it away.
    const braveDesktopMode =
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2.1 Safari/605.1.15 Brave";
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        userAgent: braveDesktopMode,
        maxTouchPoints: 5,
      }),
    ).toBe("ios-brave-webkit");
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        userAgent: braveDesktopMode,
        maxTouchPoints: 0,
      }),
    ).toBe("extension-or-content-script");
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        userAgent:
          "Mozilla/5.0 (X11; Linux armv7l) AppleWebKit/537.36 (KHTML, like Gecko) QtWebEngine/6.5.2 Chrome/108.0.5359.220 Safari/537.36 (eReader/0693/5.18.279364)",
      }),
    ).toBe("ereader-qtwebengine");
  });

  it("classifies translator overlays, embedded frames, and generic content scripts", () => {
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        extensionMarkers: "googleTranslateFrame",
      }),
    ).toBe("google-translate-frame");
    expect(
      inferOpaqueCrossOriginHint({
        ...base,
        isEmbeddedDocument: true,
      }),
    ).toBe("embedded-document");
    expect(inferOpaqueCrossOriginHint(base)).toBe(
      "extension-or-content-script",
    );
  });
});

describe("opaqueScriptTimingEvidence", () => {
  it("keeps the most recent prior transfer by script kind without URLs", () => {
    const origin = "https://app.example.com";
    const evidence = opaqueScriptTimingEvidence(
      [
        {
          name: `${origin}/_next/static/chunks/current.js?secret=private`,
          initiatorType: "link",
          responseEnd: 99.3,
          responseStatus: 200,
          serverTiming: [
            {
              name: "vibe-edge-request",
              description: "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e",
            },
          ],
        },
        {
          name: `${origin}/_next/static/chunks/previous.js`,
          initiatorType: "script",
          responseEnd: 73,
          responseStatus: 404,
        },
        {
          name: `${origin}/path-with-private-data.js`,
          initiatorType: "script",
          responseEnd: 90,
        },
        {
          name: "https://private.example.com/user-specific.js#private",
          initiatorType: "script",
          responseEnd: 98,
          responseStatus: 0,
        },
        {
          name: "https://private.example.com/user-specific.css",
          initiatorType: "link",
          responseEnd: 100,
          responseStatus: 200,
        },
        {
          name: "data:text/javascript,private",
          initiatorType: "script",
          responseEnd: 96,
        },
        {
          name: "https://another.example.com/unfinished.js",
          initiatorType: "script",
          responseEnd: 0,
        },
        {
          name: "https://another.example.com/future.js",
          initiatorType: "script",
          responseEnd: 101,
        },
      ],
      origin,
      100,
      [
        {
          src: "https://private.example.com/user-specific.js#private",
          type: "text/javascript",
          crossOrigin: null,
        },
      ],
    );
    expect(evidence).toMatchObject({
      applicationBundle: {
        responseEndAgeMs: 1,
        responseStatus: 200,
        initiator: "link",
        applicationAsset: "/_next/static/chunks/current.js",
        edgeRequestId: "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e",
      },
      sameOriginScript: { responseEndAgeMs: 10, responseStatus: null },
      crossOriginScript: {
        responseEndAgeMs: 2,
        responseStatus: 0,
        domPolicy: "classic-no-cors",
        applicationAsset: null,
      },
      nonHttpScript: { responseEndAgeMs: 4, responseStatus: null },
    });
    expect(JSON.stringify(evidence)).not.toContain("private");
    expect(opaqueScriptTimingEvidence([], origin, 100)).toEqual({
      applicationBundle: null,
      sameOriginScript: null,
      crossOriginScript: null,
      nonHttpScript: null,
    });
  });
});

describe("describeCspViolation", () => {
  const event = {
    sourceFile: "",
    lineNumber: 1,
    columnNumber: 10,
    disposition: "report" as const,
    effectiveDirective: "script-src-elem",
    originalPolicy: "",
    statusCode: 0,
  };

  it("keeps the directive disposition and reports keywords without resolving a URL", () => {
    expect(describeCspViolation({ ...event, blockedURI: "inline" })).toMatchObject({
      blocked: "inline",
      column: 10,
      policyDisposition: "report",
      blockedApplicationBundle: false,
    });
  });

  it("redacts the payload in a blocked data URL", () => {
    const evidence = describeCspViolation({
      ...event,
      blockedURI: "data:text/html,private-payload",
      disposition: "enforce",
    });
    expect(evidence).toMatchObject({ blocked: "data:", policyDisposition: "enforce" });
    expect(JSON.stringify(evidence)).not.toContain("private-payload");
  });

  it("reports the script policy branch without copying secret source expressions", () => {
    const evidence = describeCspViolation({
      ...event,
      blockedURI: "/_next/static/chunks/12345678.js",
      originalPolicy:
        "default-src 'none'; script-src 'self' 'nonce-abc123' 'strict-dynamic'; report-uri /private-report-target",
      statusCode: 200,
    });
    expect(evidence).toMatchObject({
      policySourceDirective: "script-src",
      policyListsSelf: true,
      policyHasNonceOrHash: true,
      policyUsesStrictDynamic: true,
      policyBlocksAllSources: false,
      documentStatus: 200,
    });
    expect(JSON.stringify(evidence)).not.toContain("abc123");
    expect(JSON.stringify(evidence)).not.toContain("private-report-target");
  });

  it("uses the explicit element policy before inherited script or default rules", () => {
    expect(
      describeCspViolation({
        ...event,
        blockedURI: "inline",
        originalPolicy:
          "default-src 'none'; script-src 'self'; script-src-elem 'none'",
      }),
    ).toMatchObject({
      policySourceDirective: "script-src-elem",
      policyListsSelf: false,
      policyBlocksAllSources: true,
    });
  });
});

describe("next.config.ts script CORS configuration", () => {
  it("enables anonymous crossorigin on emitted scripts and CORS headers on static chunks", async () => {
    expect(nextConfig.crossOrigin).toBe("anonymous");
    const headers = nextConfig.headers ? await nextConfig.headers() : [];
    const staticRule = headers.find(
      (entry) => entry.source === "/_next/static/:path*",
    );
    expect(staticRule).toBeDefined();
    expect(staticRule?.headers).toContainEqual({
      key: "Access-Control-Allow-Origin",
      value: "*",
    });
    expect(staticRule?.headers).toContainEqual({
      key: "Timing-Allow-Origin",
      value: "*",
    });
  });
});

describe("foreignPageEvidence", () => {
  const injected = {
    errorSource: "injected-global" as const,
    injectedGlobal: "__firefox__",
    injectedBy: "Firefox for iOS (reader mode / page scripts)",
    extensionOrigin: null,
    extensionScheme: null,
    extensionName: null,
    topFrameUrl: null,
  };

  it("counts repeats of one foreign class per page and skips our own errors", () => {
    expect(foreignPageEvidence(injected, null, "/fixture")).toMatchObject({
      pageOccurrence: 1,
      foreignDocumentState: {
        readyState: null,
        firstContentfulPaintMs: null,
        hasBeenActive: null,
        activationInProgress: null,
      },
      foreignRepeatDetail: {
        pathChanged: null,
        previousOccurrenceAgeMs: null,
      },
    });
    expect(foreignPageEvidence(injected, null, "/fixture")).toMatchObject({
      pageOccurrence: 2,
      foreignRepeatDetail: {
        pathChanged: false,
        previousOccurrenceAgeMs: expect.any(Number),
      },
    });
    expect(foreignPageEvidence(injected, null, "/another-fixture")).toMatchObject({
      pageOccurrence: 3,
      foreignRepeatDetail: { pathChanged: true },
    });
    expect(
      foreignPageEvidence({ ...injected, injectedGlobal: "ethereum" }, null, "/fixture")
        ?.pageOccurrence,
    ).toBe(1);
    expect(
      foreignPageEvidence(
        { ...injected, errorSource: "opaque-cross-origin", injectedGlobal: null },
        "ios-brave-webkit",
        "/fixture",
      )?.pageOccurrence,
    ).toBe(1);
    expect(
      foreignPageEvidence(
        { ...injected, errorSource: "our-bundle", injectedGlobal: null },
        null,
        "/fixture",
      ),
    ).toBeNull();
  });

  it("correlates an opaque error with a recent injected error without logging paths", () => {
    const opaque = {
      ...injected,
      errorSource: "opaque-cross-origin" as const,
      injectedGlobal: null,
    };
    foreignPageEvidence(
      { ...injected, injectedGlobal: "ethereum" },
      null,
      "/fixture-private-route",
    );
    const samePath = foreignPageEvidence(
      opaque,
      "ios-brave-webkit",
      "/fixture-private-route",
    );
    expect(samePath?.nearbyForeignSourceDetail).toContainEqual({
      source: "ethereum",
      ageMs: expect.any(Number),
      samePath: true,
    });
    const differentPath = foreignPageEvidence(
      opaque,
      "ios-brave-webkit",
      "/fixture-another-route",
    );
    expect(differentPath?.nearbyForeignSourceDetail).toContainEqual({
      source: "ethereum",
      ageMs: expect.any(Number),
      samePath: false,
    });
    expect(JSON.stringify({ samePath, differentPath })).not.toContain("fixture-");
  });
});
