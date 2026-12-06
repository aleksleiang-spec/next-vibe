import "server-only";

import {
  AntigravityRun,
  type StdioMcpServer,
} from "../../../coding-agent/providers/antigravity/run";
import { spawnCodexAppServer } from "../../../coding-agent/providers/codex/process";
import {
  AgentRun,
  type RunHistoryMessage,
  type RunInput,
} from "../../../coding-agent/providers/codex/run";
import type { NativeEventSink } from "../../../coding-agent/runtime/native-events";
import type { NativeCli } from "./tool-name";

export { CodexResumeMismatchError } from "../../../coding-agent/providers/codex/run";

interface NativeCliRunOptions {
  cli: Exclude<NativeCli, "claude">;
  model: string;
  /** Current user turn, after the last history message. */
  prompt: string;
  history?: readonly RunHistoryMessage[] | undefined;
  system: string;
  workspace: string;
  runDir: string;
  resumeSessionId?: string | undefined;
  resumeCursor?: string | null | undefined;
  mcpServers?: readonly StdioMcpServer[] | undefined;
  onEvent: NativeEventSink;
}

export function createNativeCliRunner({
  cli,
  model,
  prompt,
  history = [],
  system,
  workspace,
  runDir,
  resumeSessionId,
  resumeCursor,
  mcpServers = [],
  onEvent,
}: NativeCliRunOptions): AgentRun | AntigravityRun {
  const input: RunInput = {
    name: "native",
    cwd: workspace,
    model,
    prompt,
    resume: resumeSessionId,
    sandbox: "workspace-write",
  };
  // Use the owner's saved CLI login. App credentials from the server environment
  // are not needed by either CLI or the commands it launches.
  const env = {
    HOME: process.env.HOME,
    USERPROFILE: process.env.USERPROFILE,
    LOCALAPPDATA: process.env.LOCALAPPDATA,
    APPDATA: process.env.APPDATA,
    CODEX_HOME: process.env.CODEX_HOME,
    XDG_CONFIG_HOME: process.env.XDG_CONFIG_HOME,
    XDG_DATA_HOME: process.env.XDG_DATA_HOME,
    XDG_CACHE_HOME: process.env.XDG_CACHE_HOME,
    PATH: process.env.PATH,
    PATHEXT: process.env.PATHEXT,
    SYSTEMROOT: process.env.SYSTEMROOT,
    TMPDIR: process.env.TMPDIR,
    TMP: process.env.TMP,
    TEMP: process.env.TEMP,
    LANG: process.env.LANG,
    NODE_ENV: process.env.NODE_ENV,
  };

  if (cli === "agy") {
    // ACP resumes native conversations and accepts separate embedded context.
    // It does not expose a history-import method for turns from other models.
    return new AntigravityRun(
      runDir,
      input,
      () => undefined,
      "",
      undefined,
      onEvent,
      {
        systemContext: system,
        ...(history.length > 0
          ? { historyContext: JSON.stringify(history) }
          : {}),
        mcpServers,
        sandboxed: true,
        env,
      },
    );
  }

  return new AgentRun(
    {
      dir: runDir,
      connect: () =>
        spawnCodexAppServer(
          undefined,
          {
            ...env,
            PCV_CODEX_BIN: process.env.PCV_CODEX_BIN,
          },
          workspace,
        ),
      preamble: () => system,
      isolateMcp: true,
      requestTimeoutMs: null,
      config: () => ({
        model_provider: "openai",
        sandbox_workspace_write: { writable_roots: [], network_access: false },
        features: { apps: false, plugins: false },
        mcp_servers: Object.fromEntries(
          mcpServers.map((server) => [
            server.name,
            {
              enabled: true,
              command: server.command,
              args: server.args,
              env: Object.fromEntries(
                server.env.map(({ name, value }) => [name, value]),
              ),
              default_tools_approval_mode: "approve",
            },
          ]),
        ),
      }),
      onEvent,
    },
    { ...input, history, resumeCursor },
  );
}
