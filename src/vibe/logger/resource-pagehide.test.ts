import { describe, expect, it } from "bun:test";

import {
  browserStackEvidence,
  isBraveWalletInjectionException,
  isCrawlerSkippedImageResource,
  isForeignCrossOriginScriptResource,
  isIosBraveOpaqueScriptError,
  isPagehideCancelledResource,
} from "./global-error-listeners";
import {
  isClientOperationalOutcome,
  OperationalOutcome,
} from "./operational-outcomes";

it("distinguishes extension, application, native, and repeating frames", () => {
  expect(browserStackEvidence([
    "RangeError: fixture",
    "    at recurse (https://example.test/_next/static/chunks/test.js:1:20)",
    "    at recurse (https://example.test/_next/static/chunks/test.js:1:20)",
    "probe@chrome-extension://fixture/script.js:1:5",
    "map@[native code]",
    "after@https://example.test/page:12:8",
  ].join("\n"))).toEqual({
    applicationFrames: 2,
    extensionFrames: 1,
    nativeFrames: 1,
    otherFrames: 1,
    longestRepeatedFrame: 2,
  });
});

describe("isPagehideCancelledResource", () => {
  it("recognizes browser-aborted subresources when pagehide interrupts loading", () => {
    expect(
      isPagehideCancelledResource({
        responseSource: "never-sent",
        responseStatus: 0,
        resourceTimingPhase: "no-request-start",
      }),
    ).toBe(true);
    expect(
      isPagehideCancelledResource({
        responseSource: null,
        responseStatus: 0,
        resourceTimingPhase: "opaque",
      }),
    ).toBe(true);
    expect(
      isPagehideCancelledResource({
        responseSource: null,
        responseStatus: null,
        resourceTimingPhase: "unavailable",
      }),
    ).toBe(true);
  });

  it("keeps real HTTP asset errors as warnings even if pagehide interrupts recheck", () => {
    expect(
      isPagehideCancelledResource({
        responseSource: "edge",
        responseStatus: 404,
        resourceTimingPhase: "response",
      }),
    ).toBe(false);
    expect(
      isPagehideCancelledResource({
        responseSource: "edge",
        responseStatus: 502,
        resourceTimingPhase: "response",
      }),
    ).toBe(false);
  });
});

describe("isCrawlerSkippedImageResource", () => {
  const skippedByCrawler = {
    tag: "img",
    browserAutomation: "other-crawler",
    responseSource: "never-sent",
    responseStatus: 0,
    resourceTimingPhase: "no-request-start",
    nearbyAssetResponses: 99,
    nearbyAssetHttpErrors: 0,
  };

  it("counts unsent image fetches by declared crawlers when other page assets loaded cleanly", () => {
    expect(isCrawlerSkippedImageResource(skippedByCrawler)).toBe(true);
    expect(
      isClientOperationalOutcome(OperationalOutcome.CRAWLER_IMAGE_SKIPPED),
    ).toBe(true);
  });

  it("keeps human browsers, scripts, HTTP errors, and pages with asset errors at warning", () => {
    expect(
      isCrawlerSkippedImageResource({
        ...skippedByCrawler,
        browserAutomation: null,
      }),
    ).toBe(false);
    expect(
      isCrawlerSkippedImageResource({ ...skippedByCrawler, tag: "script" }),
    ).toBe(false);
    expect(
      isCrawlerSkippedImageResource({
        ...skippedByCrawler,
        responseSource: "edge",
        responseStatus: 404,
        resourceTimingPhase: "response",
      }),
    ).toBe(false);
    expect(
      isCrawlerSkippedImageResource({
        ...skippedByCrawler,
        nearbyAssetResponses: 0,
      }),
    ).toBe(false);
    expect(
      isCrawlerSkippedImageResource({
        ...skippedByCrawler,
        nearbyAssetHttpErrors: 1,
      }),
    ).toBe(false);
  });
});

describe("isForeignCrossOriginScriptResource", () => {
  const foreignAdblockScript = {
    tag: "script",
    applicationBundle: false,
    foreignElement: true,
    resourceOrigin: "cross-origin",
    resourceExtensionOrigin: null,
  };

  it("counts foreign cross-origin and extension-scheme injected scripts", () => {
    expect(isForeignCrossOriginScriptResource(foreignAdblockScript)).toBe(true);
    expect(
      isForeignCrossOriginScriptResource({
        ...foreignAdblockScript,
        resourceOrigin: null,
        resourceExtensionOrigin: "chrome-extension://example",
      }),
    ).toBe(true);
    expect(
      isClientOperationalOutcome(OperationalOutcome.FOREIGN_SCRIPT_LOAD_FAILED),
    ).toBe(true);
  });

  it("keeps same-origin, React-rendered, application-bundle, and non-script failures at warning", () => {
    expect(
      isForeignCrossOriginScriptResource({
        ...foreignAdblockScript,
        resourceOrigin: "same-origin",
      }),
    ).toBe(false);
    expect(
      isForeignCrossOriginScriptResource({
        ...foreignAdblockScript,
        foreignElement: false,
      }),
    ).toBe(false);
    expect(
      isForeignCrossOriginScriptResource({
        ...foreignAdblockScript,
        applicationBundle: true,
      }),
    ).toBe(false);
    expect(
      isForeignCrossOriginScriptResource({
        ...foreignAdblockScript,
        tag: "img",
      }),
    ).toBe(false);
    expect(
      isForeignCrossOriginScriptResource({
        ...foreignAdblockScript,
        resourceOrigin: null,
        resourceExtensionOrigin: null,
      }),
    ).toBe(false);
  });
});

describe("isIosBraveOpaqueScriptError", () => {
  const baseOpaqueDiag: NonNullable<
    Parameters<typeof isIosBraveOpaqueScriptError>[0]["opaqueDiag"]
  > = {
    opaqueErrorHint: "ios-brave-webkit",
    crossOriginScripts: "",
    crossOriginScriptsWithoutCors: "",
    crossOriginIframes: "",
    isEmbeddedDocument: false,
  };
  const iosBraveOpaqueSample: Parameters<
    typeof isIosBraveOpaqueScriptError
  >[0] = {
    isTrusted: true,
    message: "Script error.",
    filename: "",
    lineno: 0,
    colno: 0,
    hasErrorObject: false,
    errorSource: "opaque-cross-origin",
    opaqueDiag: baseOpaqueDiag,
    opaqueScriptTiming: {
      crossOriginScript: null,
      nonHttpScript: null,
    },
    scriptElementLoads: [{ kind: "application-bundle" }],
    executingScript: null,
  };

  it("counts verified iOS Brave WebKit opaque injected script errors with zero cross-origin scripts", () => {
    expect(isIosBraveOpaqueScriptError(iosBraveOpaqueSample)).toBe(true);
    expect(
      isClientOperationalOutcome(
        OperationalOutcome.IOS_BRAVE_OPAQUE_SCRIPT_ERROR,
      ),
    ).toBe(true);
  });

  it("keeps other browsers, cross-origin scripts, executing scripts, and untrusted or non-muted events as errors", () => {
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        opaqueDiag: {
          ...baseOpaqueDiag,
          opaqueErrorHint: "extension-or-content-script",
        },
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        opaqueDiag: {
          ...baseOpaqueDiag,
          crossOriginScripts: "https://cdn.example.com",
        },
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        opaqueDiag: {
          ...baseOpaqueDiag,
          isEmbeddedDocument: true,
        },
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        opaqueScriptTiming: null,
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        scriptElementLoads: [{ kind: "cross-origin" }],
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        executingScript: {
          kind: "application-bundle",
          origin: null,
          applicationAsset: "/_next/static/chunks/main.js",
          cors: "unset",
        },
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        isTrusted: false,
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        hasErrorObject: true,
      }),
    ).toBe(false);
    expect(
      isIosBraveOpaqueScriptError({
        ...iosBraveOpaqueSample,
        lineno: 1,
      }),
    ).toBe(false);
  });
});

describe("isBraveWalletInjectionException", () => {
  const sampleUrl = "https://unbottled.ai/en-GLOBAL/threads/incognito/123";
  const baseSample = {
    isTrusted: true,
    fromDocument: true,
    lineno: 1,
    colno: 16,
    filename: sampleUrl,
    errorName: "TypeError",
    errorMessage:
      "undefined is not an object (evaluating 'window.ethereum.emit')",
    errorStack: `global code@${sampleUrl}:1:16`,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2.1 Mobile/15E148 Safari/604.1 Brave",
    maxTouchPoints: 5,
  };

  it("matches iOS Brave WebKit standalone window.ethereum.emit and selectedAddress injections", () => {
    expect(isBraveWalletInjectionException(baseSample)).toBe(true);
    expect(
      isBraveWalletInjectionException({
        ...baseSample,
        errorMessage:
          "undefined is not an object (evaluating 'window.ethereum.selectedAddress = undefined')",
      }),
    ).toBe(true);
    expect(
      isClientOperationalOutcome(OperationalOutcome.BRAVE_WALLET_EXCEPTION),
    ).toBe(true);
  });

  it("rejects non-Brave browsers, app stacks, untrusted events, and unknown messages", () => {
    expect(
      isBraveWalletInjectionException({
        ...baseSample,
        userAgent:
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
      }),
    ).toBe(false);
    expect(
      isBraveWalletInjectionException({
        ...baseSample,
        errorStack:
          "fn@https://unbottled.ai/_next/static/chunks/app.js:1:16\nglobal code@https://unbottled.ai/en-GLOBAL/threads/incognito/123:1:16",
      }),
    ).toBe(false);
    expect(
      isBraveWalletInjectionException({ ...baseSample, isTrusted: false }),
    ).toBe(false);
    expect(
      isBraveWalletInjectionException({ ...baseSample, fromDocument: false }),
    ).toBe(false);
    expect(
      isBraveWalletInjectionException({
        ...baseSample,
        errorMessage:
          "undefined is not an object (evaluating 'window.ethereum.request')",
      }),
    ).toBe(false);
  });
});
