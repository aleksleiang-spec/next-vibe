/**
 * Tolerant message-schema parsing: valid messages parse into typed
 * ChatMessage, legacy/garbage shapes are skipped or field-dropped — a
 * message-history parse must never throw.
 */

import { describe, expect, it } from "bun:test";

import {
  NATIVE_CLIS,
  nativeToolName,
  parseNativeToolName,
} from "../ai-stream/providers/native-agent/tool-name";
import { ChatMessageRole } from "./enum";
import {
  chatMessageTolerantSchema,
  messageHistoryTolerantSchema,
  messageMetadataSchema,
} from "./message-schema";

const validMessage = {
  id: "11111111-1111-4111-8111-111111111111",
  threadId: "22222222-2222-4222-8222-222222222222",
  role: ChatMessageRole.USER,
  content: "hello",
  parentId: null,
  sequenceId: null,
  isAI: false,
  model: null,
  skill: null,
  metadata: { totalTokens: 42 },
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("messageMetadataSchema", () => {
  it("keeps transport request tokens in local stream failure evidence", () => {
    const event = { key: "errorTypes.external_service_error", status: 500 };
    expect(
      messageMetadataSchema.parse({
        clientStreamFailure: {
          ...event,
          requestId: "r12345678-fixturetoken",
          reportedByTransport: true,
        },
      }).clientStreamFailure,
    ).toEqual({
      ...event,
      requestId: "r12345678-fixturetoken",
      reportedByTransport: true,
    });
    const malformed = messageMetadataSchema.parse({
      clientStreamFailure: {
        ...event,
        requestId: "a malformed token",
        reportedByTransport: "yes",
      },
    }).clientStreamFailure;
    expect(malformed?.requestId).toBeUndefined();
    expect(malformed?.reportedByTransport).toBeUndefined();
    expect(malformed?.status).toBe(500);
  });

  it("parses valid metadata into specific types", () => {
    const result = messageMetadataSchema.parse({
      totalTokens: 42,
      streamError: { key: "errorTypes.external_service_error", status: 502 },
      toolCall: {
        toolCallId: "call_1",
        toolName: "generate_image",
        args: { prompt: "a cat" },
        result: { imageUrl: "https://x/y.png" },
        status: "completed",
      },
      generatedMedia: {
        type: "image",
        url: "https://x/y.png",
        prompt: "a cat",
        modelId: "flux",
        creditCost: 1,
      },
    });
    expect(result.totalTokens).toBe(42);
    expect(result.streamError).toEqual({
      key: "errorTypes.external_service_error",
      status: 502,
    });
    expect(result.toolCall?.toolName).toBe("generate_image");
    expect(result.generatedMedia?.type).toBe("image");
  });

  it("drops fields with legacy/invalid shapes instead of failing", () => {
    const result = messageMetadataSchema.parse({
      totalTokens: "not-a-number",
      streamError: { key: 3, status: "invalid" },
      toolCall: { legacy: "shape without toolCallId" },
      generatedMedia: { type: "hologram" },
      isStreaming: false,
      unknownLegacyKey: { deeply: ["nested", "junk"] },
    });
    expect(result.totalTokens).toBeUndefined();
    expect(result.streamError).toBeUndefined();
    expect(result.toolCall).toBeUndefined();
    expect(result.generatedMedia).toBeUndefined();
    expect(result.isStreaming).toBe(false);
  });

  it.each(NATIVE_CLIS)(
    "keeps %s tool provenance and supports older rows",
    (cli) => {
      const native = { cli, tool: "Write" };
      const toolName = nativeToolName(cli, native.tool);
      const toolCall = {
        toolCallId: "call_1",
        toolName,
        args: {},
        result: "ok",
      };

      expect(
        messageMetadataSchema.parse({ toolCall: { ...toolCall, native } })
          .toolCall?.native,
      ).toEqual(native);

      const historical = messageMetadataSchema.parse({ toolCall }).toolCall;
      expect(historical?.native).toBeUndefined();
      expect(parseNativeToolName(historical?.toolName ?? "")).toEqual(native);
    },
  );

  it("drops malformed native provenance while keeping the tool row", () => {
    const toolCall = {
      toolCallId: "call_1",
      toolName: "native:claude:Write",
      args: {},
      result: "ok",
    };
    const result = messageMetadataSchema.parse({
      toolCall: { ...toolCall, native: { cli: "removed", tool: "Write" } },
    });
    expect(result.toolCall).toMatchObject(toolCall);
    expect(result.toolCall?.native).toBeUndefined();
    expect(parseNativeToolName("generate_image")).toBeUndefined();
    expect(parseNativeToolName("native:unrecognized:Write")).toBeUndefined();
    expect(parseNativeToolName("native:claude:")).toBeUndefined();
  });

  it("preserves valid streamError.allowance and drops malformed allowance tolerantly", () => {
    const valid = messageMetadataSchema.parse({
      streamError: {
        key: "errorTypes.payment_required",
        status: 402,
        allowance: {
          scope: "inFlight",
          remaining: 0,
          resetsAt: "2026-11-30T00:00:00.000Z",
        },
      },
    });
    expect(valid.streamError).toEqual({
      key: "errorTypes.payment_required",
      status: 402,
      allowance: {
        scope: "inFlight",
        remaining: 0,
        resetsAt: "2026-11-30T00:00:00.000Z",
      },
    });

    const malformed = messageMetadataSchema.parse({
      streamError: {
        key: "errorTypes.payment_required",
        status: 402,
        allowance: { scope: "bogus" },
      },
    });
    expect(malformed.streamError).toEqual({
      key: "errorTypes.payment_required",
      status: 402,
      allowance: undefined,
    });
  });

  it("preserves a stream-error run ID and tolerates malformed legacy values", () => {
    const runId = "2bab9c2c-f919-4d96-8bc0-863b90d99e91";
    const streamError = {
      key: "errorTypes.external_service_error",
      status: 500,
    };

    expect(
      messageMetadataSchema.parse({ streamError: { ...streamError, runId } })
        .streamError?.runId,
    ).toBe(runId);
    expect(
      messageMetadataSchema.parse({ streamError: { ...streamError, runId: 7 } })
        .streamError,
    ).toMatchObject(streamError);
  });

  it("keeps tool calls referencing removed model ids in pipelineSteps", () => {
    const result = messageMetadataSchema.parse({
      pipelineSteps: [
        { type: "stt", modelId: "removed-model-from-2024", creditCost: 0.5 },
      ],
    });
    expect(result.pipelineSteps).toHaveLength(1);
  });
});

describe("chatMessageTolerantSchema", () => {
  it("parses a valid message and coerces dates", () => {
    const parsed = chatMessageTolerantSchema.parse(validMessage);
    expect(parsed.id).toBe(validMessage.id);
    expect(parsed.content).toBe("hello");
    expect(parsed.createdAt).toBeInstanceOf(Date);
    expect(parsed.upvotes).toBe(0);
  });

  it("coerces array content (AI SDK multi-part) to a JSON string", () => {
    const parsed = chatMessageTolerantSchema.parse({
      ...validMessage,
      content: [{ type: "text", text: "hi" }],
    });
    expect(parsed.content).toBe(JSON.stringify([{ type: "text", text: "hi" }]));
  });

  it("tolerates bad optional fields and garbage metadata", () => {
    const parsed = chatMessageTolerantSchema.parse({
      ...validMessage,
      parentId: 12345,
      upvotes: "many",
      createdAt: "not-a-date",
      metadata: "corrupted-string-metadata",
    });
    expect(parsed.parentId).toBeNull();
    expect(parsed.upvotes).toBe(0);
    expect(parsed.createdAt).toBeInstanceOf(Date);
    expect(parsed.metadata).toEqual({});
  });

  it("rejects messages missing core identity fields", () => {
    const parsed = chatMessageTolerantSchema.safeParse({
      role: ChatMessageRole.USER,
      content: "orphan",
    });
    expect(parsed.success).toBe(false);
  });
});

describe("messageHistoryTolerantSchema", () => {
  it("keeps valid messages and skips legacy shapes without throwing", () => {
    const result = messageHistoryTolerantSchema.parse([
      validMessage,
      { totally: "wrong shape" },
      null,
      "a string",
      42,
      { ...validMessage, id: "33333333-3333-4333-8333-333333333333" },
    ]);
    expect(result).toHaveLength(2);
    expect(result[0]?.id).toBe(validMessage.id);
  });

  it("returns [] for null/undefined input", () => {
    expect(messageHistoryTolerantSchema.parse(null)).toEqual([]);
    expect(messageHistoryTolerantSchema.parse(undefined)).toEqual([]);
  });
});
