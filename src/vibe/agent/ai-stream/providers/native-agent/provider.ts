/**
 * Native agent provider: the real Claude Code CLI with its own tools and loop, as a LanguageModelV4.
 *
 * One native turn is one loop step. The CLI runs headless (`claude -p --output-format stream-json`) in the
 * thread's scratch folder, gets our system prompt appended to its own, and receives the vibe thread as a
 * seed transcript on stdin (slice 2: a fresh session every turn, no vibe tools). Its stream maps to stream
 * parts through NativePartsMapper, so the loop, message rows, WS events and billing need nothing special.
 */

import "server-only";

import type {
  LanguageModelV4,
  LanguageModelV4CallOptions,
  LanguageModelV4Content,
  LanguageModelV4GenerateResult,
  LanguageModelV4StreamPart,
  LanguageModelV4StreamResult,
} from "@ai-sdk/provider";
import type { EndpointLogger } from "next-vibe/logger/types";

import type { ToolExecutionContext } from "../../../../core/execution-context";
import { CodingAgentProvider } from "../../../coding-agent/enum";
import { StructuredRun } from "../../../coding-agent/runtime/structured-run";
import { withPartsFixture } from "../../testing/claude-code-fixture-store";
import { logProviderRequest } from "../shared/debug-file-logger";
import { NativePartsMapper } from "./parts-mapper";
import { buildNativeSeed } from "./seed-transcript";
import type { NativeCli } from "./tool-name";
import {
  createRunDirs,
  removeRunDir,
  saveAttachment,
  writeRunFile,
} from "./workspace";

/** What the loop knows about this run that the CLI needs. Bound at provider creation in setup. */
export interface NativeRunContext {
  /** Spend cap of the turn in USD (from the caller's credits), null = none. */
  budgetUsd: number | null;
  /** Root of thread workspaces and run folders. */
  workspaceRoot: string;
}

export interface NativeAgentOptions {
  /** CLI binary; tests point it at a fake. */
  claudeBin?: string;
}

/** `claude:claude-sonnet-5-5` to its CLI and model. Only Claude in slice 2. */
export function parseNativeModel(
  providerModel: string,
): { cli: NativeCli; model: string } | null {
  const [cli, ...rest] = providerModel.split(":");
  const model = rest.join(":");
  return cli === "claude" && model ? { cli, model } : null;
}

export function claudeNativeArgs(params: {
  model: string;
  /** New session id, or the session to resume (slice 3b, see sync-plan.ts). */
  sessionId: string;
  resume?: boolean;
  systemPromptFile: string;
  budgetUsd: number | null;
}): string[] {
  return [
    "-p",
    "--output-format",
    "stream-json",
    "--verbose",
    "--include-partial-messages",
    ...(params.resume
      ? ["--resume", params.sessionId]
      : ["--session-id", params.sessionId]),
    "--model",
    params.model,
    "--append-system-prompt-file",
    params.systemPromptFile,
    // An updated prompt replaces the recorded one on resume (slice 3).
    "--system-prompt-snapshot",
    "off",
    // The host's CLAUDE.md, hooks, settings and MCP servers never leak in.
    "--setting-sources",
    "",
    "--strict-mcp-config",
    "--permission-mode",
    "acceptEdits",
    ...(params.budgetUsd !== null && params.budgetUsd > 0
      ? ["--max-budget-usd", params.budgetUsd.toFixed(4)]
      : []),
  ];
}

export function createNativeAgent(
  logger: EndpointLogger,
  toolExecutionContext: ToolExecutionContext,
  nativeRun: NativeRunContext,
  options: NativeAgentOptions = {},
): { chat: (modelId: string) => LanguageModelV4 } {
  return {
    chat: (modelId: string): LanguageModelV4 =>
      new NativeAgentLanguageModel(
        modelId,
        logger,
        toolExecutionContext,
        nativeRun,
        options,
      ),
  };
}

class NativeAgentLanguageModel implements LanguageModelV4 {
  readonly specificationVersion = "v4" as const;
  // eslint-disable-next-line i18next/no-literal-string -- provider identifier
  readonly provider = "native-agent";
  readonly supportedUrls: Record<string, RegExp[]> = {};

  constructor(
    readonly modelId: string,
    private readonly logger: EndpointLogger,
    private readonly toolExecutionContext: ToolExecutionContext,
    private readonly nativeRun: NativeRunContext,
    private readonly options: NativeAgentOptions,
  ) {}

  async doGenerate(
    options: LanguageModelV4CallOptions,
  ): Promise<LanguageModelV4GenerateResult> {
    const { stream } = await this.doStream(options);
    let text = "";
    let finish: Extract<LanguageModelV4StreamPart, { type: "finish" }> | null =
      null;
    const reader = stream.getReader();
    let read = await reader.read();
    while (!read.done) {
      if (read.value.type === "text-delta") {
        text += read.value.delta;
      } else if (read.value.type === "finish") {
        finish = read.value;
      }
      read = await reader.read();
    }
    const content: LanguageModelV4Content[] = text
      ? [{ type: "text", text }]
      : [];
    return {
      content,
      finishReason: finish?.finishReason ?? {
        unified: "other",
        raw: undefined,
      },
      usage: finish?.usage ?? {
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: 0,
          cacheWrite: 0,
        },
        outputTokens: { total: 0, text: undefined, reasoning: undefined },
      },
      ...(finish?.providerMetadata
        ? { providerMetadata: finish.providerMetadata }
        : {}),
      warnings: [],
    };
  }

  async doStream(
    options: LanguageModelV4CallOptions,
  ): Promise<LanguageModelV4StreamResult> {
    const stream = await withPartsFixture<LanguageModelV4StreamPart>(
      this.toolExecutionContext,
      this.modelId,
      () => Promise.resolve(this.liveStream(options)),
    );
    return { stream };
  }

  private liveStream(
    options: LanguageModelV4CallOptions,
  ): ReadableStream<LanguageModelV4StreamPart> {
    const parsed = parseNativeModel(this.modelId);
    const { logger, nativeRun, modelId } = this;
    const threadId = this.toolExecutionContext.threadId;
    const claudeBin = this.options.claudeBin ?? "claude";
    const abortSignal = options.abortSignal;

    return new ReadableStream<LanguageModelV4StreamPart>({
      async start(controller): Promise<void> {
        controller.enqueue({ type: "stream-start", warnings: [] });
        if (!parsed) {
          controller.enqueue({
            type: "error",
            error: new Error(
              // eslint-disable-next-line i18next/no-literal-string -- configuration error
              `Unknown native agent model: ${modelId}`,
            ),
          });
          controller.close();
          return;
        }
        const runId = crypto.randomUUID();
        const { workspace, runDir } = createRunDirs(
          nativeRun.workspaceRoot,
          threadId,
          runId,
        );
        const mapper = new NativePartsMapper(parsed.cli);
        let attachmentIndex = 0;
        try {
          const seed = buildNativeSeed(options.prompt, (attachment) => {
            attachmentIndex += 1;
            return saveAttachment(workspace, attachmentIndex, attachment);
          });
          const systemPromptFile = writeRunFile(
            runDir,
            "system.md",
            seed.system,
          );
          const args = claudeNativeArgs({
            model: parsed.model,
            sessionId: runId,
            systemPromptFile,
            budgetUsd: nativeRun.budgetUsd,
          });
          logProviderRequest(
            "native-agent",
            JSON.stringify(
              {
                args,
                cwd: workspace,
                system: seed.system,
                prompt: seed.prompt,
              },
              null,
              2,
            ),
          );
          const run = new StructuredRun(
            {
              bin: claudeBin,
              provider: CodingAgentProvider.CLAUDE_CODE,
              args,
              progress: (): void => undefined,
              onEvent: (event): void => {
                for (const part of mapper.push(event)) {
                  controller.enqueue(part);
                }
              },
              // No wall-clock limit: only a stop or a dead process ends the turn.
              timeoutMs: null,
              stdin: seed.prompt,
            },
            { cwd: workspace, name: "native", prompt: seed.prompt },
          );
          const onAbort = (): void => {
            void run.interrupt();
          };
          if (abortSignal?.aborted) {
            run.cancel();
          } else {
            abortSignal?.addEventListener("abort", onAbort, { once: true });
          }
          run.start();
          const result = await run.result();
          abortSignal?.removeEventListener("abort", onAbort);
          logger.debug("[NativeAgent] Turn ended", {
            model: parsed.model,
            status: result.status,
            sessionId: result.threadId,
          });
        } catch (error) {
          logger.error("[NativeAgent] Turn failed to start", {
            error: error instanceof Error ? error.message : String(error),
          });
          if (!mapper.done) {
            controller.enqueue({ type: "error", error });
          }
        } finally {
          removeRunDir(runDir);
          controller.close();
        }
      },
    });
  }
}
