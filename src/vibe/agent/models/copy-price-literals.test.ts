/**
 * User-facing copy never hard-codes our prices or catalog counts.
 *
 * Max 2026-12-06: "ensure that all pricings and model counts lists etc come
 * from the correct source in code so in future it updates auto". A blog post
 * kept quoting Grok Imagine Video 1.5 Lite at 4.81 credits a second after a
 * cost factor raised the real price to 8.18: the page did its own markup math
 * instead of asking the catalog.
 *
 * Two guards:
 * 1. Copy: no translation file states a credit amount, the value of a credit
 *    or a "N models" count as a literal. Interpolate from the catalog
 *    (getModelPrice, routeRetailCredits, formatModelCountClaim, product
 *    config, formatCreditUnitPrice) instead.
 * 2. Pages: no page re-implements pricing (markup multiplication or a bare
 *    chargeForProviderCredits call that skips route factors). They read
 *    getModelPrice / routeRetailCredits / chargeForRouteCredits /
 *    videoClipCredits from the model catalog.
 *
 * The allowlist holds copy whose numbers are not ours to update: third-party
 * facts researched on a stated date (competitor comparisons and alternatives
 * posts) and dated founder stories that quote what happened on a given day.
 */

import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = join(import.meta.dir, "../../../..");
const SRC = join(ROOT, "src");
/** Walking all of src takes a few seconds on a busy machine. */
const SCAN_TIMEOUT_MS = 60_000;

/** Credit word in every site language. */
const CREDIT_WORD = String.raw`(?:cr[ée]dit|kredyt|kredit|क्रेडिट)`;

const COPY_RULES: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  {
    // "4.81 credits", "100 Credits", "9+ kredytów". 0 and 1 stay allowed:
    // "1 credit" labels, "0 credits", "at least 1 credit".
    name: "credit amount",
    pattern: new RegExp(
      String.raw`(?<![\w.,{\-])(?!0\b|1\b)\d[\d.,  ]*\+?\s*${CREDIT_WORD}`,
      "iu",
    ),
  },
  {
    // "1 credit = $0.01", "1 credit is worth 1 US cent"
    name: "credit value",
    pattern: new RegExp(
      String.raw`${CREDIT_WORD}\w*\s*(?:=|is worth|ist|vale|vaut|wart)\s*(?:\$|€|\d)`,
      "iu",
    ),
  },
  {
    name: "credit value",
    pattern: /(?:\$|€)\s?0[.,]01\b|0[.,]01\s?(?:\$|€|USD|EUR)/u,
  },
  {
    // "130+ models", "120 KI-Modelle", "100+ modeli"
    name: "model count",
    pattern:
      /(?<![\w-])\d{2,4}\+?\s*(?:AI |KI-|chat |IA |AI-)?(?:models?|Modelle?n?|modeli|modelos|modèles|modelli|modelov|मॉडल)\b/iu,
  },
];

/** Translation dirs (repo-relative, "/" separated) whose numbers are not ours. */
const COPY_ALLOWLIST: ReadonlyArray<{ path: string; reason: string }> = [
  {
    path: "src/_pages/story/compare/",
    reason: "competitor plans, credits and catalog sizes, dated per page",
  },
  {
    path: "src/_pages/story/blog/_alternatives/",
    reason: "competitor facts shared by the alternatives posts, dated",
  },
  {
    path: "src/_pages/story/blog/_cloud-alternatives/",
    reason: "cloud gateway catalog sizes and fees, dated",
  },
  {
    path: "src/_pages/story/blog/openrouter-alternatives/",
    reason: "OpenRouter and router catalog sizes, dated",
  },
  {
    path: "src/_pages/story/blog/freedomgpt-alternatives/",
    reason: "FreedomGPT's own plan credits and model claim, dated",
  },
  {
    path: "src/_pages/story/blog/janitor-ai-alternatives/",
    reason: "Janitor AI's plan credits, dated",
  },
  {
    path: "src/_pages/story/blog/character-ai-alternatives/",
    reason: "competitor plan credits, dated",
  },
  {
    path: "src/_pages/story/blog/uncensored-ai-alternatives/",
    reason: "uncensored.ai's API credit rate, dated",
  },
  {
    path: "src/_pages/story/blog/venice-vs-nanogpt/",
    reason: "NanoGPT's catalog size, dated",
  },
  {
    path: "src/_pages/story/blog/uncensored-llm-api/",
    reason: "third-party catalog sizes and prices, dated",
  },
  {
    path: "src/_pages/story/blog/ai-ops-agent-tudo-sobre-ia/",
    reason:
      "dated founder story: the credits granted, refunded and billed on given days",
  },
];

/** Single keys that stay literal on purpose. */
const LINE_ALLOWLIST: ReadonlyArray<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /^\s*creditPackLarge:/,
    reason:
      "retired 2,500-credit pack (2026-11-13); labels historical revenue rows",
  },
];

/** Pages must price through the catalog, never with their own math. */
const PAGE_RULES: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  {
    name: "own markup math (use routeRetailCredits / getModelPrice)",
    pattern: /\(\s*1\s*\+\s*STANDARD_MARKUP_PERCENTAGE\s*\)/,
  },
  {
    name: "chargeForProviderCredits skips route factors (use chargeForRouteCredits)",
    pattern: /\bchargeForProviderCredits\(/,
  },
];

function walk(dir: string, accept: (path: string) => boolean): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules" && path !== join(SRC, "generated")) {
        files.push(...walk(path, accept));
      }
    } else if (accept(path)) {
      files.push(path);
    }
  }
  return files;
}

function repoPath(path: string): string {
  return relative(ROOT, path).split(sep).join("/");
}

function isTranslationFile(path: string): boolean {
  const rel = repoPath(path);
  return (
    rel.includes("/i18n/") && rel.endsWith(".ts") && !rel.endsWith(".test.ts")
  );
}

function isPageSource(path: string): boolean {
  const rel = repoPath(path);
  return (
    rel.startsWith("src/_pages/") &&
    (rel.endsWith(".ts") || rel.endsWith(".tsx")) &&
    !rel.includes(".test.") &&
    !rel.includes("/i18n/")
  );
}

function offenders(
  files: readonly string[],
  rules: ReadonlyArray<{ name: string; pattern: RegExp }>,
  skip: (rel: string, line: string) => boolean,
): string[] {
  const found: string[] = [];
  for (const file of files) {
    const rel = repoPath(file);
    const lines = readFileSync(file, "utf8").split("\n");
    for (const [index, line] of lines.entries()) {
      if (skip(rel, line)) {
        continue;
      }
      for (const rule of rules) {
        const match = rule.pattern.exec(line);
        if (match !== null) {
          found.push(`${rel}:${index + 1} ${rule.name}: "${match[0]}"`);
        }
      }
    }
  }
  return found;
}

describe("user-facing copy reads prices and counts from the catalog", () => {
  it("translations hold no literal credit amounts, credit values or model counts", () => {
    const files = walk(SRC, isTranslationFile);
    expect(files.length).toBeGreaterThan(100);
    const found = offenders(
      files,
      COPY_RULES,
      (rel, line) =>
        COPY_ALLOWLIST.some((entry) => rel.startsWith(entry.path)) ||
        LINE_ALLOWLIST.some((entry) => entry.pattern.test(line)),
    );
    expect(found).toEqual([]);
  }, SCAN_TIMEOUT_MS);

  it("pages never re-implement media or token pricing", () => {
    const files = walk(SRC, isPageSource);
    expect(files.length).toBeGreaterThan(50);
    const found = offenders(files, PAGE_RULES, (_rel, line) =>
      /^\s*(?:\*|\/\/)/.test(line),
    );
    expect(found).toEqual([]);
  }, SCAN_TIMEOUT_MS);

  it("every allowlisted path still exists", () => {
    const files = walk(SRC, isTranslationFile).map(repoPath);
    const stale = COPY_ALLOWLIST.filter(
      (entry) => !files.some((rel) => rel.startsWith(entry.path)),
    ).map((entry) => entry.path);
    expect(stale).toEqual([]);
  }, SCAN_TIMEOUT_MS);
});
