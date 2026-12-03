import { type ChildProcess, spawn } from "node:child_process";
import { appendFileSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";

import { CODING_AGENT_CHILD_ENV } from "next-vibe/tooling/check/repository/agent-guard";
import { z } from "zod";

import { AgentStatus, CodingAgentProvider } from "../enum";
import { AgentEventType, type AgentProgress } from "../follow/schema";
import { ClaudeNativeMapper } from "../providers/claude-code/native-mapper";
import type { RunInput } from "../providers/codex/run";
import { AgentError, type RunResult } from "../types";
import type { NativeEventSink } from "./native-events";
import { agentDir } from "./paths";

const blockSchema = z.object({
  type: z.string(),
  text: z.string().optional(),
  name: z.string().optional(),
});

const frameSchema = z.object({
  type: z.string(),
  subtype: z.string().optional(),
  session_id: z.string().optional(),
  sessionID: z.string().optional(),
  is_error: z.boolean().optional(),
  result: z.string().optional(),
  message: z.object({ content: z.array(blockSchema) }).optional(),
  part: z
    .object({ text: z.string().optional(), tool: z.string().optional() })
    .optional(),
});

interface StructuredPorts {
  bin: string;
  provider:
    | typeof CodingAgentProvider.CLAUDE_CODE
    | typeof CodingAgentProvider.OPEN_CODE;
  args: string[];
  progress: AgentProgress;
  dir?: string;
  onThread?(threadId: string): void;
  /** Receives Claude Code turns as typed native events. Needs `--output-format stream-json`. */
  onEvent?: NativeEventSink;
  /** Wall-clock limit of the turn; null runs until the process ends. Default 30 minutes. */
  timeoutMs?: number | null;
  /** Written to the CLI's stdin, then closed (prompts too long for argv). */
  stdin?: string;
}

/** One headless Claude Code or OpenCode turn. Only normalized tool names enter the feed. */
export class StructuredRun {
  private child?: ChildProcess;
  private threadId = "";
  private messages: string[] = [];
  private final = "";
  private failure?: string;
  private interrupted = false;
  private readonly finished = Promise.withResolvers<RunResult>();
  private ended = false;
  private killTimer?: ReturnType<typeof setTimeout>;
  private timeout?: ReturnType<typeof setTimeout>;
  private onExit = (): void => this.signal("SIGKILL");
  private mapper?: ClaudeNativeMapper;

  constructor(
    private readonly ports: StructuredPorts,
    private readonly input: Pick<RunInput, "cwd" | "name" | "prompt">,
  ) {}

  get thread(): string {
    return this.threadId;
  }

  start(): void {
    if (this.interrupted) {
      this.end(null);
      return;
    }
    if (this.ports.dir) {
      this.transcript(`## orchestrator\n\n${this.input.prompt}\n`);
    }
    if (
      this.ports.onEvent &&
      this.ports.provider === CodingAgentProvider.CLAUDE_CODE
    ) {
      this.mapper = new ClaudeNativeMapper();
    }
    const child = spawn(this.ports.bin, this.ports.args, {
      cwd: this.input.cwd,
      // The marker tells tools (e.g. `vibe check`) a coding agent is calling.
      env: { ...process.env, CLAUDECODE: undefined, ...CODING_AGENT_CHILD_ENV },
      stdio: [
        this.ports.stdin === undefined ? "ignore" : "pipe",
        "pipe",
        "ignore",
      ],
      detached: process.platform !== "win32",
    });
    this.child = child;
    if (this.ports.stdin !== undefined && child.stdin) {
      // The CLI may exit before reading everything; its exit code tells why.
      child.stdin.on("error", () => undefined);
      child.stdin.end(this.ports.stdin);
    }
    process.once("exit", this.onExit);
    const timeoutMs =
      this.ports.timeoutMs === undefined
        ? 30 * 60 * 1000
        : this.ports.timeoutMs;
    if (timeoutMs !== null) {
      this.timeout = setTimeout(() => {
        this.failure ??= "Agent process timed out.";
        this.stop();
      }, timeoutMs);
    }

    const stdout = child.stdout;
    if (!stdout) {
      this.failure ??= "Cannot read the agent's output.";
      child.once("close", (code) => this.end(code));
      this.stop();
      return;
    }
    const reader = createInterface({ input: stdout });
    reader.on("line", (line) => {
      try {
        this.receive(line);
      } catch {
        this.failure ??= "Cannot record the agent's output.";
        this.stop();
      }
    });
    reader.on("error", () => {
      this.failure ??= "Cannot read the agent's output.";
      this.stop();
    });
    child.on("error", (error) => {
      this.failure ??=
        "code" in error && error.code === "ENOENT"
          ? `${this.ports.bin} CLI is missing.`
          : `Unable to start ${this.ports.bin}.`;
    });
    child.once("close", (code) => {
      reader.close();
      this.end(code);
    });
  }

  result(): Promise<RunResult> {
    return this.finished.promise;
  }

  say(): Promise<void> {
    return Promise.reject(
      new AgentError(
        "conflict",
        "This agent accepts messages on its next turn.",
      ),
    );
  }

  interrupt(): Promise<boolean> {
    if (this.ended || this.interrupted) {
      return Promise.resolve(false);
    }
    this.cancel();
    return Promise.resolve(true);
  }

  cancel(): void {
    this.interrupted = true;
    if (this.child) {
      this.stop();
    }
  }

  close(): void {
    if (!this.ended) {
      this.stop();
    }
  }

  private receive(line: string): void {
    if (this.mapper && this.ports.onEvent) {
      this.mapper.push(line).forEach(this.ports.onEvent);
    }
    let frame: z.ZodSafeParseResult<z.infer<typeof frameSchema>>;
    try {
      frame = frameSchema.safeParse(JSON.parse(line));
    } catch {
      return;
    }
    if (!frame.success) {
      return;
    }
    const data = frame.data;
    const thread = data.session_id ?? data.sessionID;
    if (
      thread &&
      !this.threadId &&
      (data.type !== "result" || !data.is_error)
    ) {
      this.threadId = thread;
      this.ports.onThread?.(thread);
    }
    if (data.type === "assistant") {
      for (const block of data.message?.content ?? []) {
        if (block.type === "text" && block.text) {
          this.message(block.text);
        }
        if (block.type === "tool_use" && block.name) {
          this.tool(block.name);
        }
      }
    } else if (data.type === "text" && data.part?.text) {
      this.message(data.part.text);
    } else if (data.type === "tool_use" && data.part?.tool) {
      this.tool(data.part.tool);
    } else if (data.type === "error" || data.is_error) {
      this.failure ??= `${this.ports.bin} reported a turn error.`;
    } else if (data.type === "result" && data.result) {
      this.final = data.result;
      if (!this.messages.includes(data.result)) {
        this.message(data.result);
      }
    }
  }

  private message(text: string): void {
    this.ports.progress(AgentEventType.MESSAGE, text);
    this.transcript(`## agent\n\n${text}\n`);
    this.messages.push(text);
  }

  private tool(name: string): void {
    const summary = name.slice(0, 200);
    this.ports.progress(AgentEventType.TOOL, summary);
    this.transcript(`- ${summary}\n`);
  }

  private transcript(text: string): void {
    if (this.ports.dir) {
      appendFileSync(
        join(agentDir(this.ports.dir, this.input.name), "transcript.md"),
        `${text}\n`,
        { mode: 0o600 },
      );
    }
  }

  private signal(signal: NodeJS.Signals): void {
    const pid = this.child?.pid;
    if (!pid) {
      return;
    }
    try {
      process.kill(process.platform === "win32" ? pid : -pid, signal);
    } catch {
      // The process may already be gone.
    }
  }

  private stop(): void {
    if (!this.killTimer) {
      this.signal("SIGTERM");
      this.killTimer = setTimeout(() => this.signal("SIGKILL"), 1000);
    }
  }

  private end(code: number | null): void {
    if (this.ended) {
      return;
    }
    this.ended = true;
    clearTimeout(this.timeout);
    clearTimeout(this.killTimer);
    process.removeListener("exit", this.onExit);
    const status = this.interrupted
      ? AgentStatus.INTERRUPTED
      : code === 0 && !this.failure
        ? AgentStatus.COMPLETED
        : AgentStatus.FAILED;
    if (this.mapper && this.ports.onEvent) {
      this.mapper
        .close(
          status,
          status === AgentStatus.FAILED
            ? (this.failure ??
                `${this.ports.bin} exited with code ${code ?? "unknown"}.`)
            : undefined,
        )
        .forEach(this.ports.onEvent);
    }
    const message =
      this.ports.provider === CodingAgentProvider.CLAUDE_CODE
        ? this.final || this.messages.at(-1) || ""
        : this.messages.join("\n");
    this.finished.resolve({
      name: this.input.name,
      threadId: this.threadId,
      status,
      message,
      ...(status === AgentStatus.FAILED && {
        error:
          this.failure ??
          `${this.ports.bin} exited with code ${code ?? "unknown"}.`,
      }),
    });
  }
}
