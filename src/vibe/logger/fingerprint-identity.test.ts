import { expect, it } from "bun:test";

import { fingerprintFromEvidence } from "./fingerprint-evidence";
import { fingerprintFromSource } from "./fingerprint-identity";

it("keeps the original logger template, mapped function, and endpoint across releases", () => {
  const first =
    "TypeError: fixture detail\n    at readThread (https://example.test/9137d4fa4c/src/chat/route.ts:821:12)";
  const next =
    "TypeError: another detail\nreadThread@https://example.test/13ebe2182a/src/chat/route.ts:32:19";
  const a = {
    endpoint: "/api/en-US/threads/00000000-0000-4000-8000-000000000001",
    errorKey: "errorTypes.internal_error",
    method: "GET",
    model: "fixture-first-model",
  };
  const b = {
    ...a,
    endpointPath: "threads/[threadId]",
    model: "fixture-second-model",
  };
  const message = "Failed to read thread";
  const canonical = fingerprintFromSource("error", "TypeError", message, first, [a]);
  expect(canonical).toBeDefined();
  expect(fingerprintFromSource("error", "TypeError", message, next, [b])).toBe(
    canonical,
  );
  expect(
    fingerprintFromSource("error", "AbortError", message, next, [b]),
  ).not.toBe(canonical);
  expect(
    fingerprintFromSource("error", "TypeError", message, next.replace("readThread", "readMessage"), [b]),
  ).not.toBe(canonical);
  expect(
    fingerprintFromSource("error", "TypeError", message, next, [
      { ...b, endpointPath: "threads/[threadId]/messages" },
    ]),
  ).not.toBe(canonical);
  expect(
    fingerprintFromSource("error", "TypeError", message, next, [
      { ...b, errorKey: "errorTypes.not_found" },
    ]),
  ).not.toBe(canonical);
  expect(
    fingerprintFromSource("error", "TypeError", message, "at t (/_next/static/chunks/123.js:1:1020)", [b]),
  ).toBeUndefined();
});

it("groups the production 1006 background retry variants without merging a heartbeat failure", () => {
  const message = "[client] [WS Client] Connection lost";
  const drop = { dropCause: "background-tab", code: 1006, recovered: false };
  const first = fingerprintFromEvidence("error", null, message, [drop]);
  expect(first).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      {
        ...drop,
        dropCause: "background-suspended",
        recovered: true,
        lastFailedHandshakeCode: 4003,
        socketErrorPhase: "connected",
      },
    ]),
  ).toBe(first);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...drop, dropCause: "heartbeat-timeout", code: 4002 },
    ]),
  ).not.toBe(first);
});

it("reconstructs the production provider class before the translation field was populated", () => {
  const message = "[AI Stream] Provider returned finishReason=error";
  const legacy = {
    apiProvider: "openuncensored",
    providerError: "Model stopped responding",
    providerErrorPartReceived: true,
    providerFailureKey: null,
  };
  const canonical = fingerprintFromEvidence("warn", null, message, [legacy]);
  expect(canonical).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...legacy,
        providerError: "Stream interrupted",
        providerFailureKey: "errors.upstreamConnectionClosed",
      },
    ]),
  ).toBe(canonical);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...legacy, providerError: "incomplete tools frame" },
    ]),
  ).not.toBe(canonical);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...legacy, providerErrorPartReceived: false, providerError: null },
    ]),
  ).not.toBe(canonical);
});

it("separates the observed OpenUncensored client abort from a transport read failure", () => {
  const message = "[OpenUncensored] Upstream response body read failed";
  const abort = {
    errorName: "AbortError",
    errorMessage: "The operation was aborted",
    streamFailureEvidence: { upstreamAborted: true, abortReason: "client_disconnected" },
  };
  const canonical = fingerprintFromEvidence("warn", null, message, [abort]);
  expect(canonical).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...abort, providerRequestId: "attempt-2", retryBlockedBy: "request-aborted" },
    ]),
  ).toBe(canonical);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        errorName: "TypeError",
        errorMessage: "terminated",
        streamFailureEvidence: { upstreamAborted: false },
      },
    ]),
  ).not.toBe(canonical);
});

it("groups provider HTTP failures by provider and failure class", () => {
  const report = (message: string, status: number, model: string) =>
    fingerprintFromEvidence("error", null, message, [{ status, model }]);
  const nano = "[NanoGPT] API Error";
  const failure = report(nano, 502, "first");
  expect(failure).toBeDefined();
  expect(report(nano, 500, "second")).toBe(failure);
  expect(report(nano, 503, "second")).not.toBe(failure);
  expect(report(nano, 504, "second")).not.toBe(failure);
  expect(report("[OpenUncensored] API Error", 502, "first")).not.toBe(failure);
});

it("keeps the stream phase in the sample without fragmenting a diagnosed interruption", () => {
  const message = "[AI Stream] Provider emitted transient error part";
  const metadata = {
    apiProvider: "openuncensored",
    error: "stream stalled (ReadTimeout)",
    errorPartPhase: "after-answer-text",
  };
  const failure = fingerprintFromEvidence("warn", null, message, [metadata]);
  expect(failure).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...metadata, errorPartPhase: "after-reasoning-or-partial-content" },
    ]),
  ).toBe(failure);
});
