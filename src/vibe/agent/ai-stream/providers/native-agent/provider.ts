/** Runs native CLI turns as one streaming SDK step with a persisted checkpoint. */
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
import { AntigravityResumeMismatchError } from "../../../coding-agent/providers/antigravity/run";
import { CodexResumeMismatchError } from "../../../coding-agent/providers/codex/run";
import type { NativeEvent } from "../../../coding-agent/runtime/native-events";
import { StructuredRun } from "../../../coding-agent/runtime/structured-run";
import type { RunResult } from "../../../coding-agent/types";
import type { NativeRunMeterPort } from "../../repository/core/native-run-meter";
import { withPartsFixture } from "../../testing/claude-code-fixture-store";
import { logProviderRequest } from "../shared/debug-file-logger";
import { appendClaudeHistory, claudeTranscriptMatches } from "./claude-session";
import { createNativeCliRunner } from "./cli-runners";
import { NativePartsMapper } from "./parts-mapper";
import { nativePromptTurns } from "./seed-transcript";
import type { NativeTurnSession } from "./session";
import {
  buildNativeHistory,
  type NativeHistoryTurn,
  nativeSystemPrompt,
} from "./structured-history";
import { type RunToolGateway, startRunToolGateway } from "./tool-gateway";
import { NATIVE_CLIS, type NativeCli } from "./tool-name";
import {
  createRunDirs,
  removeRunDir,
  saveAttachment,
  writeRunFile,
} from "./workspace";

/** What the loop knows about this run that the CLI needs. Bound at provider creation in setup. */
export interface NativeRunContext {
  meter?: NativeRunMeterPort | null | undefined;
  session?: NativeTurnSession | undefined;
  repository?: string | undefined;
  /** Root of thread workspaces and run folders. */
  workspaceRoot: string;
}

export interface NativeAgentOptions {
  /** CLI binary; tests point it at a fake. */
  claudeBin?: string;
}

/** Legacy Claude Code IDs are aliases of the same native transport. */
export function parseNativeModel(
  providerModel: string,
): { cli: NativeCli; model: string } | null {
  if (providerModel.startsWith("claude-") && !providerModel.includes(":")) {
    return { cli: "claude", model: providerModel };
  }
  const [prefix, ...rest] = providerModel.split(":");
  const cli = NATIVE_CLIS.find((candidate) => candidate === prefix);
  const model = rest.join(":");
  return cli && model ? { cli, model } : null;
}

export function claudeNativeArgs(params: {
  model: string;
  /** New session id, or the session to resume (slice 3b, see sync-plan.ts). */
  sessionId: string;
  resume?: boolean;
  systemPromptFile: string;
  budgetUsd: number | null;
  scratch?: boolean;
  mcpConfigFile?: string;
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
    ...(params.mcpConfigFile
      ? ["--mcp-config", params.mcpConfigFile, "--allowedTools", "mcp__vibe__*"]
      : []),
    "--permission-mode",
    "acceptEdits",
    ...(params.scratch ? ["--disallowedTools", "Bash"] : []),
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
    const cancelled = new AbortController();
    const abortSignal = AbortSignal.any([
      cancelled.signal,
      ...(options.abortSignal ? [options.abortSignal] : []),
      ...(nativeRun.meter ? [nativeRun.meter.signal] : []),
    ]);
    let consumerCancelled = false;

    return new ReadableStream<LanguageModelV4StreamPart>({
      cancel(): void {
        consumerCancelled = true;
        cancelled.abort();
      },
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
        const dirs = createRunDirs(
          nativeRun.workspaceRoot,
          threadId,
          runId,
          nativeRun.repository,
        );
        const { workspace, runDir, scratch } = dirs;
        const mapper = new NativePartsMapper(parsed.cli);
        nativeRun.meter?.liveTurnStarted?.();
        let attachmentIndex = 0;
        let gateway: RunToolGateway | undefined;
        let gatewayEnded = false;
        let interrupt: (() => Promise<boolean>) | undefined;
        try {
          const storeAttachment = (
            attachment: Parameters<typeof saveAttachment>[2],
          ): string => {
            attachmentIndex += 1;
            return saveAttachment(scratch, runId, attachmentIndex, attachment);
          };
          const claimed = await nativeRun.session?.claim({
            cli: parsed.cli,
            model: parsed.model,
            workspace,
          });
          if (claimed === null || abortSignal.aborted) {
            return;
          }
          const resumed =
            claimed?.sessionId &&
            (parsed.cli !== "claude" ||
              claudeTranscriptMatches(
                workspace,
                claimed.sessionId,
                claimed.cursor,
              ))
              ? claimed
              : undefined;
          const sessionId = resumed?.sessionId ?? runId;
          const sourceHistory =
            resumed?.messages ?? nativeRun.session?.fullHistory;
          const seed = sourceHistory
            ? await buildNativeHistory(sourceHistory, storeAttachment)
            : ((): { history: NativeHistoryTurn[]; prompt: string } => {
                const { blocks } = nativePromptTurns(
                  options.prompt,
                  storeAttachment,
                );
                const latest = blocks.at(-1);
                const latestUser =
                  latest?.role === "user" ? blocks.pop() : undefined;
                return {
                  history: blocks.map(({ role, text }) => ({
                    role,
                    content: text,
                  })),
                  prompt: latestUser?.text ?? "Continue from the last turn.",
                };
              })();
          const system = nativeSystemPrompt(options.prompt);
          nativeRun.meter?.noteSeedChars(
            system.length +
              seed.prompt.length +
              seed.history.reduce(
                (total, turn) => total + turn.content.length,
                0,
              ),
          );
          logProviderRequest(
            "native-agent",
            JSON.stringify(
              {
                cli: parsed.cli,
                model: parsed.model,
                resumed: !!resumed,
                cwd: workspace,
                system,
                history: seed.history,
                prompt: seed.prompt,
              },
              null,
              2,
            ),
          );
          const onEvent = (event: NativeEvent): void => {
            nativeRun.session?.observe(event);
            const priorCost = resumed?.cumulativeCostUsd;
            const currentEvent =
              event.type === "turn-end" &&
              event.costUsd !== undefined &&
              priorCost !== null &&
              priorCost !== undefined
                ? { ...event, costUsd: Math.max(0, event.costUsd - priorCost) }
                : event;
            nativeRun.meter?.observe(currentEvent);
            if (
              gatewayEnded &&
              (event.type === "text-delta" ||
                event.type === "reasoning-delta" ||
                event.type === "tool-start")
            ) {
              return;
            }
            for (const part of mapper.push(currentEvent)) {
              if (!consumerCancelled) {
                controller.enqueue(part);
              }
            }
          };
          const pump = nativeRun.session?.gateway;
          if (pump && Object.keys(pump.tools).length > 0) {
            const started = await startRunToolGateway({
              runDir,
              logger,
              signal: abortSignal,
              tools: pump.tools,
              call: (request) =>
                pump.dispatch({
                  request,
                  emit: (part) => {
                    if (!consumerCancelled) {
                      controller.enqueue(part);
                    }
                  },
                  endTurn: () => {
                    if (!gatewayEnded && gateway) {
                      gatewayEnded = true;
                      gateway.closeAdmission();
                      void gateway.waitForIdle().then(() => interrupt?.());
                    }
                  },
                }),
            });
            if (!started.success) {
              if (!consumerCancelled && !abortSignal.aborted) {
                controller.enqueue({
                  type: "error",
                  error: new Error(started.message),
                });
              }
              return;
            }
            gateway = started.data;
          }

          let run;
          if (parsed.cli === "claude") {
            appendClaudeHistory({
              workspace,
              sessionId,
              cursor: resumed?.cursor ?? null,
              model: parsed.model,
              history: seed.history,
            });
            const systemPromptFile = writeRunFile(runDir, "system.md", system);
            const mcpConfigFile = gateway
              ? writeRunFile(
                  runDir,
                  "mcp.json",
                  JSON.stringify({
                    mcpServers: {
                      vibe: {
                        type: "stdio",
                        command: gateway.mcpServer.command,
                        args: gateway.mcpServer.args,
                      },
                    },
                  }),
                )
              : undefined;
            const args = claudeNativeArgs({
              model: parsed.model,
              sessionId,
              resume: !!resumed || seed.history.length > 0,
              systemPromptFile,
              budgetUsd: nativeRun.meter?.budgetUsd() ?? null,
              scratch: nativeRun.repository === undefined,
              ...(mcpConfigFile ? { mcpConfigFile } : {}),
            });
            run = new StructuredRun(
              {
                bin: claudeBin,
                provider: CodingAgentProvider.CLAUDE_CODE,
                args,
                env: {
                  NODE_ENV: process.env.NODE_ENV,
                  HOME: process.env.HOME,
                  PATH: process.env.PATH,
                  USERPROFILE: process.env.USERPROFILE,
                  CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR,
                  TERM: process.env.TERM,
                  LANG: process.env.LANG,
                  ...(gateway ? { MCP_TOOL_TIMEOUT: "2147483647" } : {}),
                  FAKE_CLAUDE_ARGS_OUT: process.env.FAKE_CLAUDE_ARGS_OUT,
                  FAKE_CLAUDE_RECORD_SESSION:
                    process.env.FAKE_CLAUDE_RECORD_SESSION,
                },
                progress: (): void => undefined,
                onEvent,
                stdin: seed.prompt,
              },
              { cwd: workspace, name: "native", prompt: seed.prompt },
            );
          } else {
            run = createNativeCliRunner({
              cli: parsed.cli,
              model: parsed.model,
              ...seed,
              system,
              workspace,
              runDir,
              resumeSessionId: resumed?.sessionId ?? undefined,
              resumeCursor: resumed?.cursor,
              mcpServers: gateway ? [gateway.mcpServer] : [],
              onEvent,
            });
          }
          const execute = async (
            currentRun:
              | StructuredRun
              | ReturnType<typeof createNativeCliRunner>,
          ): Promise<RunResult> => {
            interrupt = (): Promise<boolean> => currentRun.interrupt();
            const onAbort = (): void => {
              void currentRun.interrupt().catch(() => currentRun.cancel());
            };
            if (abortSignal.aborted) {
              currentRun.cancel();
            } else {
              abortSignal.addEventListener("abort", onAbort, { once: true });
            }
            try {
              await currentRun.start();
              return await currentRun.result();
            } finally {
              abortSignal.removeEventListener("abort", onAbort);
              await currentRun.close();
            }
          };
          const result = await execute(run).catch(async (error: Error) => {
            if (
              !(
                error instanceof CodexResumeMismatchError ||
                error instanceof AntigravityResumeMismatchError
              ) ||
              !nativeRun.session ||
              abortSignal.aborted
            ) {
              return Promise.reject(error);
            }
            // The app server verified a cursor mismatch before inference started.
            const fresh = await buildNativeHistory(
              nativeRun.session.fullHistory,
              storeAttachment,
            );
            nativeRun.meter?.noteSeedChars(
              system.length +
                fresh.prompt.length +
                fresh.history.reduce(
                  (total, turn) => total + turn.content.length,
                  0,
                ),
            );
            return await execute(
              createNativeCliRunner({
                cli:
                  error instanceof AntigravityResumeMismatchError
                    ? "agy"
                    : "codex",
                model: parsed.model,
                ...fresh,
                system,
                workspace,
                runDir,
                mcpServers: gateway ? [gateway.mcpServer] : [],
                onEvent,
              }),
            );
          });
          logger.debug("[NativeAgent] Turn ended", {
            model: parsed.model,
            status: result.status,
            sessionId: result.threadId,
          });
        } catch (error) {
          logger.error("[NativeAgent] Turn failed to start", {
            error: error instanceof Error ? error.message : String(error),
          });
          if (!mapper.done && !consumerCancelled) {
            controller.enqueue({ type: "error", error });
          }
        } finally {
          nativeRun.meter?.liveTurnSettled?.();
          await gateway?.close();
          removeRunDir(runDir);
          if (!consumerCancelled) {
            controller.close();
          }
        }
      },
    });
  }
}
