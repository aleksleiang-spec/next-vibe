import "server-only";

import {
  appendFileSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

import { z } from "zod";

interface ClaudeHistoryEntry {
  role: "user" | "assistant";
  content: string;
}

const cursorSchema = z.object({
  type: z.enum(["user", "assistant"]),
  uuid: z.uuid(),
  sessionId: z.uuid(),
  isSidechain: z.boolean().optional(),
  isMeta: z.boolean().optional(),
});

function transcriptPath(workspace: string, sessionId: string): string {
  const configDir =
    process.env["CLAUDE_CONFIG_DIR"] || join(homedir(), ".claude");
  const project = realpathSync(workspace).replace(/[^a-zA-Z0-9]/g, "-");
  // Claude truncates long project paths and appends its portable DJB2 hash.
  let hash = 5381;
  for (const char of project) {
    hash = (hash * 33) ^ char.charCodeAt(0);
  }
  const key =
    project.length <= 200
      ? project
      : `${project.slice(0, 200)}-${(hash >>> 0).toString(36)}`;
  return resolve(configDir, "projects", key, `${sessionId}.jsonl`);
}

/** Read the persisted main-chain checkpoint. Session IDs are never used as paths. */
export function claudeTranscriptMatches(
  workspace: string,
  sessionId: string,
  cursor: string | null,
): boolean {
  if (!cursor || !z.uuid().safeParse(sessionId).success) {
    return false;
  }
  try {
    const lines = readFileSync(transcriptPath(workspace, sessionId), "utf8")
      .trimEnd()
      .split("\n");
    for (let index = lines.length - 1; index >= 0; index--) {
      const row = cursorSchema.safeParse(JSON.parse(lines[index] ?? "{}"));
      if (row.success && !row.data.isSidechain && !row.data.isMeta) {
        return row.data.sessionId === sessionId && row.data.uuid === cursor;
      }
    }
  } catch {
    // Removed or unreadable local sessions are seeded from the chat history.
  }
  return false;
}

/**
 * Seed Claude's role-based local transcript before launching its CLI. Claude's
 * stream-json input starts an inference for each user envelope and cannot
 * import assistant turns there. A seeded transcript is resumed once, with
 * only the pending user input on stdin.
 */
export function appendClaudeHistory(params: {
  workspace: string;
  sessionId: string;
  cursor: string | null;
  model: string;
  history: readonly ClaudeHistoryEntry[];
}): void {
  if (params.history.length === 0) {
    return;
  }
  const path = transcriptPath(params.workspace, params.sessionId);
  let parentUuid = params.cursor;
  const lines = params.history.map(({ role, content }) => {
    const uuid = crypto.randomUUID();
    const entry = {
      uuid,
      parentUuid,
      type: role,
      isSidechain: false,
      cwd: params.workspace,
      sessionId: params.sessionId,
      timestamp: new Date().toISOString(),
      message:
        role === "user"
          ? { role, content }
          : {
              id: `msg_${uuid.replaceAll("-", "")}`,
              type: "message",
              role,
              model: params.model,
              content: [{ type: "text", text: content }],
              stop_reason: "end_turn",
              stop_sequence: null,
              usage: {
                input_tokens: 0,
                output_tokens: 0,
                cache_creation_input_tokens: 0,
                cache_read_input_tokens: 0,
              },
            },
    };
    parentUuid = uuid;
    return JSON.stringify(entry);
  });
  const jsonl = `${lines.join("\n")}\n`;
  if (params.cursor) {
    appendFileSync(path, jsonl);
  } else {
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
    writeFileSync(path, jsonl, { flag: "wx", mode: 0o600 });
  }
}
