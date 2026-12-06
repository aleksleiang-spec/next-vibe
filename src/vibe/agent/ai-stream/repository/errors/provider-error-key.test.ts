/**
 * Upstream error parts seen on prod (2026-11-17) map to a message that tells
 * the user what to do, instead of a generic "no response".
 */

import { describe, expect, it } from "vitest";

import {
  explicitUpstreamHttpStatus,
  providerErrorTranslationKey,
  upstreamHttpFailureClass,
} from "./provider-error-key";

describe("providerErrorTranslationKey", () => {
  it("identifies the provider's per-image limit without treating a token limit as an image error", () => {
    expect(providerErrorTranslationKey("image exceeds 10 MB maximum")).toBe(
      "errors.imageTooLarge",
    );
    expect(providerErrorTranslationKey("Input exceeds 3000 tokens")).toBeNull();
  });

  it("distinguishes the HTTP request byte limit from a context token limit", () => {
    expect(
      providerErrorTranslationKey(
        '{"error":{"code":"upstream_rejected_request","message":"Upstream returned 413 Request Entity Too Large"}}',
      ),
    ).toBe("errors.providerRequestTooLarge");
    expect(
      providerErrorTranslationKey(
        'HTTP 413 {"error":{"code":"upstream_rejected_request"}}',
      ),
    ).toBe("errors.providerRequestTooLarge");
    expect(providerErrorTranslationKey("The request took 413 ms")).toBeNull();
  });

  it("gives the user a recovery path for a provider's image decoding failure", () => {
    expect(
      providerErrorTranslationKey(
        "Image not valid. The image data could not be decoded. Send a complete base64 encoded image.",
      ),
    ).toBe("errors.providerInvalidImage");
  });

  it("overloads and outages say retry or switch", () => {
    expect(
      providerErrorTranslationKey(
        "Model is temporarily overloaded. Please try again after 5 seconds or choose another model.",
      ),
    ).toBe("errors.providerBusy");
    expect(
      providerErrorTranslationKey(
        "The requested service is temporarily unavailable. Please try again later.",
      ),
    ).toBe("errors.providerBusy");
  });

  it("reports a provider key spend cap separately from a generic 429", () => {
    expect(
      providerErrorTranslationKey(
        'HTTP 429: {"error":{"code":"api_key_usd_limit","message":"Projected spend exceeds the limit"}}',
      ),
    ).toBe("errors.providerCreditsUnavailable");
    expect(
      providerErrorTranslationKey(
        'HTTP 429: {"error":{"code":"rate_limit_exceeded"}}',
      ),
    ).toBe("errors.providerBusy");
  });

  it("a stalled upstream stream reads as a dropped connection, not overload", () => {
    // OpenUncensored mid-stream error part, prod 2026-12-04 (GLM 5.3 Uncensored)
    expect(providerErrorTranslationKey("stream stalled (ReadTimeout)")).toBe(
      "errors.upstreamConnectionClosed",
    );
    expect(providerErrorTranslationKey("Gateway timed out (504)")).toBe(
      "errors.providerBusy",
    );
  });

  it("provider moderation reads as a content filter", () => {
    expect(
      providerErrorTranslationKey(
        "Upstream error from Alibaba: Output data may contain inappropriate content.",
      ),
    ).toBe("errors.contentFiltered");
    expect(
      providerErrorTranslationKey("Gemini finished with PROHIBITED_CONTENT"),
    ).toBe("errors.contentFiltered");
  });

  it("an upstream account / edge refusal reads as model unavailable", () => {
    expect(
      providerErrorTranslationKey(
        "This request requires more credits, or fewer max_tokens. You requested up to 935342 tokens, but can only afford 767542.",
      ),
    ).toBe("errors.modelUnavailable");
    expect(
      providerErrorTranslationKey(
        'FreedomGPT edge returned 403 "Attention Required! | Cloudflare" (Cloudflare block/challenge)',
      ),
    ).toBe("errors.modelUnavailable");
  });

  it("offers another model when the provider exhausts its worker resources", () => {
    expect(
      providerErrorTranslationKey(
        'HTTP 546 {"error":{"code":"WORKER_RESOURCE_LIMIT","message":"Request failed to acquire compute resources"}}',
      ),
    ).toBe("errors.modelUnavailable");
    expect(providerErrorTranslationKey("Request took 546 ms")).toBeNull();
  });

  it("offers another model when NanoGPT retires a route", () => {
    expect(
      providerErrorTranslationKey(
        'HTTP 410 {"error":{"code":"model_retired"}}',
      ),
    ).toBe("errors.modelUnavailable");
  });

  it("offers another model when the provider has no route for the attachment", () => {
    expect(
      providerErrorTranslationKey(
        'HTTP 400 {"error":{"message":"No available route for this model supports non-text media input","type":"invalid_request_error"}}',
      ),
    ).toBe("mediaCompatibility.providerMediaUnsupported");
    expect(
      providerErrorTranslationKey("Request contains non-text media input"),
    ).toBeNull();
  });

  it("a malformed tool call says the partial reply is saved and to continue", () => {
    // NanoGPT, prod 2026-11-20 (GLM 5.3 Uncensored, two support reports)
    expect(
      providerErrorTranslationKey(
        "Partial response received, but the final tool call was malformed and was not executed.",
      ),
    ).toBe("errors.malformedToolCall");
    expect(
      providerErrorTranslationKey("Invalid tool call: arguments are not JSON"),
    ).toBe("errors.malformedToolCall");
    expect(
      providerErrorTranslationKey(
        "Upstream error: The model generated a tool call with mismatched argument types. Retry the request.",
      ),
    ).toBe("errors.malformedToolCall");
    expect(
      providerErrorTranslationKey("Request has a mismatched argument type"),
    ).toBeNull();
  });

  it("a context-length overflow tells the user to shorten or switch model", () => {
    // Parasail via Uncensored LM, prod 2026-11-25 (248k-char pasted message)
    expect(
      providerErrorTranslationKey(
        'Parasail API error: 400 - {"error":{"message":"This model\'s maximum context length is 65536 tokens. However, you requested 1000 output tokens and your prompt contains at least 64537 input tokens, for a total of at least 65537 tokens. Please reduce the length of the input prompt or the number of requested output tokens. (parameter=input_tokens, value=64537)","type":"BadRequestError","param":"input_tokens","code":400}}',
      ),
    ).toBe("errors.contextTooLong");
  });

  it("tells the user the response connection was interrupted when the stream stops", () => {
    expect(
      providerErrorTranslationKey("The model stopped responding. Please retry."),
    ).toBe("errors.upstreamConnectionClosed");
    expect(
      providerErrorTranslationKey("Stream interrupted: peer closed connection"),
    ).toBe("errors.upstreamConnectionClosed");
  });

  it("recognizes incomplete tool frames and missing argument tags", () => {
    expect(
      providerErrorTranslationKey("Invalid tool call: missing argument opening tag"),
    ).toBe("errors.malformedToolCall");
    expect(
      providerErrorTranslationKey("Upstream emitted an incomplete Kimi tools frame"),
    ).toBe("errors.malformedToolCall");
  });

  it("unknown or missing provider errors fall back to the caller's message", () => {
    expect(providerErrorTranslationKey(null)).toBeNull();
    expect(
      providerErrorTranslationKey("Something unexpected happened upstream."),
    ).toBeNull();
  });

  it("uses the status of an upstream attempt when its text is generic", () => {
    expect(providerErrorTranslationKey("Internal server error", 500)).toBe(
      "errors.providerBusy",
    );
    const gatewayError = "HTTP 502 Cloudflare";
    expect(providerErrorTranslationKey(gatewayError)).toBe(
      "errors.modelUnavailable",
    );
    expect(
      providerErrorTranslationKey(gatewayError, explicitUpstreamHttpStatus(gatewayError)),
    ).toBe("errors.providerBusy");
    expect(providerErrorTranslationKey("Upstream refused the request", 403)).toBeNull();
    expect(providerErrorTranslationKey("The request took 500 ms")).toBeNull();
    expect(providerErrorTranslationKey("insufficient API credits", 503)).toBe(
      "errors.providerCreditsUnavailable",
    );
    expect(upstreamHttpFailureClass(429)).toBe("rate-limit");
    expect(upstreamHttpFailureClass(529)).toBe("upstream-overload");
    expect(upstreamHttpFailureClass(504)).toBe("upstream-timeout");
    expect(upstreamHttpFailureClass(502)).toBe(upstreamHttpFailureClass(500));
  });
});
