/**
 * Claude Code Fixture Store
 *
 * Deterministic test replay for the Claude Code provider, which uses the
 * Agent SDK's query() and does NOT go through fetch — so the HTTP fixture
 * engine cannot intercept it.
 *
 * Uses the SAME fixture engine as the HTTP path (fetch-cache.ts): the run's
 * single ordinal counter in the fixtures table, the SAME cache folder
 * (the run's prefix), and the SAME `<NNNN>-<instance>-<model>` file stem. The
 * Nth external call of the run — HTTP or Agent-SDK — maps to file N; matching
 * is order-driven, never content-hashed.
 *
 *   - Thread has a fixture prefix + fixture exists → replayed as a
 *     ReadableStream of the recorded LanguageModelV2StreamPart events.
 *   - Thread has a fixture prefix + no fixture     → real Agent SDK call, parts
 *     collected and written on stream end (unless STRICT).
 *   - Thread has no fixture prefix                 → producer runs directly unless STRICT.
 *
 * Fixture file (same folder + stem as HTTP fixtures, distinct `parts` type):
 *   src/generated/ai-fixtures/http-cache/{prefix}/{NNNN}-{instance}-{model}-res.json
 *   { "type": "parts", "modelId": "...", "parts": [ ... ] }
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import type { LanguageModelV2StreamPart } from "@ai-sdk/provider";

import type { ToolExecutionContext } from "../../../core/execution-context";
import {
  cacheDir,
  fileStem,
  isFixtureReplayOnly,
  readAndBumpFixture,
  resolveInstanceName,
  slugify,
} from "./fetch-cache";

// ── Types ─────────────────────────────────────────────────────────────────────

interface PartsFixtureFile<Part> {
  type: "parts";
  modelId: string;
  parts: Part[];
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Wrap a real stream-producing function with fixture replay, routed through the
 * SAME ordinal engine as the HTTP fetch cache. Without a fixture prefix on the
 * stream's thread the producer runs directly unless replay-only mode is on.
 */
export function withClaudeCodeFixture(
  toolExecutionContext: ToolExecutionContext | undefined,
  modelId: string,
  producer: () => Promise<ReadableStream<LanguageModelV2StreamPart>>,
): Promise<ReadableStream<LanguageModelV2StreamPart>> {
  return withPartsFixture(toolExecutionContext, modelId, producer);
}

/**
 * Parts fixture for any provider that does not go through fetch (Claude Code
 * Agent SDK, native agent CLIs). Same ordinal engine and file stem as HTTP.
 */
export async function withPartsFixture<Part>(
  toolExecutionContext: ToolExecutionContext | undefined,
  modelId: string,
  producer: () => Promise<ReadableStream<Part>>,
): Promise<ReadableStream<Part>> {
  const threadId =
    toolExecutionContext?.fixtureScopeId ?? toolExecutionContext?.threadId;
  const replayOnly = isFixtureReplayOnly(threadId);
  // No thread → not a fixture run. Read prefix + bump the run's single ordinal
  // in one round-trip (same counter the HTTP engine bumps).
  const fx = threadId ? await readAndBumpFixture(threadId) : null;
  if (!fx) {
    if (replayOnly) {
      return Promise.reject(
        new Error(
          // eslint-disable-next-line i18next/no-literal-string
          `[ClaudeCodeFixture STRICT] No fixture prefix for ${modelId} (thread: ${threadId ?? "none"})`,
        ),
      );
    }
    return producer();
  }

  const instance = await resolveInstanceName();
  const stem = fileStem(instance, slugify(modelId), fx.ordinal);
  const fp = join(cacheDir(slugify(fx.prefix)), `${stem}-res.json`);

  // ── Cache hit ────────────────────────────────────────────────────────────
  if (existsSync(fp)) {
    const fixture = JSON.parse(
      readFileSync(fp, "utf-8"),
    ) as PartsFixtureFile<Part>;
    return replayFixture(fixture.parts);
  }

  if (replayOnly) {
    // oxlint-disable-next-line restricted-syntax -- intentional throw to fail test on uncached agent call
    throw new Error(
      // eslint-disable-next-line i18next/no-literal-string
      `[ClaudeCodeFixture STRICT] No fixture for ${modelId} (context: ${slugify(fx.prefix)}, expected: ${stem}-res.json)`,
    );
  }

  // ── Cache miss - real call ───────────────────────────────────────────────
  const realStream = await producer();
  return captureAndWrite(realStream, fp, modelId);
}

// ── Internals ─────────────────────────────────────────────────────────────────

function replayFixture<Part>(parts: Part[]): ReadableStream<Part> {
  return new ReadableStream<Part>({
    start(controller) {
      for (const part of parts) {
        controller.enqueue(part);
      }
      controller.close();
    },
  });
}

/**
 * Wrap the real stream with a passthrough that collects all parts and writes
 * the fixture file when the stream ends (in the TransformStream flush()).
 */
function captureAndWrite<Part>(
  source: ReadableStream<Part>,
  fp: string,
  modelId: string,
): ReadableStream<Part> {
  const collected: Part[] = [];

  const transform = new TransformStream<Part, Part>({
    transform(part, controller): void {
      collected.push(part);
      controller.enqueue(part);
    },
    flush(): void {
      const dir = fp.slice(0, fp.lastIndexOf("/"));
      mkdirSync(dir, { recursive: true });
      const fixture: PartsFixtureFile<Part> = {
        type: "parts",
        modelId,
        parts: collected,
      };
      writeFileSync(fp, JSON.stringify(fixture, null, 2), "utf-8");
    },
  });

  return source.pipeThrough(transform);
}
