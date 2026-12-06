/**
 * Repo-wide check guard for coding agents.
 *
 * A repo-wide `vibe check` starts tsgo + oxlint + ESLint over every file and
 * needs several GB of RAM. Several coding agents doing that at once took the
 * whole machine down (OOM, 2026-12-03). Agents check only the files they
 * touched, once at the end of their task; the single full check belongs to
 * the deploy gate, which asks for it explicitly with `--full`.
 *
 * Pure module (no server-only, no env schema): `vibe coding-agent` imports the
 * marker name to set it on every agent it spawns.
 */

import { isAbsolute, join, resolve, sep } from "node:path";

/** Set to "1" by `vibe coding-agent` for every agent it spawns. */
export const CODING_AGENT_ENV_MARKER = "VIBE_CODING_AGENT";

/**
 * Environment variables that mean "a coding agent started this process".
 * The first is ours; the others are set by the agent CLIs themselves for the
 * commands they run (Claude Code, Codex shell tool).
 */
const CODING_AGENT_ENV_KEYS: readonly string[] = [
  CODING_AGENT_ENV_MARKER,
  "CLAUDECODE",
  "CODEX_SANDBOX",
  "CODEX_SANDBOX_NETWORK_DISABLED",
  "CODEX_THREAD_ID",
];

/** The child env entries `vibe coding-agent` adds for a spawned agent. */
export const CODING_AGENT_CHILD_ENV: Readonly<Record<string, string>> = {
  [CODING_AGENT_ENV_MARKER]: "1",
};

type Env = Readonly<Record<string, string | undefined>>;

export function isCodingAgentEnv(env: Env): string | undefined {
  return CODING_AGENT_ENV_KEYS.find((key) => {
    const value = env[key];
    return value !== undefined && value !== "" && value !== "0";
  });
}

export function codingAgentCheckNotice(
  env: Env,
  full: boolean | undefined,
): string | undefined {
  return full !== true && isCodingAgentEnv(env)
    ? "TypeScript skipped for coding agents: it runs once in the deploy gate (vibe check --full)."
    : undefined;
}

/**
 * True when a checked path covers the whole repo: no path at all, the project
 * root, `src`, or any ancestor of the root.
 */
export function isRepoWidePath(
  path: string | undefined,
  projectRoot: string,
): boolean {
  if (path === undefined || path.trim() === "") {
    return true;
  }
  const root = resolve(projectRoot);
  const target = isAbsolute(path) ? resolve(path) : resolve(root, path);
  if (target === root || target === join(root, "src")) {
    return true;
  }
  return root.startsWith(target.endsWith(sep) ? target : `${target}${sep}`);
}

export interface RepoWideCheckInput {
  /** Normalized paths; `undefined` means "the whole project". */
  paths: readonly (string | undefined)[];
  full: boolean | undefined;
  env: Env;
  projectRoot: string;
}

/**
 * Returns the refusal message when a coding agent asks for a repo-wide check
 * without `--full`, otherwise `undefined` (the check may run).
 */
export function repoWideCheckRefusal(
  input: RepoWideCheckInput,
): string | undefined {
  if (input.full === true) {
    return undefined;
  }
  const marker = isCodingAgentEnv(input.env);
  if (!marker) {
    return undefined;
  }
  const paths = input.paths.length === 0 ? [undefined] : input.paths;
  const wide = paths.filter((p) => isRepoWidePath(p, input.projectRoot));
  if (wide.length === 0) {
    return undefined;
  }
  const shown = wide.map((p) => (p === undefined || p === "" ? "." : p));
  return [
    `Refused: repo-wide check (${shown.join(", ")}) from a coding agent (${marker} is set).`,
    "A full check of the repo uses several GB of RAM; parallel agents doing it crash the machine.",
    "Check only the files you touched: `vibe check <file...>`, ONCE at the end of your task, not between edits.",
    "The orchestrator runs the single full check at deploy time with `vibe check --full`.",
  ].join("\n");
}
