import { describe, expect, it } from "bun:test";

import {
  CODING_AGENT_CHILD_ENV,
  CODING_AGENT_ENV_MARKER,
  codingAgentCheckNotice,
  isCodingAgentEnv,
  isRepoWidePath,
  repoWideCheckRefusal,
} from "./agent-guard";

const ROOT = "/repo/project";
const AGENT_ENV = { [CODING_AGENT_ENV_MARKER]: "1" };

describe("isCodingAgentEnv", () => {
  it("detects our marker and the agent CLIs' own markers", () => {
    expect(isCodingAgentEnv(CODING_AGENT_CHILD_ENV)).toBe(
      CODING_AGENT_ENV_MARKER,
    );
    expect(isCodingAgentEnv({ CLAUDECODE: "1" })).toBe("CLAUDECODE");
    expect(isCodingAgentEnv({ CODEX_SANDBOX: "seatbelt" })).toBe(
      "CODEX_SANDBOX",
    );
  });

  it("ignores unset, empty and 0 values", () => {
    expect(isCodingAgentEnv({})).toBeUndefined();
    expect(
      isCodingAgentEnv({ [CODING_AGENT_ENV_MARKER]: "", CLAUDECODE: "0" }),
    ).toBeUndefined();
  });
});

describe("codingAgentCheckNotice", () => {
  it("announces the lint-only check for a coding agent", () => {
    const notice =
      "TypeScript skipped for coding agents: it runs once in the deploy gate (vibe check --full).";
    expect(codingAgentCheckNotice(AGENT_ENV, undefined)).toBe(notice);
    expect(codingAgentCheckNotice({ CLAUDECODE: "1" }, false)).toBe(notice);
    expect(codingAgentCheckNotice({ CODEX_THREAD_ID: "thread" }, false)).toBe(
      notice,
    );
  });

  it("keeps TypeScript available to the full deploy gate and other callers", () => {
    expect(codingAgentCheckNotice(AGENT_ENV, true)).toBeUndefined();
    expect(codingAgentCheckNotice({}, false)).toBeUndefined();
    expect(
      codingAgentCheckNotice({ CLAUDECODE: "0" }, undefined),
    ).toBeUndefined();
  });
});

describe("isRepoWidePath", () => {
  it("treats no path, the root, src and ancestors as repo-wide", () => {
    for (const path of [
      undefined,
      "",
      ".",
      "./",
      "src",
      "src/",
      ROOT,
      "/repo",
      "/",
    ]) {
      expect(isRepoWidePath(path, ROOT)).toBe(true);
    }
    expect(isRepoWidePath(`${ROOT}/src`, ROOT)).toBe(true);
  });

  it("treats files and sub-folders as scoped", () => {
    for (const path of [
      "src/vibe/tooling/check/definition.ts",
      "src/vibe/tooling",
      `${ROOT}/src/app/page.tsx`,
      "scripts",
      "/repo/project-other",
    ]) {
      expect(isRepoWidePath(path, ROOT)).toBe(false);
    }
  });
});

describe("repoWideCheckRefusal", () => {
  it("refuses a coding agent without paths", () => {
    const message = repoWideCheckRefusal({
      paths: [undefined],
      full: undefined,
      env: AGENT_ENV,
      projectRoot: ROOT,
    });
    expect(message).toContain("Refused: repo-wide check");
    expect(message).toContain("vibe check <file...>");
    expect(message).toContain("--full");
  });

  it("refuses a coding agent passing the root or src", () => {
    for (const paths of [["."], ["src"], ["src/a.ts", "src"], []]) {
      expect(
        repoWideCheckRefusal({
          paths,
          full: false,
          env: AGENT_ENV,
          projectRoot: ROOT,
        }),
      ).toBeDefined();
    }
  });

  it("allows a coding agent checking touched files", () => {
    expect(
      repoWideCheckRefusal({
        paths: ["src/vibe/tooling/check/definition.ts", "src/app/page.tsx"],
        full: undefined,
        env: AGENT_ENV,
        projectRoot: ROOT,
      }),
    ).toBeUndefined();
  });

  it("allows a repo-wide check with full", () => {
    expect(
      repoWideCheckRefusal({
        paths: [undefined],
        full: true,
        env: AGENT_ENV,
        projectRoot: ROOT,
      }),
    ).toBeUndefined();
  });

  it("allows a repo-wide check outside a coding agent", () => {
    expect(
      repoWideCheckRefusal({
        paths: [undefined],
        full: undefined,
        env: {},
        projectRoot: ROOT,
      }),
    ).toBeUndefined();
  });
});
