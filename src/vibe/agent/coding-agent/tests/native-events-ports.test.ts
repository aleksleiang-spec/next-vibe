import assert from "node:assert/strict";
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { delimiter, join } from "node:path";
import { after, describe, it } from "node:test";

import { CodingAgentProvider } from "../enum";
import { AntigravityRun } from "../providers/antigravity/run";
import type { NativeEvent } from "../runtime/native-events";
import { agentDir } from "../runtime/paths";
import { StructuredRun } from "../runtime/structured-run";
import { removeTestDirs, testDir } from "./test-paths.fixture";

const CLAUDE = join(import.meta.dirname, "fake-claude.fixture.mjs");
const AGY = join(import.meta.dirname, "fake-agy.fixture.mjs");
const originalPath = process.env.PATH;
const originalAgyBin = process.env.PCV_AGY_BIN;

after(() => {
  process.env.PATH = originalPath;
  if (originalAgyBin === undefined) {
    delete process.env.PCV_AGY_BIN;
  } else {
    process.env.PCV_AGY_BIN = originalAgyBin;
  }
  removeTestDirs();
});

function wrapper(dir: string, name: string, script: string): string {
  const bin = join(dir, name);
  writeFileSync(bin, `#!/bin/sh\nexec node "${script}" "$@"\n`);
  chmodSync(bin, 0o755);
  return bin;
}

describe("native event ports", { skip: process.platform === "win32" }, () => {
  it("streams a Claude Code turn as native events", async () => {
    const dir = testDir("native-claude-");
    const events: NativeEvent[] = [];
    const run = new StructuredRun(
      {
        bin: wrapper(dir, "claude", CLAUDE),
        provider: CodingAgentProvider.CLAUDE_CODE,
        args: ["-p", "hi", "--session-id", "s-9"],
        progress: () => undefined,
        onEvent: (event) => events.push(event),
        timeoutMs: null,
      },
      { cwd: dir, name: "native", prompt: "hi" },
    );
    run.start();
    const result = await run.result();
    assert.equal(result.status, "completed");
    assert.deepEqual(
      events.map((event) => event.type),
      ["session", "text-delta", "text-end", "turn-end"],
    );
    assert.deepEqual(events.at(-1), {
      type: "turn-end",
      status: "completed",
      finalText: "new:s-9:hi",
    });
  });

  it("streams an Antigravity turn as native events", async () => {
    const dir = testDir("native-agy-");
    delete process.env.PCV_AGY_BIN;
    process.env.PATH = [dir, originalPath].join(delimiter);
    wrapper(dir, "agy", AGY);
    mkdirSync(agentDir(dir, "native"), { recursive: true });
    const events: NativeEvent[] = [];
    const run = new AntigravityRun(
      dir,
      {
        name: "native",
        prompt: "hello",
        cwd: dir,
        sandbox: "danger-full-access",
      },
      () => undefined,
      "",
      undefined,
      (event) => events.push(event),
    );
    await run.start();
    const result = await run.result();
    assert.equal(result.status, "completed");
    assert.equal(events[0]?.type, "session");
    const end = events.at(-1);
    assert.equal(end?.type, "turn-end");
    assert.equal(end?.type === "turn-end" ? end.finalText : "", result.message);
    assert.equal(events.filter((event) => event.type === "turn-end").length, 1);
  });
});
