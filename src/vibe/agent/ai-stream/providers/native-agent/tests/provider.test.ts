/**
 * Native agent provider against a fake Claude Code CLI: argv, stdin seed, appended system prompt, stream
 * parts, usage, cost metadata, failure and cancel.
 */

import { afterAll, describe, expect, it } from "bun:test";
import {
  chmodSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import type {
  LanguageModelV4CallOptions,
  LanguageModelV4StreamPart,
} from "@ai-sdk/provider";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { rootlessToolExecutionContext } from "../../../../../core/execution-context";
import { createNativeAgent, parseNativeModel } from "../provider";

const logger = createEndpointLogger(false, defaultLocale);
const FAKE = join(import.meta.dir, "fake-claude-native.fixture.mjs");
const base = mkdtempSync(join(tmpdir(), "vibe-native-agent-test-"));

afterAll(() => {
  rmSync(base, { recursive: true, force: true });
});

function fakeBin(): string {
  const bin = join(base, "claude");
  writeFileSync(bin, `#!/bin/sh\nexec node "${FAKE}" "$@"\n`);
  chmodSync(bin, 0o755);
  return bin;
}

interface SeenCall {
  args: string[];
  prompt: string;
  system: string;
  cwd: string;
}

function callOptions(
  prompt: LanguageModelV4CallOptions["prompt"],
  abortSignal?: AbortSignal,
): LanguageModelV4CallOptions {
  return { prompt, ...(abortSignal ? { abortSignal } : {}) };
}

async function collect(
  stream: ReadableStream<LanguageModelV4StreamPart>,
  onPart?: (part: LanguageModelV4StreamPart) => void,
): Promise<LanguageModelV4StreamPart[]> {
  const parts: LanguageModelV4StreamPart[] = [];
  const reader = stream.getReader();
  let read = await reader.read();
  while (!read.done) {
    parts.push(read.value);
    onPart?.(read.value);
    read = await reader.read();
  }
  return parts;
}

function model(budgetUsd: number | null, workspaceRoot: string) {
  return createNativeAgent(
    logger,
    rootlessToolExecutionContext(),
    {
      meter: {
        budgetUsd: () => budgetUsd,
        signal: new AbortController().signal,
        observe: () => undefined,
        noteSeedChars: () => undefined,
      },
      workspaceRoot,
    },
    { claudeBin: fakeBin() },
  ).chat("claude:claude-sonnet-5-5");
}

describe("parseNativeModel", () => {
  it("splits cli and model", () => {
    expect(parseNativeModel("claude:claude-opus-5-5")).toEqual({
      cli: "claude",
      model: "claude-opus-5-5",
    });
    expect(parseNativeModel("codex:gpt")).toEqual({
      cli: "codex",
      model: "gpt",
    });
    expect(parseNativeModel("claude:")).toBeNull();
  });
});

describe.skipIf(process.platform === "win32")("native agent provider", () => {
  it("runs one native turn and streams it as parts", async () => {
    const root = join(base, "ws-ok");
    const argsOut = join(base, "args-ok.json");
    process.env.FAKE_CLAUDE_ARGS_OUT = argsOut;
    const { stream } = await model(1.5, root).doStream(
      callOptions([
        { role: "system", content: "You are Thea." },
        { role: "user", content: [{ type: "text", text: "Earlier question" }] },
        {
          role: "assistant",
          content: [
            { type: "text", text: "Earlier answer" },
            {
              type: "tool-call",
              toolCallId: "c1",
              toolName: "web-search",
              input: { query: "x" },
            },
          ],
        },
        {
          role: "tool",
          content: [
            {
              type: "tool-result",
              toolCallId: "c1",
              toolName: "web-search",
              output: { type: "text", value: "result text" },
            },
          ],
        },
        { role: "user", content: [{ type: "text", text: "List files" }] },
      ]),
    );
    const parts = await collect(stream);
    delete process.env.FAKE_CLAUDE_ARGS_OUT;

    const seen: SeenCall = JSON.parse(readFileSync(argsOut, "utf-8"));
    expect(seen.args).toContain("--include-partial-messages");
    expect(seen.args).toContain("--strict-mcp-config");
    expect(seen.args[seen.args.indexOf("--model") + 1]).toBe(
      "claude-sonnet-5-5",
    );
    expect(seen.args[seen.args.indexOf("--setting-sources") + 1]).toBe("");
    expect(seen.args[seen.args.indexOf("--permission-mode") + 1]).toBe(
      "acceptEdits",
    );
    expect(seen.args[seen.args.indexOf("--max-budget-usd") + 1]).toBe("1.5000");
    expect(seen.system).toStartWith("You are Thea.");
    expect(seen.args).toContain("--resume");
    expect(seen.prompt).toBe("List files");
    expect(seen.cwd.startsWith(join(root, "threads"))).toBe(true);
    // Per-run files are gone, the thread workspace stays.
    expect(readdirSync(join(root, "runs"))).toEqual([]);

    expect(parts.map((part) => part.type)).toEqual([
      "stream-start",
      "text-start",
      "text-delta",
      "text-end",
      "tool-call",
      "tool-result",
      "text-start",
      "text-delta",
      "text-end",
      "finish",
    ]);
    const call = parts.find((part) => part.type === "tool-call");
    expect(call).toMatchObject({
      toolName: "native:claude:Bash",
      input: JSON.stringify({ command: "ls" }),
      providerExecuted: true,
      dynamic: true,
    });
    expect(parts.find((part) => part.type === "tool-result")).toMatchObject({
      toolCallId: "tu1",
      result: "file.txt",
      isError: false,
    });
    const finish = parts.at(-1);
    expect(finish).toMatchObject({
      type: "finish",
      finishReason: { unified: "stop", raw: "completed" },
      usage: {
        inputTokens: {
          total: 140,
          noCache: 20,
          cacheRead: 100,
          cacheWrite: 20,
        },
        outputTokens: { total: 10 },
      },
      providerMetadata: {
        "native-agent": {
          cli: "claude",
          cursor: "a2",
          usage: { cost: 0.25 },
        },
      },
    });
  });

  it("reports a failed turn as an error and closes open work", async () => {
    const { stream } = await model(null, join(base, "ws-fail")).doStream(
      callOptions([
        { role: "user", content: [{ type: "text", text: "FAIL" }] },
      ]),
    );
    const parts = await collect(stream);
    const error = parts.find((part) => part.type === "error");
    expect(error && "error" in error && String(error.error)).toContain(
      "Budget exceeded",
    );
    expect(parts.at(-1)).toMatchObject({
      type: "finish",
      finishReason: { unified: "error" },
    });
  });

  it("stops the CLI when the stream is aborted", async () => {
    const controller = new AbortController();
    const { stream } = await model(null, join(base, "ws-hold")).doStream(
      callOptions(
        [{ role: "user", content: [{ type: "text", text: "HOLD" }] }],
        controller.signal,
      ),
    );
    const parts = await collect(stream, (part) => {
      if (part.type === "tool-call") {
        controller.abort();
      }
    });
    expect(parts.at(-2)).toMatchObject({
      type: "tool-result",
      toolCallId: "tu1",
      isError: true,
    });
    expect(parts.at(-1)).toMatchObject({
      type: "finish",
      finishReason: { unified: "other", raw: "interrupted" },
    });
  });

  it("fails cleanly when the CLI is missing", async () => {
    const { stream } = await createNativeAgent(
      logger,
      rootlessToolExecutionContext(),
      { workspaceRoot: join(base, "ws-missing") },
      { claudeBin: join(base, "no-such-claude") },
    )
      .chat("claude:claude-haiku-5-5")
      .doStream(
        callOptions([
          { role: "user", content: [{ type: "text", text: "hi" }] },
        ]),
      );
    const parts = await collect(stream);
    expect(parts.some((part) => part.type === "error")).toBe(true);
    expect(parts.at(-1)?.type).toBe("finish");
    expect(existsSync(join(base, "ws-missing", "runs"))).toBe(true);
  });
});
