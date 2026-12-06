/**
 * Dev-only `require()` for SSR modules (injected by the `cjs-require-polyfill`
 * Vite plugin in vite-compiler.ts — never used in builds).
 *
 * Scoped i18n loads non-English locales lazily: `de: () => require("./de")`.
 * On SSR that runs through Node/Bun's native require, whose cache lives OUTSIDE
 * Vite's module graph: HMR re-evaluates the i18n index, but `require("./de")`
 * kept returning the pre-edit object until the dev server restarted.
 *
 * When any non-English locale file changes, `ssr-clear-on-hmr` in
 * `vite-compiler.ts` maps it to the Vite-tracked scope entries (`en/index.ts`
 * and `index.ts`) so the scope (and any parent scopes aggregating it) gets
 * re-evaluated with a fresh `createDevSsrRequire()`. On its first call for a
 * specifier, this wrapper inspects ONLY `resolved`'s own `/src/` dependency
 * graph (never scanning unrelated `require.cache` entries) and evicts ONLY
 * files whose on-disk signature (`mtimeNs:size`) actually changed plus their
 * ancestors in that graph — zero eviction on unchanged warm-up, zero per-call
 * overhead after first resolution.
 */

import { readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";

const NON_ENGLISH_LOCALE_FILE_PATTERN =
  /^(.+\/(?:i18n|layout-i18n|i18n\/shared))\/(de|pl|fr|it|es|sk|hi|pt|id)(?:\/.*)?\.tsx?$/;

/** Matches value `import ... from "..."`, `export ... from "..."`, and `require("...")` specifiers (skipping `import type` / `export type`). */
const VALUE_IMPORT_PATTERN =
  /(?:^|[\n;])\s*(?:import(?!\s+type\b)(?:[^'"`\n;]*?\bfrom\s*)?|export(?!\s+type\b)[^'"`\n;]*?\bfrom\s*)\s*(["'])([^"'`\n]+)\1|\brequire\(\s*(["'])([^"'`\n]+)\3\s*\)/g;

export interface DevSsrLocaleTargets {
  scopeDir: string;
  language: string;
  enEntry: string;
  scopeEntry: string;
}

/**
 * Map a non-English locale file path (e.g. `.../i18n/de/index.ts`) to its
 * Vite-tracked scope entries (`en/index.ts` and `index.ts`) so dev SSR HMR
 * invalidates both the scope and any parent scopes aggregating it.
 *
 * Kept pure ESM/TS here (no `.cjs` imports) because `dev-ssr-require.ts` is
 * evaluated directly inside Vite's ESM `ModuleRunner` on SSR.
 */
export function getDevSsrLocaleTargets(
  filePath: string,
): DevSsrLocaleTargets | null {
  const normalized = filePath.replaceAll("\\", "/").replace(/\?.*$/, "");
  const match = NON_ENGLISH_LOCALE_FILE_PATTERN.exec(normalized);
  if (!match) {
    return null;
  }
  const scopeDir = match[1];
  const language = match[2];
  if (!scopeDir || !language) {
    return null;
  }
  return {
    scopeDir,
    language,
    enEntry: `${scopeDir}/en/index.ts`,
    scopeEntry: `${scopeDir}/index.ts`,
  };
}

/** Recorded on-disk signature (`mtimeNs:size`) at the time a `/src/` file was loaded into `require.cache`. */
const cachedProjectSignatures = new Map<string, string>();

/** Monotonic generation per `/src/` file, bumped whenever that file reloads from disk. */
const moduleGenerations = new Map<string, number>();
let nextGeneration = 1;

/** Generation of each direct `/src/` dependency observed when a module was last loaded. */
const cachedDepGenerations = new Map<string, Map<string, number>>();

/** Parsed direct `/src/` dependency paths for a file at a specific on-disk signature. */
const parsedProjectDeps = new Map<
  string,
  { signature: string; deps: string[] }
>();

function getGeneration(normalizedPath: string): number {
  let gen = moduleGenerations.get(normalizedPath);
  if (gen === undefined) {
    gen = nextGeneration++;
    moduleGenerations.set(normalizedPath, gen);
  }
  return gen;
}

function bumpGeneration(normalizedPath: string): number {
  const gen = nextGeneration++;
  moduleGenerations.set(normalizedPath, gen);
  return gen;
}

function normalizePath(path: string): string {
  return path.replaceAll("\\", "/");
}

function isProjectSource(path: string): boolean {
  const normalized = normalizePath(path);
  return normalized.includes("/src/") && !normalized.includes("/node_modules/");
}

function readFileSignature(path: string): string | undefined {
  const stats = statSync(path, { bigint: true, throwIfNoEntry: false });
  if (!stats) {
    return undefined;
  }
  return `${String(stats.mtimeNs)}:${String(stats.size)}`;
}

function readDirectProjectDeps(filePath: string, signature: string): string[] {
  const normalized = normalizePath(filePath);
  const cached = parsedProjectDeps.get(normalized);
  if (cached && cached.signature === signature) {
    return cached.deps;
  }

  let source: string;
  try {
    source = readFileSync(filePath, "utf8");
  } catch {
    return [];
  }

  const fileRequire = createRequire(filePath);
  const deps: string[] = [];
  const seen = new Set<string>();
  VALUE_IMPORT_PATTERN.lastIndex = 0;

  for (
    let match = VALUE_IMPORT_PATTERN.exec(source);
    match !== null;
    match = VALUE_IMPORT_PATTERN.exec(source)
  ) {
    const specifier = match[2] ?? match[4];
    if (!specifier) {
      continue;
    }
    try {
      const target = fileRequire.resolve(specifier);
      const normalizedTarget = normalizePath(target);
      if (isProjectSource(normalizedTarget) && !seen.has(normalizedTarget)) {
        seen.add(normalizedTarget);
        deps.push(target);
      }
    } catch {
      // Type-only or external/unresolvable specifier; skip without failing load.
    }
  }

  parsedProjectDeps.set(normalized, { signature, deps });
  return deps;
}

/**
 * Walk ONLY `rootPath`'s own `/src/` dependency graph and evict modules from
 * `cache` iff a cached file in that graph changed on disk (plus its ancestors
 * within the graph). Unrelated modules in `cache` are never inspected or evicted.
 */
function evictChangedDependencyGraph(
  cache: NodeJS.Require["cache"],
  rootPath: string,
): string[] {
  const results = new Map<string, boolean>();
  const graphPaths: string[] = [];

  const inspect = (filePath: string): boolean => {
    const normalized = normalizePath(filePath);
    const existing = results.get(normalized);
    if (existing !== undefined) {
      return existing;
    }
    // Seed false while traversing to break circular imports cleanly.
    results.set(normalized, false);
    graphPaths.push(filePath);

    const currentSignature = readFileSignature(filePath);
    const inCache = Object.hasOwn(cache, filePath);
    const previousSignature = cachedProjectSignatures.get(normalized);

    let changed =
      inCache &&
      (currentSignature === undefined ||
        (previousSignature !== undefined &&
          currentSignature !== previousSignature));

    if (currentSignature !== undefined) {
      const deps = readDirectProjectDeps(filePath, currentSignature);
      const recordedDeps = cachedDepGenerations.get(normalized);
      for (const dep of deps) {
        if (inspect(dep)) {
          changed = true;
        }
        // A shared child (e.g. models/i18n/de) may have already been reloaded
        // by another scope before this parent checked it. Comparing the child's
        // current generation against what this parent saw at load time catches
        // the stale binding without re-reading the child.
        if (inCache && recordedDeps) {
          const normalizedDep = normalizePath(dep);
          const recordedGen = recordedDeps.get(normalizedDep);
          if (
            recordedGen !== undefined &&
            getGeneration(normalizedDep) !== recordedGen
          ) {
            changed = true;
          }
        }
      }
    }

    if (changed && inCache) {
      // oxlint-disable-next-line typescript/no-dynamic-delete -- require cache is keyed by path
      delete cache[filePath];
      cachedProjectSignatures.delete(normalized);
      cachedDepGenerations.delete(normalized);
      bumpGeneration(normalized);
    }

    results.set(normalized, changed);
    return changed;
  };

  inspect(rootPath);
  return graphPaths;
}

function recordDependencySignatures(
  cache: NodeJS.Require["cache"],
  graphPaths: string[],
): void {
  const seen = new Set<string>();
  const queue = [...graphPaths];

  while (queue.length > 0) {
    const filePath = queue.pop();
    if (!filePath) {
      continue;
    }
    const normalized = normalizePath(filePath);
    if (seen.has(normalized) || !isProjectSource(normalized)) {
      continue;
    }
    seen.add(normalized);
    if (!Object.hasOwn(cache, filePath)) {
      continue;
    }
    const signature = readFileSignature(filePath);
    if (signature === undefined) {
      continue;
    }
    cachedProjectSignatures.set(normalized, signature);
    getGeneration(normalized);
    const deps = readDirectProjectDeps(filePath, signature);
    const depGens = new Map<string, number>();
    for (const dep of deps) {
      const normalizedDep = normalizePath(dep);
      depGens.set(normalizedDep, getGeneration(normalizedDep));
      queue.push(dep);
    }
    cachedDepGenerations.set(normalized, depGens);
  }
}

export function createDevSsrRequire(fromFile: string): NodeJS.Require {
  const cleanFromFile = fromFile.replace(/\?.*$/, "");
  const nativeRequire = createRequire(cleanFromFile);
  const fresh = new Set<string>();
  const devRequire = (specifier: string): ReturnType<NodeJS.Require> => {
    if (!fresh.has(specifier)) {
      let resolved: string | undefined;
      try {
        resolved = nativeRequire.resolve(specifier);
      } catch {
        return nativeRequire(specifier);
      }
      const projectSource = isProjectSource(resolved);
      const graphPaths = projectSource
        ? evictChangedDependencyGraph(nativeRequire.cache, resolved)
        : [];
      const loaded = nativeRequire(specifier);
      if (projectSource) {
        recordDependencySignatures(nativeRequire.cache, graphPaths);
      }
      fresh.add(specifier);
      return loaded;
    }
    return nativeRequire(specifier);
  };
  return Object.assign(devRequire, {
    resolve: nativeRequire.resolve,
    cache: nativeRequire.cache,
    extensions: nativeRequire.extensions,
    main: nativeRequire.main,
  });
}

export interface SsrLocaleHmrResolution<TMod> {
  modules: TMod[];
  triggeredByFiles: string[];
}

/**
 * Resolve Vite SSR moduleGraph targets for an edited file.
 * Regular files resolve to their own moduleGraph entries.
 * Non-English locale files (loaded via dev-ssr-require outside Vite's SSR
 * graph) map to their Vite-tracked sibling `en/index.ts` (which also carries
 * parent-aggregation edges) and/or `index.ts` scope module.
 */
export function resolveSsrHmrTargets<TMod>(
  sourceFile: string,
  getModulesByFile: (file: string) => Set<TMod> | undefined,
): SsrLocaleHmrResolution<TMod> {
  const direct = getModulesByFile(sourceFile);
  if (direct?.size) {
    return {
      modules: [...direct],
      triggeredByFiles: [sourceFile],
    };
  }

  const localeTarget = getDevSsrLocaleTargets(sourceFile);
  if (!localeTarget) {
    return { modules: [], triggeredByFiles: [] };
  }

  const enModules = getModulesByFile(localeTarget.enEntry);
  const scopeModules = getModulesByFile(localeTarget.scopeEntry);
  const modules: TMod[] = [];
  const seen = new Set<TMod>();
  const triggeredByFiles: string[] = [];

  if (enModules?.size) {
    triggeredByFiles.push(localeTarget.enEntry);
    for (const mod of enModules) {
      if (!seen.has(mod)) {
        seen.add(mod);
        modules.push(mod);
      }
    }
  }

  if (scopeModules?.size) {
    if (triggeredByFiles.length === 0) {
      triggeredByFiles.push(localeTarget.scopeEntry);
    }
    for (const mod of scopeModules) {
      if (!seen.has(mod)) {
        seen.add(mod);
        modules.push(mod);
      }
    }
  }

  return { modules, triggeredByFiles };
}
