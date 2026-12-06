import { expect, it } from "bun:test";

import { fingerprintFromEvidence } from "./fingerprint-evidence";

it("groups speech provider incidents by provider and failure class while preserving severity", () => {
  const sample = { provider: "NanoGPT", providerFailureClass: "upstream-timeout" };
  const upstream = "[TTS] Gateway speech API error";
  const key = fingerprintFromEvidence("error", null, upstream, [sample]);
  expect(key).toBeDefined();
  expect(fingerprintFromEvidence("error", null, "[TTS] Gateway speech API network error", [
    { ...sample, model: "voice-b", attempts: 2, requestId: "fixture-request" },
  ])).toBe(key);
  expect(fingerprintFromEvidence("warn", null, upstream, [sample])).not.toBe(key);
  expect(fingerprintFromEvidence("error", null, upstream, [
    { ...sample, providerFailureClass: "daily-quota" },
  ])).not.toBe(key);
});

it("keeps provider account spend caps together without folding in other stream failures", () => {
  const sample = {
    apiProvider: "nano-gpt",
    providerModel: "model-a",
    providerErrorKey: "errors.providerBusy",
    providerError: 'HTTP 429: {"error":{"code":"api_key_usd_limit"}}',
  };
  const key = fingerprintFromEvidence(
    "error",
    "AI_NoOutputGeneratedError",
    "Stream error: no output",
    [sample],
  );
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence(
      "error",
      "AI_APICallError",
      "Stream error: upstream rejected",
      [
        {
          ...sample,
          providerModel: "model-b",
          providerErrorKey: "errors.providerCreditsUnavailable",
        },
      ],
    ),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, "Stream error", [
      { ...sample, providerError: "HTTP 429" },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("error", null, "Stream error", [
      { ...sample, databaseFailure: { code: "08006" } },
    ]),
  ).toBeUndefined();
});

it("keeps ModelsLab submit refusals and failed jobs as distinct groups", () => {
  const message = "[ModelsLab Image] Generation failed after retry";
  const submit = { stage: "submit", code: "provider_error" };
  const poll = {
    stage: "poll",
    status: "failed",
    message: "Request failed, try new API call",
  };
  const key = fingerprintFromEvidence("error", null, message, [
    { attempts: [{ ...submit, httpStatus: 400 }], requestId: "one" },
  ]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      { attempts: [{ ...submit, httpStatus: 422 }], requestId: "two" },
    ]),
  ).toBe(key);
  const pollKey = fingerprintFromEvidence("error", null, message, [
    { attempts: [poll] },
  ]);
  expect(pollKey).toBeDefined();
  expect(pollKey).not.toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      {
        attempts: [{ ...poll, message: "unknown native error" }],
      },
    ]),
  ).toBeUndefined();
});

it("groups transcription API key cap errors across legacy and typed samples", () => {
  const key = fingerprintFromEvidence(
    "error",
    null,
    "[STT] Transcription API error",
    [
      {
        target: "nanoGPT",
        status: 429,
        upstreamErrorCode: "api_key_usd_limit",
        fileSize: 64,
      },
    ],
  );
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, "[STT] Transcription API error", [
      {
        target: "nanoGPT",
        status: 429,
        error: '{"error":{"code":"api_key_usd_limit"}}',
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, "[STT] Transcription API error", [
      {
        target: "nanoGPT",
        status: 429,
        upstreamErrorCode: "rate_limit_exceeded",
      },
    ]),
  ).toBeUndefined();
});

it("groups content-filter outcomes across provider requests", () => {
  const message = "[AI Stream] Provider content filter triggered";
  const sample = {
    apiProvider: "openrouter",
    providerModel: "provider/model",
    providerNativeFinishReason: "content_filter",
    emptyStream: true,
    terminalFilterEvidence: { upstreamProvider: "provider", inputTokens: 10 },
  };
  const key = fingerprintFromEvidence("warn", null, message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...sample,
        providerRequestIds: "different-request",
        terminalFilterEvidence: {
          ...sample.terminalFilterEvidence,
          inputTokens: 200,
        },
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, emptyStream: false },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, terminalFilterEvidence: { upstreamProvider: "other" } },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, providerError: "Unclassified provider error" },
    ]),
  ).toBeUndefined();
});

it("groups parent recovery by lookup, write phase and fallback outcome", () => {
  const message =
    "createTextMessage: parent not found, using last committed message";
  const sample = {
    parentLookup: "missing",
    threadMessageCount: 6,
    threadRootFolderId: "private",
    threadStreamingState: "streaming",
    resolvedParentId: "parent-1",
    lastCommittedRole: "tool",
    streamFailureEvidence: {
      threadRunActive: true,
      writePhase: "first-content",
      sequencePresent: true,
      priorLandedWrites: 4,
    },
  };
  const key = fingerprintFromEvidence("warn", null, message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...sample,
        threadMessageCount: 50,
        resolvedParentId: "parent-2",
        streamFailureEvidence: {
          ...sample.streamFailureEvidence,
          priorLandedWrites: 32,
        },
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, parentLookup: "belongs-to-other-thread" },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, resolvedParentId: null },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...sample,
        streamFailureEvidence: {
          ...sample.streamFailureEvidence,
          priorLandedWrites: 0,
        },
      },
    ]),
  ).not.toBe(key);
});

it("uses the endpoint and native error for a disconnected proxy body read", () => {
  const message = "[Proxy] Failed to read request body";
  const sample = {
    method: "POST",
    path: "/api/en-US/threads/38516ae7-868b-49da-b2c8-f3692aa1c073/messages",
    error: "Could not read request body",
    clientDisconnected: true,
    contentLength: "3500",
  };
  const key = fingerprintFromEvidence("error", null, message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      {
        ...sample,
        path: "/api/de-DE/threads/623c618c-d9c6-40ea-9710-d4abfc180baf/messages",
        contentLength: "15",
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...sample, path: "/api/en-US/threads" },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...sample, clientDisconnected: false },
    ]),
  ).toBeUndefined();
});

it("keeps historical OpenUncensored read stalls with the interrupted stream group", () => {
  const busy = "[OpenUncensored] Upstream reported busy mid-stream";
  const interrupted = "[OpenUncensored] Upstream reported an interrupted stream";
  const retryBlockedBy = "attempt-already-retried";
  const key = fingerprintFromEvidence("warn", null, interrupted, [
    { upstreamReason: "errors.upstreamConnectionClosed", retryBlockedBy },
  ]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, busy, [
      { upstreamMessage: "stream stalled (ReadTimeout)", retryBlockedBy },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, busy, [
      { upstreamMessage: "provider overloaded", retryBlockedBy },
    ]),
  ).toBeUndefined();
});

it("groups empty replies by the presented and upstream outcomes", () => {
  const message = "[AI Stream] Turn ended without answer text";
  const streamFailureEvidence = {
    presentedErrorKey: "errors.upstreamConnectionClosed",
    providerFailureKey: "errors.upstreamConnectionClosed",
    errorMessageId: "first-message",
  };
  const sample = { apiProvider: "openuncensored", finishReason: "error", streamFailureEvidence };
  const key = fingerprintFromEvidence("warn", null, message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, streamFailureEvidence: { ...streamFailureEvidence, errorMessageId: "another-message" } },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...sample, streamFailureEvidence: { ...streamFailureEvidence, presentedErrorKey: "errors.providerBusy" } },
    ]),
  ).not.toBe(key);
});

it("keeps cache repair and an already absent message separate", () => {
  const message = "[client] Delete message: not found, removing from local cache";
  const present = {
    cachedRow: "present",
    cachedRole: "user",
    cachedIsLeaf: false,
    messageSource: "server",
    errorKey: "errorTypes.not_found",
  };
  const key = fingerprintFromEvidence("warn", null, message, [present]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...present, messageId: "next-message", cachedAgeMs: 48003 },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...present, cachedRow: "absent", cachedRole: null, cachedIsLeaf: null },
    ]),
  ).not.toBe(key);
});

it("groups audio chunk failures by playback path, source and media outcome", () => {
  const message = "[client] TTS: Chunk 1 playback error";
  const sample = { failureKind: "decode", mediaErrorCode: 3, srcKind: "http" };
  const key = fingerprintFromEvidence("error", "Error", message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", "e", "[client] TTS: Chunk 3 playback error", [
      { ...sample, chunkIndex: 2 },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", "Error", message, [{ ...sample, srcKind: "data" }]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("error", "Error", "[client] TTS: Failed to play chunk 1", [sample]),
  ).not.toBe(key);
});

it("keeps one non-JSON response group per HTTP and proxy outcome", () => {
  const message = "[client] callApi: non-JSON response";
  const sample = {
    endpoint: "vibe/agent/ai-stream/stream/POST",
    status: 200,
    contentType: "text/html; charset=utf-8",
    responseType: "basic",
    hasVibeCors: false,
    haUpstreamObserved: false,
    contentLength: "561",
  };
  const key = fingerprintFromEvidence("error", null, message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      {
        ...sample,
        contentLength: "610",
        requestId: "another-attempt",
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      {
        ...sample,
        proxyTimingStage: "upstream-timeout",
        status: 504,
      },
    ]),
  ).not.toBe(key);
});

it("groups chat rollback reports by failed stage and keeps the response class", () => {
  const message = "[client] Stream failed - reverting optimistic new thread";
  const failure = {
    stage: "non-api-response",
    errorKey: "errorTypes.http_error",
  };
  const key = fingerprintFromEvidence("warn", null, message, [failure]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...failure,
        model: "another-model",
        attachmentCount: 2,
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...failure,
        stage: "server-rejection",
      },
    ]),
  ).not.toBe(key);
});

it("groups a stream rejection independently of the browser wrapper class", () => {
  const message = "[client] Stream request rejected by server";
  const failure = {
    errorKey: "errorTypes.external_service_error",
    operation: "send",
  };
  const key = fingerprintFromEvidence("error", "ApiError", message, [failure]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", "e", message, [
      {
        ...failure,
        threadId: "another-thread",
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", "ApiError", message, [
      {
        ...failure,
        errorKey: "errorTypes.forbidden",
      },
    ]),
  ).not.toBe(key);
});

it("keeps remote wait expirations with the tool across calls and instances", () => {
  const message =
    "[RouteExecute] Remote inline wait timed out — auto-upgrading to wakeUp";
  const key = fingerprintFromEvidence("warn", null, message, [
    {
      toolName: "system-prompt-debug",
      callId: "first",
      instanceId: "first-peer",
    },
  ]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        toolName: "system-prompt-debug",
        callId: "another",
        instanceId: "other-peer",
      },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        toolName: "cortex-exec",
      },
    ]),
  ).not.toBe(key);
});

it("groups the NanoGPT key quota across models and keeps API and edge limits distinct", () => {
  const message = "[NanoGPT] API Error";
  const quota = {
    status: 429,
    upstreamResponseKind: "api",
    upstreamErrorCode: "api_key_usd_limit",
    model: "kimi",
  };
  const key = fingerprintFromEvidence("error", null, message, [quota]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...quota, model: "deepseek", rateLimitEvidence: { retryDelayMs: 68000 } },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...quota, upstreamErrorCode: "rate_limit_exceeded" },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { status: 429, upstreamResponseKind: "edge-html", model: "kimi" },
    ]),
  ).not.toBe(key);
});

it("keeps a leadless WebSocket retry in the first attempt group", () => {
  const message = "[WS] Rejected upgrade - no lead id (cookie or query)";
  const initial = {
    identityMode: "browser",
    originRelation: "public-app",
    leadCookieState: "absent",
    leadQueryState: "absent",
    sessionCookieState: "absent",
    hasQueryToken: false,
    clientRetry: false,
  };
  const key = fingerprintFromEvidence("warn", null, message, [initial]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...initial, clientRetry: true, clientAborted: true },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...initial, identityMode: "verified-crawler" },
    ]),
  ).not.toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...initial, leadCookieState: "malformed" },
    ]),
  ).not.toBe(key);
});

it("groups slow turn samples by the phase that consumed the time", () => {
  const message = "[AI Stream] Slow turn phase";
  const first = { slowPhase: "provider-stream", model: "kimi" };
  const key = fingerprintFromEvidence("warn", null, message, [first]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...first, model: "glm", slowTurnTiming: { slowPhaseMs: 13000 } },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...first, slowPhase: "tool-execution" },
    ]),
  ).not.toBe(key);
});

it("keeps high-volume tool fingerprints stable across samples", () => {
  const scraper = "Fetch URL error";
  const local = { failureStage: "html-conversion", failureKind: "worker-failed" };
  const first = fingerprintFromEvidence("error", null, scraper, [
    { ...local, targetHost: "first.test", requestedPathTag: "1" },
  ]);
  expect(first).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, scraper, [
      { ...local, targetHost: "second.test", requestedPathTag: "2" },
    ]),
  ).toBe(first);
  expect(
    fingerprintFromEvidence("error", null, scraper, [{ ...local, failureKind: "parser-failed" }]),
  ).not.toBe(first);

  const image = "[OpenRouter Image] API error";
  const outage = fingerprintFromEvidence("error", null, image, [
    { failureKind: "outage", status: 502, model: "first" },
  ]);
  expect(outage).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, image, [
      {
        failureKind: "outage",
        status: 502,
        providerErrorCode: 502,
        model: "second",
        providerJobId: "next",
      },
    ]),
  ).toBe(outage);
  expect(
    fingerprintFromEvidence("error", null, image, [{ failureKind: "outage", status: 429 }]),
  ).not.toBe(outage);
});

it("groups tool-call JSON parse failures by parser stage, not by offset or markup", () => {
  const message = "Failed to parse tool calls JSON";
  const failure = {
    parserError: "Expected ',' or ']' after array element in JSON at position 206",
    parserStage: "structural-repair",
    parserFailureKind: "unexpected-token",
    parserErrorOffset: 206,
    startsWithArray: true,
    endsWithArray: true,
    rawTail: "first markup",
  };
  const hash = fingerprintFromEvidence("error", null, message, [failure]);
  expect(hash).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      {
        ...failure,
        parserError: "Expected double-quoted property name in JSON at position 28",
        parserErrorOffset: 28,
        rawTail: "second markup",
      },
    ]),
  ).toBe(hash);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...failure, parserFailureKind: "unterminated-string" },
    ]),
  ).not.toBe(hash);
});

it("groups unparsed tool-call markup by shape, not by model or size", () => {
  const message = "[Venice.ai] Tool-call markup did not parse";
  const markup = {
    model: "venice-uncensored-1-2",
    parseStage: "incomplete-block",
    markupBodyKind: "array",
    finishReason: "stop",
    hasJsonNameField: true,
    hasJsonArgumentsField: true,
    containsNamedCall: false,
    hasCodeFence: false,
    markupChars: 231,
    visibleOutputChars: 13,
  };
  const hash = fingerprintFromEvidence("warn", null, message, [markup]);
  expect(hash).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...markup, model: "qwen-3-6-plus", markupChars: 257, visibleOutputChars: 0 },
    ]),
  ).toBe(hash);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...markup, parseStage: "closed-block-rejected" },
    ]),
  ).not.toBe(hash);
});

it("groups invalid model tool arguments by rejected field class, not by model", () => {
  const args = "[AI Stream] Invalid model tool arguments";
  const fingerprint = (fields: Record<string, string>): string | undefined =>
    fingerprintFromEvidence("warn", null, args, [fields]);
  const target = {
    toolName: "execute-tool",
    targetToolName: "cortex-read",
    issueKind: "target-input-rejected",
    validationCause: "unknown-field",
  };
  const unknown = fingerprint({ ...target, model: "glm-5.3", modelFamily: "glm" });
  expect(unknown).toBeDefined();
  expect(fingerprint({ ...target, model: "kimi-k3", modelFamily: "kimi" })).toBe(unknown);
  expect(fingerprint({ ...target, targetToolName: "cortex-list" })).not.toBe(unknown);
  expect(fingerprint({ ...target, validationCause: "missing:path" })).not.toBe(unknown);

  const envelope = {
    toolName: "execute-tool",
    issueKind: "wrapper-input-empty",
    modelFamily: "glm",
  };
  const empty = fingerprint({ ...envelope, targetToolName: "generate_image" });
  expect(empty).toBeDefined();
  expect(
    fingerprint({ ...envelope, targetToolName: "thread-messages", modelFamily: "qwen" }),
  ).toBe(empty);
  expect(
    fingerprint({ ...envelope, issueKind: "wrapper-input-not-object" }),
  ).not.toBe(empty);
});

it("groups loopback hub errors by signal and failure without splitting on connections", () => {
  const message = "[KeyedRemoteSignal] hub WS error";
  const legacy = {
    channel: "user/lead/ws-endpoint/tool-control/call-one",
    error: "WebSocket connection to '[hub URL]' failed: Failed to connect",
    everOpened: false,
    drainRequested: false,
  };
  const current = {
    ...legacy,
    channel: "user/another-lead/ws-endpoint/tool-control/call-two",
    signalEvent: "tool-control",
    hubFailurePhase: "handshake",
    hubFailureKind: "connect-failed",
    hubRequestId: "different-request",
    processUptimeMs: 20000,
  };
  const hash = fingerprintFromEvidence("warn", null, message, [legacy]);
  expect(hash).toBeDefined();
  expect(fingerprintFromEvidence("warn", null, message, [current])).toBe(hash);
  expect(fingerprintFromEvidence("warn", null, message, [
    { ...current, hubFailureKind: "http-401" },
  ])).not.toBe(hash);
  expect(fingerprintFromEvidence("warn", null, message, [
    { ...current, signalEvent: "stream-control" },
  ])).not.toBe(hash);
});

it("groups the same extension failure across extension IDs and keeps different causes apart", () => {
  const extensionMessage = "[client] Uncaught error [browser-extension: chrome-extension://";
  const fingerprint = (id: string, detail: string): string | undefined =>
    fingerprintFromEvidence(
      "error",
      null,
      `${extensionMessage}${id}]: ${detail}`,
      [{ errorSource: "browser-extension", extensionScheme: "chrome-extension" }],
    );
  const failure = "Cannot read properties of undefined (reading 'onMessage')";
  expect(fingerprint("first", failure)).toBeDefined();
  expect(fingerprint("first", failure)).toBe(fingerprint("second", failure));
  expect(fingerprint("first", failure)).not.toBe(
    fingerprint("first", "Extension context invalidated"),
  );
});

it("keeps a later event-loop stall from replacing an early sample", () => {
  const message = "[EventLoop] Elevated lag";
  const evidence = {
    schedulerEvidence: "no-dominant-scheduler-counter",
    profileEvidence: "streak-outside-stall",
  };
  const withoutUptime = fingerprintFromEvidence("warn", null, message, [
    evidence,
  ]);
  const fingerprintAt = (uptime: number): string | undefined =>
    fingerprintFromEvidence("warn", null, message, [{ ...evidence, uptime }]);

  expect(withoutUptime).toBeDefined();
  expect(fingerprintAt(21)).toBe(withoutUptime);
  expect(fingerprintAt(1288)).not.toBe(withoutUptime);
  expect(fingerprintAt(1288)).toBe(fingerprintAt(3362));
});

it("keeps token counts and request timing out of OpenUncensored attempt groups", () => {
  const message = "[OpenUncensored] Chat attempt billed from estimated usage or tariff";
  const evidence = {
    model: "glm-5.3-uncensored",
    hostPriceStatus: "router-name-unlisted",
    estimatedInput: false,
    estimatedOutput: false,
    endedBy: "body",
  };
  const fingerprint = fingerprintFromEvidence("warn", null, message, [evidence]);
  expect(fingerprint).toBeDefined();
  expect(fingerprintFromEvidence("warn", null, message, [{
    ...evidence,
    reportedOutputTokens: 756,
    upstreamCostUsd: 0.03914,
    toolOutput: true,
    startedAt: "2026-12-01T17:34:36Z",
  }])).toBe(fingerprint);
  expect(fingerprintFromEvidence("warn", null, message, [{
    ...evidence,
    hostPriceStatus: "found",
    estimatedOutput: true,
  }])).not.toBe(fingerprint);
});

it("groups OpenUncensored step estimates by model and the metering failure", () => {
  const message = "[AI Stream] OpenUncensored host tariff unavailable - billing listed route";
  const evidence = {
    model: "glm-5.3-uncensored",
    upstreamCostEvidence: "catalog-unavailable",
  };
  const fingerprint = fingerprintFromEvidence("warn", null, message, [evidence]);
  expect(fingerprint).toBeDefined();
  expect(fingerprintFromEvidence("warn", null, message, [{
    ...evidence,
    missingHost: "openuncensored",
    completedStep: true,
    reportedUsage: { finishReason: "tool-calls", inputTokens: 8377 },
  }])).toBe(fingerprint);
  expect(fingerprintFromEvidence("warn", null, message, [{
    ...evidence,
    upstreamCostEvidence: "router-name-unlisted",
  }])).not.toBe(fingerprint);
});

it("groups an IndexedDB failure across keys while keeping the failing stage", () => {
  const message = "[client] [storage] indexedDB.get failed";
  const evidence = {
    platform: "web",
    indexedDbStage: "open-request",
    errorName: "UnknownError",
    errorMessage: "Internal error.",
  };
  const fingerprint = fingerprintFromEvidence("warn", null, message, [evidence]);
  expect(fingerprint).toBeDefined();
  expect(fingerprintFromEvidence("warn", null, message, [{
    ...evidence,
    route: "/en/threads",
    key: "editable-draft",
    fallbackValueFound: true,
    indexedDbOpenRetried: true,
  }])).toBe(fingerprint);
  expect(fingerprintFromEvidence("warn", null, message, [{
    ...evidence,
    indexedDbStage: "read-request",
  }])).not.toBe(fingerprint);
});

it("groups refused WebSocket upgrades by shape, not by request, retry link or timing", () => {
  const message = "[WS] Authenticated upgrade failed";
  const first = {
    status: 426,
    requestId: "cbce5c02-e105-4646-906d-652eb5e5d8cc",
    clientRetry: false,
    authElapsedMs: 0,
    handshakeElapsedMs: 0,
    browserHandshake: true,
    requestedChannel: false,
    socketAuthSource: "guest",
  };
  const retry = {
    ...first,
    requestId: "822140ff-f60c-4c15-a5cd-aee3cbfe493c",
    firstDropRequestId: "cbce5c02-e105-4646-906d-652eb5e5d8cc",
    clientRetry: true,
    authElapsedMs: 38,
    handshakeElapsedMs: 39,
  };
  const hash = fingerprintFromEvidence("warn", null, message, [first]);
  expect(hash).toBeDefined();
  expect(fingerprintFromEvidence("warn", null, message, [retry])).toBe(hash);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...first, socketAuthSource: "browser-session" },
    ]),
  ).not.toBe(hash);
});

it("groups scraper recovery after a failed request-mode attempt", () => {
  const message = "Fetch URL recovered via scraper browser mode";
  const evidence = {
    provider: "scrappey",
    phases: [
      { mode: "request", ok: false, failureStage: "proxy-headers" },
      { mode: "browser", ok: true },
    ],
  };
  const fingerprint = fingerprintFromEvidence("warn", null, message, [evidence]);
  expect(fingerprint).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...evidence, elapsedMs: 28_000, requestedPathTag: "another-path" },
    ]),
  ).toBe(fingerprint);
});

it("groups the same tool permission decision across whitelist snapshots", () => {
  const message = "[RouteExecute] execute-tool denied by permission cascade";
  const evidence = {
    reason: "not_in_whitelist",
    targetAlias: "[unrecognized]",
    targetLookupFailed: true,
    callerPlatform: "ai",
    callerRoles: ["customer", "public"],
    rootFolderId: "private",
    isPublic: false,
    headless: false,
    hasFavorite: false,
    hasSkill: true,
    folderDeniesTarget: false,
  };
  const one = fingerprintFromEvidence("warn", null, message, [
    { ...evidence, toolName: "fabricated-one", whitelistSize: 20 },
  ]);
  expect(one).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      {
        ...evidence,
        toolName: "fabricated-two",
        whitelistSize: 164,
        callerRoles: ["public", "customer"],
      },
    ]),
  ).toBe(one);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...evidence, targetAlias: "cortex-read", targetLookupFailed: false },
    ]),
  ).not.toBe(one);
  expect(
    fingerprintFromEvidence("warn", null, message, [{ ...evidence, reason: "denied_by_folder" }]),
  ).not.toBe(one);
});

it("groups model shortfalls by provider and budget evidence across amounts and models", () => {
  const message = "[AI Stream] Model charge exceeded spendable balance";
  const evidence = {
    apiProvider: "openuncensored",
    chargeExceedsTurnBudget: false,
    spentElsewhereDuringTurn: 4.78,
    balanceEvidence: { settlesTurnHolds: true, billingBasis: "upstream_cost" },
  };
  const one = fingerprintFromEvidence("warn", null, message, [
    { ...evidence, requestedCredits: 20, model: "model-a" },
  ]);
  expect(one).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...evidence, requestedCredits: 5, spentElsewhereDuringTurn: 2.6, model: "model-b" },
    ]),
  ).toBe(one);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...evidence, chargeExceedsTurnBudget: true },
    ]),
  ).not.toBe(one);
  expect(
    fingerprintFromEvidence("warn", null, message, [{ ...evidence, spentElsewhereDuringTurn: 0 }]),
  ).not.toBe(one);
  expect(
    fingerprintFromEvidence("warn", null, message, [{ ...evidence, apiProvider: "openrouter" }]),
  ).not.toBe(one);
});

it("groups a denied microphone prompt across devices with the same permission evidence", () => {
  const message = "[client] STT: Microphone stream unavailable";
  const evidence = {
    errorName: "NotAllowedError",
    operation: "startRecording",
    permissionState: "prompt",
    promptDismissed: true,
    isSecureContext: true,
    isEmbeddedDocument: false,
    hasMediaDevices: true,
    platform: "web",
  };
  const one = fingerprintFromEvidence("warn", null, message, [
    { ...evidence, audioInputCount: 1, durationMs: 200 },
  ]);
  expect(one).toBeDefined();
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...evidence, audioInputCount: 2, durationMs: 500 },
    ]),
  ).toBe(one);
  expect(
    fingerprintFromEvidence("warn", null, message, [
      { ...evidence, permissionState: "denied", promptDismissed: false },
    ]),
  ).not.toBe(one);
});

it("groups guest lead deadlines by failing phase across operations and requests", () => {
  const message = "Anonymous lead lookup failed in middleware";
  const evidence = {
    driverFailure: "Guest lead database deadline exceeded",
    stage: "lookup",
    databaseDeadlinePhase: "checkout",
    status: 503,
    method: "GET",
    flight: false,
    fetchMode: "navigate",
  };
  const group = fingerprintFromEvidence("error", "GuestLeadDatabaseDeadlineError", message, [
    { ...evidence, path: "/en-US/path-one", leadCheckoutWaiting: 15 },
  ]);
  expect(group).toBeDefined();
  expect(fingerprintFromEvidence("error", "GuestLeadDatabaseDeadlineError", message, [
    { ...evidence, path: "/de-DE/path-two", leadCheckoutWaiting: 80 },
  ])).toBe(group);
  expect(fingerprintFromEvidence("error", "GuestLeadDatabaseDeadlineError", message, [
    { ...evidence, status: 200, method: "HEAD", flight: true, fetchMode: "cors" },
  ])).toBe(group);
  expect(fingerprintFromEvidence(
    "error",
    "GuestLeadDatabaseDeadlineError",
    "Anonymous lead creation failed in middleware",
    [{ ...evidence, stage: "provision" }],
  )).toBe(group);
  expect(fingerprintFromEvidence(
    "error",
    "GuestLeadDatabaseDeadlineError",
    "Guest attribution failed in middleware",
    [{ ...evidence, attributionPhase: "record-touch" }],
  )).not.toBe(group);
  expect(fingerprintFromEvidence("error", "GuestLeadDatabaseDeadlineError", message, [
    { ...evidence, databaseDeadlinePhase: "lookup" },
  ])).not.toBe(group);
  expect(fingerprintFromEvidence("error", "GuestLeadDatabaseDeadlineError", message, [
    { ...evidence, driverFailure: "Connection terminated" },
  ])).toBeUndefined();
});

it("groups proxy failures only when the upstream identified lead middleware", () => {
  const message = "[Proxy] Upstream returned an HTTP failure";
  const evidence = {
    upstreamFailureBoundary: "lead-middleware",
    leadFailurePhase: "provision",
    status: 503,
    method: "GET",
    requestKind: "document",
  };
  const group = fingerprintFromEvidence("error", null, message, [
    { ...evidence, path: "/en-US/path-one", targetPort: 3001 },
  ]);
  expect(group).toBeDefined();
  expect(fingerprintFromEvidence("error", null, message, [
    { ...evidence, path: "/de-DE/path-two", targetPort: 3002, method: "HEAD", requestKind: "flight" },
  ])).toBe(group);
  expect(fingerprintFromEvidence("error", null, message, [
    { ...evidence, leadFailurePhase: "lookup" },
  ])).not.toBe(group);
  expect(fingerprintFromEvidence("error", null, message, [
    { ...evidence, upstreamFailureBoundary: "correlated-upstream-response" },
  ])).toBeUndefined();
});

it("groups classified upstream failures across models, requests and stream phases", () => {
  const message = "[AI Stream] Provider emitted error part";
  const sample = {
    apiProvider: "openuncensored",
    errorPartPhase: "before-output",
    upstreamReason: "errors.upstreamConnectionClosed",
    model: "glm",
    providerRequestId: "first",
  };
  const key = fingerprintFromEvidence("error", null, message, [sample]);
  expect(key).toBeDefined();
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...sample, model: "qwen", providerRequestId: "next" },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...sample, errorPartPhase: "after-answer-text" },
    ]),
  ).toBe(key);
  expect(
    fingerprintFromEvidence("error", null, message, [
      { ...sample, upstreamReason: null },
    ]),
  ).toBeUndefined();
});
