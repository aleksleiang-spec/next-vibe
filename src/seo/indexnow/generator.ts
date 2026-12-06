/**
 * SEO Page Revisions generator (`vibe gen`).
 *
 * Hashes the source files (page.tsx, local helpers and all locale i18n files)
 * of every public route under src/_pages/ and writes
 * src/generated/seo/page-revisions.ts. IndexNow folds each route's content
 * hash into its URL fingerprint so any deploy that edits a page or any of its
 * translations automatically resubmits that route across all SEO locales
 * without re-pinging unchanged pages.
 *
 * Pure filesystem walk: no git dependency, works identically in git archive
 * and Docker builds.
 */

import "server-only";

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import type {
  GeneratorDefinition,
  GeneratorResult,
} from "next-vibe/core/generators/shared/shared-inputs";
import {
  generateFileHeader,
  toPosixPath,
  writeGeneratedFile,
} from "next-vibe/core/generators/shared/utils";

import {
  isSearchTopicPath,
  SEARCH_TOPIC_LINKS,
} from "@/_pages/story/_shared/search-topics/paths";
import { GENERATED_DIR, getProjectRoot } from "@/env/paths";

const OUTPUT_FILE = `${GENERATED_DIR}/seo/page-revisions.ts`;
const PAGES_REL_DIR = "src/_pages";
const HASH_LENGTH = 8;

const SKIP_DIRS = new Set(["node_modules", ".next", ".tmp", "__tests__"]);

/** Non-public or noindex subtrees excluded from SEO revision tracking. */
const SKIP_ROUTE_PREFIXES = [
  "/[...notFound]",
  "/chat",
  "/cortex",
  "/design-test",
  "/frame",
  "/install",
  "/invoice",
  "/media-studio",
  "/pricing",
  "/setup",
  "/shared",
  "/story/home-drafts",
  "/story/newsletter/confirm",
  "/story/newsletter/unsubscribe",
  "/subscription/buy",
  "/subscription/history",
  "/subscription/remote",
  "/threads",
  "/tools",
  "/track",
  "/user",
];

function isSourceFile(name: string): boolean {
  if (!/\.(?:ts|tsx)$/.test(name)) {
    return false;
  }
  return !/\.(?:test|e2e\.test)\.tsx?$/.test(name);
}

/** Collect every non-test .ts/.tsx file under a directory, sorted. */
function collectAllSourceFiles(dir: string): string[] {
  if (!existsSync(dir)) {
    return [];
  }
  const files: string[] = [];
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) {
        continue;
      }
      const full = join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile() && isSourceFile(entry.name)) {
        files.push(full);
      }
    }
  }
  return files.toSorted();
}

/** True when a directory (or any child) defines its own Next.js route page.tsx. */
function hasPageFile(dir: string): boolean {
  return existsSync(join(dir, "page.tsx"));
}

/**
 * Collect own files for a route directory: files directly in `dir` plus
 * non-route subdirectories (e.g. `i18n/`, `_components/`, `_shared/`).
 * Child route folders (folders containing a `page.tsx`, or route group dirs
 * like `blog`/`compare` whose children have `page.tsx`) are excluded so
 * editing one blog post does not change the hash of `/story` or `/story/blog`.
 */
function collectRouteOwnFiles(routeDir: string): string[] {
  const files: string[] = [];
  const walk = (dir: string, isRoot: boolean): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) {
        continue;
      }
      const full = join(dir, entry.name);
      if (entry.isFile() && isSourceFile(entry.name)) {
        files.push(full);
      } else if (entry.isDirectory()) {
        // Never descend into child route segments or route containers.
        if (!isRoot) {
          walk(full, false);
          continue;
        }
        const isHelperDir =
          entry.name === "i18n" ||
          entry.name.startsWith("_") ||
          (!hasPageFile(full) && !containsNestedPage(full));
        if (isHelperDir) {
          walk(full, false);
        }
      }
    }
  };
  walk(routeDir, true);
  return files.toSorted();
}

function containsNestedPage(dir: string): boolean {
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) {
        continue;
      }
      const full = join(current, entry.name);
      if (entry.isFile() && entry.name === "page.tsx") {
        return true;
      }
      if (entry.isDirectory()) {
        stack.push(full);
      }
    }
  }
  return false;
}

/** Find every directory containing a `page.tsx` under `src/_pages`. */
function findRouteDirs(pagesRoot: string): string[] {
  const dirs: string[] = [];
  const stack = [pagesRoot];
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    if (hasPageFile(current)) {
      dirs.push(current);
    }
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (entry.isDirectory() && !SKIP_DIRS.has(entry.name)) {
        stack.push(join(current, entry.name));
      }
    }
  }
  return dirs.toSorted();
}

function shouldSkipRoute(routePath: string): boolean {
  if (routePath === "/") {
    return true;
  }
  return SKIP_ROUTE_PREFIXES.some(
    (prefix) => routePath === prefix || routePath.startsWith(`${prefix}/`),
  );
}

/** Extra shared source directories that directly produce a route's HTML/meta. */
function extraSharedDirsForRoute(
  pagesRoot: string,
  routePath: string,
  pageSource: string,
): string[] {
  const extra: string[] = [];
  if (
    isSearchTopicPath(routePath) ||
    Object.hasOwn(SEARCH_TOPIC_LINKS, routePath) ||
    routePath === "/models/[modelId]" ||
    routePath === "/models/compare/[a]/[b]"
  ) {
    extra.push(join(pagesRoot, "story/_shared/search-topics"));
  }
  if (routePath.startsWith("/story/compare/")) {
    extra.push(
      join(pagesRoot, "story/compare/_shared"),
      join(pagesRoot, "story/compare/i18n"),
    );
  }
  if (routePath.startsWith("/story/blog/")) {
    if (pageSource.includes("_multi-model")) {
      extra.push(join(pagesRoot, "story/blog/_multi-model"));
    }
    if (pageSource.includes("_alternatives")) {
      extra.push(join(pagesRoot, "story/blog/_alternatives"));
    }
  }
  if (routePath === "/create/[kind]") {
    extra.push(
      join(pagesRoot, "create/_shared"),
      join(pagesRoot, "create/i18n"),
    );
  }
  if (
    routePath === "/models/[modelId]" ||
    routePath === "/models/compare/[a]/[b]" ||
    routePath === "/models/compare"
  ) {
    extra.push(
      join(pagesRoot, "models/_shared"),
      join(pagesRoot, "models/i18n"),
    );
  }
  if (routePath === "/subscription/overview") {
    extra.push(join(pagesRoot, "subscription/i18n"));
  }
  return extra;
}

function hashFiles(root: string, files: readonly string[]): string {
  const unique = [...new Set(files)].toSorted();
  const hash = createHash("sha256");
  for (const file of unique) {
    if (!existsSync(file) || !statSync(file).isFile()) {
      continue;
    }
    hash.update(toPosixPath(relative(root, file)));
    hash.update("\0");
    hash.update(readFileSync(file));
    hash.update("\0");
  }
  return hash.digest("hex").slice(0, HASH_LENGTH);
}

export function collectPageRevisions(root: string): Record<string, string> {
  const pagesRoot = join(root, PAGES_REL_DIR);
  const routeDirs = findRouteDirs(pagesRoot);
  const revisions: Record<string, string> = {};
  for (const dir of routeDirs) {
    const rel = toPosixPath(relative(pagesRoot, dir));
    const routePath = rel ? `/${rel}` : "/";
    if (shouldSkipRoute(routePath)) {
      continue;
    }
    const pageSource = readFileSync(join(dir, "page.tsx"), "utf8");
    const ownFiles = collectRouteOwnFiles(dir);
    const sharedFiles = extraSharedDirsForRoute(
      pagesRoot,
      routePath,
      pageSource,
    ).flatMap(collectAllSourceFiles);
    revisions[routePath] = hashFiles(root, [...ownFiles, ...sharedFiles]);
  }
  return revisions;
}

function renderFile(revisions: Readonly<Record<string, string>>): string {
  const entries = Object.entries(revisions).toSorted(([a], [b]) =>
    a.localeCompare(b),
  );
  const header = generateFileHeader(
    "SEO Page Content Revisions",
    "seo-page-revisions generator (src/seo/indexnow/generator.ts)",
    {
      command: "vibe gen",
      source: "src/_pages/** (page.tsx, helpers and i18n files)",
      routes: entries.length,
    },
  );
  const body = entries.map(
    ([routePath, hash]) =>
      `  ${JSON.stringify(routePath)}: ${JSON.stringify(hash)},`,
  );
  return [
    header,
    ``,
    `/** Deterministic 8-char SHA-256 content hashes per public route (all locales). */`,
    `export const PAGE_CONTENT_REVISIONS: Readonly<Record<string, string>> = {`,
    ...body,
    `};`,
    ``,
  ].join("\n");
}

export const generator: GeneratorDefinition = {
  key: "seo-page-revisions",
  phase: "default",
  needs: {},
  cacheKey: "seo-page-revisions",
  output: OUTPUT_FILE,
  findInputs() {
    const root = getProjectRoot();
    return [
      join(root, "src/seo/indexnow/generator.ts"),
      ...collectAllSourceFiles(join(root, PAGES_REL_DIR)),
    ];
  },
  async generate(): Promise<GeneratorResult> {
    const root = getProjectRoot();
    const revisions = collectPageRevisions(root);
    const count = Object.keys(revisions).length;
    await writeGeneratedFile(join(root, OUTPUT_FILE), renderFile(revisions));
    return {
      summary: `seo page revisions (${count} public routes)`,
      counts: { routes: count },
    };
  },
};
