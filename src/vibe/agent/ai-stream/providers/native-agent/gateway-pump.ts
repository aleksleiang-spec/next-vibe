import "server-only";

import type { LanguageModelV4StreamPart } from "@ai-sdk/provider";
import { type ModelMessage, safeValidateTypes } from "@ai-sdk/provider-utils";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
} from "next-vibe/core/route/response.schema";
import type { CoreTool } from "next-vibe/platforms/ai/tools-loader";
import type { MCPToolCallResult } from "next-vibe/platforms/mcp/types";
import { z } from "zod";

import type { AiStreamT } from "../../stream/i18n";
import type { RunToolCall } from "./tool-gateway";

interface CallAcknowledgement {
  requiresConfirmation: boolean;
}

interface ResultAcknowledgement {
  stop: boolean;
}

function result(text: string, isError = false): MCPToolCallResult {
  return { content: [{ type: "text", text }], isError };
}

/** The pump persists tool calls and results in the same order as CLI text. */
export class NativeGatewayPump {
  private sequence = 0;
  private readonly callAcks = new Map<
    string,
    (ack: CallAcknowledgement) => void
  >();
  private readonly resultAcks = new Map<
    string,
    (ack: ResultAcknowledgement) => void
  >();

  constructor(
    readonly tools: Record<string, CoreTool>,
    private readonly messages: ModelMessage[],
    private readonly streamRunId: string,
    private readonly t: AiStreamT,
  ) {}

  acknowledgeCall(id: string, requiresConfirmation: boolean): void {
    this.callAcks.get(id)?.({ requiresConfirmation });
  }

  acknowledgeResult(id: string, stop: boolean): boolean {
    const ack = this.resultAcks.get(id);
    ack?.({ stop });
    return ack !== undefined;
  }

  async dispatch(params: {
    request: RunToolCall;
    emit(part: LanguageModelV4StreamPart): void;
    endTurn(): void;
  }): Promise<MCPToolCallResult> {
    const { request, emit, endTurn } = params;
    const { name, tool, arguments: args, signal } = request;
    if (signal.aborted) {
      return result(this.t("errors.userDeclinedTool"), true);
    }
    const toolCallId = `${this.streamRunId}:${++this.sequence}`;
    const callAck = this.awaitAck(this.callAcks, toolCallId, signal);
    emit({
      type: "tool-call",
      toolName: name,
      toolCallId,
      input: JSON.stringify(args),
      providerExecuted: true,
    });
    const admitted = await callAck;
    if (!admitted || signal.aborted) {
      return result(this.t("errors.userDeclinedTool"), true);
    }

    if (admitted.requiresConfirmation) {
      endTurn();
    }
    const invalid = (): ErrorResponseType =>
      fail({
        message: this.t("errors.toolExecutionFailed"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    const validated = await safeValidateTypes({
      value: args,
      schema: tool.inputSchema,
    });
    const executed = admitted.requiresConfirmation
      ? { result: { status: "waiting_for_confirmation", toolName: name } }
      : validated.success && tool.execute && !signal.aborted
        ? await Promise.resolve()
            .then(() =>
              tool.execute?.(validated.value, {
                toolCallId,
                messages: this.messages,
                abortSignal: signal,
                context: {},
              }),
            )
            .catch(() =>
              fail({
                message: this.t("errors.toolExecutionFailed"),
                errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
              }),
            )
        : invalid();
    const encoded = JSON.stringify(executed ?? null);
    const output = z.json().safeParse(JSON.parse(encoded)).data ?? null;

    const resultAck = this.awaitAck(this.resultAcks, toolCallId, signal);
    emit({
      type: "tool-result",
      result: output ?? "null",
      toolName: name,
      toolCallId,
    });
    const wrote = await resultAck;
    if (wrote?.stop) {
      endTurn();
    }
    return result(
      JSON.stringify(output),
      typeof output === "object" &&
        output !== null &&
        "success" in output &&
        output.success === false,
    );
  }

  private async awaitAck<T>(
    pending: Map<string, (ack: T) => void>,
    id: string,
    signal: AbortSignal,
  ): Promise<T | undefined> {
    if (signal.aborted) {
      return undefined;
    }
    const wait = Promise.withResolvers<T | undefined>();
    const onAbort = (): void => wait.resolve(undefined);
    pending.set(id, wait.resolve);
    signal.addEventListener("abort", onAbort, { once: true });
    try {
      return await wait.promise;
    } finally {
      signal.removeEventListener("abort", onAbort);
      pending.delete(id);
    }
  }
}
