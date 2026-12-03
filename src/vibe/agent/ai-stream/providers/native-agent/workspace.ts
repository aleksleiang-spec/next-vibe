/**
 * Folders of native agent runs.
 *
 * - `<root>/threads/<threadId>/`: the thread's scratch working directory. It persists across turns so the
 *   agent finds its own files again. A repo as working directory is a later, admin-only opt-in.
 * - `<root>/runs/<runId>/`: per-run files (the appended system prompt), removed after the turn.
 * Attachments go to `<workspace>/attachments/`: the agent's file tools are confined to its working dirs.
 */

import "server-only";

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join, resolve } from "node:path";

import type { SeedAttachment } from "./seed-transcript";

export interface NativeRunDirs {
  workspace: string;
  runDir: string;
}

/** `~` expanded, default `~/.cache/vibe-native-agent`. */
export function nativeWorkspaceRoot(configured: string | undefined): string {
  const raw = configured?.trim() || join("~", ".cache", "vibe-native-agent");
  return resolve(
    raw === "~" || raw.startsWith("~/") ? join(homedir(), raw.slice(1)) : raw,
  );
}

/** Ids become folder names: keep them to one safe path segment. */
function segment(id: string): string {
  return id.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 80) || "_";
}

export function createRunDirs(
  root: string,
  threadId: string | undefined,
  runId: string,
): NativeRunDirs {
  const workspace = join(
    root,
    "threads",
    threadId ? segment(threadId) : `run-${segment(runId)}`,
  );
  const runDir = join(root, "runs", segment(runId));
  mkdirSync(workspace, { recursive: true, mode: 0o700 });
  mkdirSync(runDir, { recursive: true, mode: 0o700 });
  return { workspace, runDir };
}

export function writeRunFile(
  runDir: string,
  name: string,
  content: string | Uint8Array,
): string {
  const path = join(runDir, basename(name));
  writeFileSync(path, content, { mode: 0o600 });
  return path;
}

/** Saves an attachment under `<workspace>/attachments/` and returns its path. */
export function saveAttachment(
  workspace: string,
  index: number,
  attachment: SeedAttachment,
): string {
  const dir = join(workspace, "attachments");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const path = join(dir, `${index}-${segment(basename(attachment.name))}`);
  writeFileSync(path, attachment.bytes, { mode: 0o600 });
  return path;
}

export function removeRunDir(runDir: string): void {
  rmSync(runDir, { recursive: true, force: true });
}
