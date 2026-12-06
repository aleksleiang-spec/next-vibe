import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { afterEach, describe, expect, it } from "bun:test";
import { createServer, isRunnableDevEnvironment, type Plugin } from "vite";

import { transformViteClientLocaleSource } from "../../../core/i18n/core/client-locale-loader.cjs";
import { createDevSsrRequire, resolveSsrHmrTargets } from "./dev-ssr-require";

const tempRoots: string[] = [];

function makeTempProject(): string {
  const root = mkdtempSync(join(tmpdir(), "vibe-dev-ssr-i18n-"));
  tempRoots.push(root);
  return root;
}

afterEach(() => {
  while (tempRoots.length > 0) {
    const dir = tempRoots.pop();
    if (dir) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

function readTranslationsRecord(
  mod: ReturnType<NodeJS.Require>,
): Record<string, Record<string, string> | string> {
  if (typeof mod !== "object" || mod === null || !("translations" in mod)) {
    return {};
  }
  return mod.translations;
}

function readScopeTranslator(
  mod: Record<string, ReturnType<NodeJS.Require>>,
): (locale: string) => { t: (key: string) => string } {
  const scoped = mod.scopedTranslation;
  if (
    typeof scoped === "object" &&
    scoped !== null &&
    "scopedT" in scoped &&
    typeof scoped.scopedT === "function"
  ) {
    return scoped.scopedT;
  }
  return () => ({ t: (key: string) => key });
}

describe("dev-ssr-require", () => {
  it("reloads edited non-English locale files across all 9 locales on re-evaluation", () => {
    const root = makeTempProject();
    const scopeDir = join(root, "src", "demo", "i18n");
    const indexPath = join(scopeDir, "index.ts");
    const languages = ["de", "pl", "fr", "it", "es", "sk", "hi", "pt", "id"];

    mkdirSync(scopeDir, { recursive: true });
    writeFileSync(indexPath, "export {};\n");

    for (const lang of languages) {
      const langDir = join(scopeDir, lang);
      mkdirSync(langDir, { recursive: true });
      writeFileSync(
        join(langDir, "index.ts"),
        `export const translations = { greeting: "${lang}-v1" };\n`,
      );
    }

    const req1 = createDevSsrRequire(`${indexPath}?t=100`);
    for (const lang of languages) {
      const translations = readTranslationsRecord(req1(`./${lang}`));
      expect(translations.greeting).toBe(`${lang}-v1`);
    }

    for (const lang of languages) {
      writeFileSync(
        join(scopeDir, lang, "index.ts"),
        `export const translations = { greeting: "${lang}-v2", added: "${lang}-new" };\n`,
      );
    }

    // Fresh require created by HMR re-evaluation picks up the edited files
    const req2 = createDevSsrRequire(`${indexPath}?t=200`);
    for (const lang of languages) {
      const translations = readTranslationsRecord(req2(`./${lang}`));
      expect(translations.greeting).toBe(`${lang}-v2`);
      expect(translations.added).toBe(`${lang}-new`);
    }
  });

  it("evicts cross-scope child dictionaries of the same language when parent reloads", () => {
    const root = makeTempProject();
    const childDe = join(root, "src", "models", "i18n", "de", "index.ts");
    const parentDe = join(root, "src", "stream", "i18n", "de", "index.ts");
    const parentIndex = join(root, "src", "stream", "i18n", "index.ts");

    mkdirSync(join(root, "src", "models", "i18n", "de"), { recursive: true });
    mkdirSync(join(root, "src", "stream", "i18n", "de"), { recursive: true });

    writeFileSync(
      childDe,
      'export const translations = { modelName: "Alt" };\n',
    );
    writeFileSync(
      parentDe,
      'import { translations as models } from "../../../models/i18n/de";\nexport const translations = { models, title: "Chat" };\n',
    );
    writeFileSync(parentIndex, "export {};\n");

    const req1 = createDevSsrRequire(parentIndex);
    const first = readTranslationsRecord(req1("./de"));
    expect(first.models).toEqual({ modelName: "Alt" });

    // Edit ONLY the child scope's German file
    writeFileSync(
      childDe,
      'export const translations = { modelName: "Neu" };\n',
    );

    const req2 = createDevSsrRequire(parentIndex);
    const second = readTranslationsRecord(req2("./de"));
    expect(second.models).toEqual({ modelName: "Neu" });
  });

  it("retains unrelated same-language modules in require.cache on unchanged warm-up and edits", () => {
    const root = makeTempProject();
    const scopeADe = join(root, "src", "alpha", "i18n", "de", "index.ts");
    const scopeAIndex = join(root, "src", "alpha", "i18n", "index.ts");
    const scopeBDe = join(root, "src", "beta", "i18n", "de", "index.ts");
    const scopeBIndex = join(root, "src", "beta", "i18n", "index.ts");
    const scopeCDe = join(root, "src", "gamma", "i18n", "de", "index.ts");
    const scopeCIndex = join(root, "src", "gamma", "i18n", "index.ts");

    mkdirSync(join(root, "src", "alpha", "i18n", "de"), { recursive: true });
    mkdirSync(join(root, "src", "beta", "i18n", "de"), { recursive: true });
    mkdirSync(join(root, "src", "gamma", "i18n", "de"), { recursive: true });

    writeFileSync(scopeAIndex, "export {};\n");
    writeFileSync(scopeBIndex, "export {};\n");
    writeFileSync(scopeCIndex, "export {};\n");
    writeFileSync(scopeADe, 'export const translations = { name: "Alpha" };\n');
    writeFileSync(scopeBDe, 'export const translations = { name: "Beta" };\n');
    writeFileSync(scopeCDe, 'export const translations = { name: "Gamma" };\n');

    // Initial warm-up across three German scopes must not evict earlier scopes.
    const reqA1 = createDevSsrRequire(scopeAIndex);
    const firstA = readTranslationsRecord(reqA1("./de"));
    const reqB1 = createDevSsrRequire(scopeBIndex);
    const firstB = readTranslationsRecord(reqB1("./de"));
    const reqC1 = createDevSsrRequire(scopeCIndex);
    const firstC = readTranslationsRecord(reqC1("./de"));

    expect(Object.hasOwn(reqC1.cache, scopeADe)).toBe(true);
    expect(Object.hasOwn(reqC1.cache, scopeBDe)).toBe(true);
    expect(Object.hasOwn(reqC1.cache, scopeCDe)).toBe(true);

    // Unchanged re-evaluation of scope A keeps the exact same cached objects.
    const reqA2 = createDevSsrRequire(scopeAIndex);
    expect(readTranslationsRecord(reqA2("./de"))).toBe(firstA);
    const reqB2 = createDevSsrRequire(scopeBIndex);
    expect(readTranslationsRecord(reqB2("./de"))).toBe(firstB);

    // Editing ONLY scope A reloads scope A while leaving scopes B and C cached.
    writeFileSync(
      scopeADe,
      'export const translations = { name: "Alpha v2" };\n',
    );
    const reqA3 = createDevSsrRequire(scopeAIndex);
    const updatedA = readTranslationsRecord(reqA3("./de"));
    expect(updatedA.name).toBe("Alpha v2");
    expect(updatedA).not.toBe(firstA);

    expect(Object.hasOwn(reqA3.cache, scopeBDe)).toBe(true);
    expect(Object.hasOwn(reqA3.cache, scopeCDe)).toBe(true);
    const reqB3 = createDevSsrRequire(scopeBIndex);
    const reqC3 = createDevSsrRequire(scopeCIndex);
    expect(readTranslationsRecord(reqB3("./de"))).toBe(firstB);
    expect(readTranslationsRecord(reqC3("./de"))).toBe(firstC);
  });

  it("evicts diamond dependencies cleanly when the shared leaf changes", () => {
    const root = makeTempProject();
    const leafDe = join(root, "src", "leaf", "i18n", "de", "index.ts");
    const midDe = join(root, "src", "mid", "i18n", "de", "index.ts");
    const topDe = join(root, "src", "top", "i18n", "de", "index.ts");
    const topIndex = join(root, "src", "top", "i18n", "index.ts");

    mkdirSync(join(root, "src", "leaf", "i18n", "de"), { recursive: true });
    mkdirSync(join(root, "src", "mid", "i18n", "de"), { recursive: true });
    mkdirSync(join(root, "src", "top", "i18n", "de"), { recursive: true });

    writeFileSync(leafDe, 'export const translations = { v: "leaf-1" };\n');
    writeFileSync(
      midDe,
      'import { translations as leaf } from "../../../leaf/i18n/de";\nexport const translations = { fromMid: leaf.v };\n',
    );
    // Import leaf BEFORE mid so traversal visits leaf first, then mid -> leaf.
    writeFileSync(
      topDe,
      'import { translations as leaf } from "../../../leaf/i18n/de";\nimport { translations as mid } from "../../../mid/i18n/de";\nexport const translations = { direct: leaf.v, nested: mid.fromMid };\n',
    );
    writeFileSync(topIndex, "export {};\n");

    const req1 = createDevSsrRequire(topIndex);
    expect(readTranslationsRecord(req1("./de"))).toEqual({
      direct: "leaf-1",
      nested: "leaf-1",
    });

    writeFileSync(leafDe, 'export const translations = { v: "leaf-2" };\n');
    const req2 = createDevSsrRequire(topIndex);
    expect(readTranslationsRecord(req2("./de"))).toEqual({
      direct: "leaf-2",
      nested: "leaf-2",
    });
  });

  it("evicts edited non-locale project helpers when their mtime changes", () => {
    const root = makeTempProject();
    const helperFile = join(root, "src", "shared", "regions.ts");
    const deFile = join(root, "src", "feature", "i18n", "de", "index.ts");
    const indexFile = join(root, "src", "feature", "i18n", "index.ts");

    mkdirSync(join(root, "src", "shared"), { recursive: true });
    mkdirSync(join(root, "src", "feature", "i18n", "de"), { recursive: true });

    writeFileSync(helperFile, 'export const regionLabel = "DE-v1";\n');
    writeFileSync(
      deFile,
      'import { regionLabel } from "../../../shared/regions";\nexport const translations = { regionLabel };\n',
    );
    writeFileSync(indexFile, "export {};\n");

    const req1 = createDevSsrRequire(indexFile);
    expect(readTranslationsRecord(req1("./de")).regionLabel).toBe("DE-v1");

    writeFileSync(helperFile, 'export const regionLabel = "DE-v2";\n');
    const bumped = new Date(Date.now() + 2000);
    utimesSync(helperFile, bumped, bumped);

    const req2 = createDevSsrRequire(indexFile);
    expect(readTranslationsRecord(req2("./de")).regionLabel).toBe("DE-v2");
  });

  it("retries cleanly after a transient load error instead of caching failure", () => {
    const root = makeTempProject();
    const deFile = join(root, "src", "broken", "i18n", "de", "index.ts");
    const indexFile = join(root, "src", "broken", "i18n", "index.ts");

    mkdirSync(join(root, "src", "broken", "i18n", "de"), { recursive: true });
    writeFileSync(indexFile, "export {};\n");
    writeFileSync(deFile, "export const translations = {{{ invalid;\n");

    const req = createDevSsrRequire(indexFile);
    expect(() => req("./de")).toThrow();

    writeFileSync(deFile, 'export const translations = { ok: "repariert" };\n');
    expect(readTranslationsRecord(req("./de")).ok).toBe("repariert");
  });

  it("maps non-English locale edits to Vite-tracked en/index.ts and scope index modules", () => {
    const enMod = { id: "/repo/src/models/i18n/en/index.ts" };
    const scopeMod = { id: "/repo/src/models/i18n/index.ts" };
    const graph = new Map<string, Set<{ id: string }>>([
      [enMod.id, new Set([enMod])],
      [scopeMod.id, new Set([scopeMod])],
    ]);

    const deResult = resolveSsrHmrTargets(
      "/repo/src/models/i18n/de/index.ts",
      (file) => graph.get(file),
    );
    expect(deResult.triggeredByFiles).toEqual([enMod.id]);
    expect(deResult.modules).toEqual([enMod, scopeMod]);

    const directResult = resolveSsrHmrTargets(enMod.id, (file) =>
      graph.get(file),
    );
    expect(directResult.triggeredByFiles).toEqual([enMod.id]);
    expect(directResult.modules).toEqual([enMod]);

    const unloadedResult = resolveSsrHmrTargets(
      "/repo/src/never-loaded/i18n/fr/index.ts",
      (file) => graph.get(file),
    );
    expect(unloadedResult.modules).toEqual([]);
    expect(unloadedResult.triggeredByFiles).toEqual([]);
  });

  it("hot-reloads non-English translations on Vite 8 SSR without server restart", async () => {
    const root = makeTempProject();
    const devSsrRequirePath = resolve(
      "src/vibe/tooling/builder/repository/dev-ssr-require.ts",
    ).replaceAll("\\", "/");
    const scopedTranslationPath = resolve(
      "src/vibe/core/i18n/core/scoped-translation.ts",
    ).replaceAll("\\", "/");

    const childDir = join(root, "src", "child", "i18n");
    const parentDir = join(root, "src", "parent", "i18n");
    mkdirSync(join(childDir, "en"), { recursive: true });
    mkdirSync(join(childDir, "de"), { recursive: true });
    mkdirSync(join(childDir, "hi"), { recursive: true });
    mkdirSync(join(parentDir, "en"), { recursive: true });
    mkdirSync(join(parentDir, "de"), { recursive: true });
    mkdirSync(join(parentDir, "hi"), { recursive: true });

    writeFileSync(
      join(childDir, "en", "index.ts"),
      'export const translations = { label: "English v1" };\n',
    );
    writeFileSync(
      join(childDir, "de", "index.ts"),
      'export const translations = { label: "Deutsch v1" };\n',
    );
    writeFileSync(
      join(childDir, "hi", "index.ts"),
      'export const translations = { label: "Hindi v1" };\n',
    );
    writeFileSync(
      join(childDir, "index.ts"),
      [
        `import { createScopedTranslation } from ${JSON.stringify(scopedTranslationPath)};`,
        'import { translations as enTranslations } from "./en";',
        "export const scopedTranslation = createScopedTranslation({",
        "  en: enTranslations,",
        '  de: () => require("./de").translations,',
        '  pl: () => ({}),',
        '  fr: () => ({}),',
        '  hi: () => require("./hi").translations,',
        "});",
      ].join("\n"),
    );

    writeFileSync(
      join(parentDir, "en", "index.ts"),
      'import { translations as child } from "../../../child/i18n/en";\nexport const translations = { child, own: "Parent EN" };\n',
    );
    writeFileSync(
      join(parentDir, "de", "index.ts"),
      'import { translations as child } from "../../../child/i18n/de";\nexport const translations = { child, own: "Parent DE" };\n',
    );
    writeFileSync(
      join(parentDir, "hi", "index.ts"),
      'import { translations as child } from "../../../child/i18n/hi";\nexport const translations = { child, own: "Parent HI" };\n',
    );
    writeFileSync(
      join(parentDir, "index.ts"),
      [
        `import { createScopedTranslation } from ${JSON.stringify(scopedTranslationPath)};`,
        'import { translations as enTranslations } from "./en";',
        "export const scopedTranslation = createScopedTranslation({",
        "  en: enTranslations,",
        '  de: () => require("./de").translations,',
        '  pl: () => ({}),',
        '  fr: () => ({}),',
        '  hi: () => require("./hi").translations,',
        "});",
      ].join("\n"),
    );

    const hmrPlugin: Plugin = {
      name: "test-dev-ssr-i18n",
      transform(code, id, opts) {
        const cleanId = id.replaceAll("\\", "/").replace(/\?.*$/, "");
        if (cleanId === devSsrRequirePath || !code.includes("require(")) {
          return undefined;
        }
        if (opts?.ssr || this.environment?.config.consumer === "server") {
          return {
            code: `import { createDevSsrRequire as __createDevSsrRequire } from ${JSON.stringify(devSsrRequirePath)};\nconst require = __createDevSsrRequire(${JSON.stringify(cleanId)});\n${code}`,
            map: null,
          };
        }
        const rewritten = transformViteClientLocaleSource(code, id);
        return rewritten !== code ? { code: rewritten, map: null } : undefined;
      },
    };

    const server = await createServer({
      root,
      configFile: false,
      appType: "custom",
      logLevel: "silent",
      server: { middlewareMode: true, watch: null },
      resolve: {
        alias: [
          {
            find: /^@\//,
            replacement: `${resolve("src").replaceAll("\\", "/")}/`,
          },
        ],
      },
      plugins: [hmrPlugin],
    });

    try {
      const ssrEnv = server.environments.ssr;
      expect(isRunnableDevEnvironment(ssrEnv)).toBe(true);
      if (!isRunnableDevEnvironment(ssrEnv)) {
        return;
      }

      const parentIndexFile = join(parentDir, "index.ts").replaceAll("\\", "/");
      const childIndexFile = join(childDir, "index.ts").replaceAll("\\", "/");
      const childDeFile = join(childDir, "de", "index.ts").replaceAll(
        "\\",
        "/",
      );
      const childHiFile = join(childDir, "hi", "index.ts").replaceAll(
        "\\",
        "/",
      );

      const initialChild = readScopeTranslator(
        await ssrEnv.runner.import(childIndexFile),
      );
      const initialParent = readScopeTranslator(
        await ssrEnv.runner.import(parentIndexFile),
      );

      expect(initialChild("de-DE").t("label")).toBe("Deutsch v1");
      expect(initialParent("de-DE").t("child.label")).toBe("Deutsch v1");
      expect(initialChild("hi-IN").t("label")).toBe("Hindi v1");

      // Edit child German + English (new key) and child Hindi WITHOUT restarting Vite
      writeFileSync(
        join(childDir, "en", "index.ts"),
        'export const translations = { label: "English v2", freshKey: "Fresh EN" };\n',
      );
      writeFileSync(
        childDeFile,
        'export const translations = { label: "Deutsch v2", freshKey: "Frisch DE" };\n',
      );
      writeFileSync(
        childHiFile,
        'export const translations = { label: "Hindi v2", freshKey: "Naya HI" };\n',
      );

      // Simulate ssr-clear-on-hmr invalidation for childDeFile (non-English edit)
      const { modules } = resolveSsrHmrTargets(childDeFile, (file) =>
        ssrEnv.moduleGraph.getModulesByFile(file),
      );
      expect(modules.length).toBeGreaterThan(0);
      const toEvict = new Set<string>();
      const walk = (mod: (typeof modules)[number]): void => {
        if (!mod.id || toEvict.has(mod.id)) {
          return;
        }
        toEvict.add(mod.id);
        for (const importer of mod.importers) {
          walk(importer);
        }
      };
      for (const mod of modules) {
        walk(mod);
      }
      for (const id of toEvict) {
        const node = ssrEnv.runner.evaluatedModules.getModuleById(id);
        if (node) {
          ssrEnv.runner.evaluatedModules.invalidateModule(node);
        }
      }

      const updatedChild = readScopeTranslator(
        await ssrEnv.runner.import(childIndexFile),
      );
      const updatedParent = readScopeTranslator(
        await ssrEnv.runner.import(parentIndexFile),
      );

      expect(updatedChild("de-DE").t("label")).toBe("Deutsch v2");
      expect(updatedChild("de-DE").t("freshKey")).toBe("Frisch DE");
      expect(updatedParent("de-DE").t("child.label")).toBe("Deutsch v2");
      expect(updatedParent("de-DE").t("child.freshKey")).toBe("Frisch DE");
      expect(updatedChild("hi-IN").t("label")).toBe("Hindi v2");
      expect(updatedParent("hi-IN").t("child.freshKey")).toBe("Naya HI");

      // Edit ONLY childDeFile (do NOT touch en/index.ts) and verify live reload
      writeFileSync(
        childDeFile,
        'export const translations = { label: "Deutsch v3-only", freshKey: "Frisch DE v3" };\n',
      );
      const deOnlyTargets = resolveSsrHmrTargets(childDeFile, (file) =>
        ssrEnv.moduleGraph.getModulesByFile(file),
      );
      const deOnlyEvict = new Set<string>();
      const walkDeOnly = (
        mod: (typeof deOnlyTargets.modules)[number],
      ): void => {
        if (!mod.id || deOnlyEvict.has(mod.id)) {
          return;
        }
        deOnlyEvict.add(mod.id);
        for (const importer of mod.importers) {
          walkDeOnly(importer);
        }
      };
      for (const mod of deOnlyTargets.modules) {
        walkDeOnly(mod);
      }
      for (const id of deOnlyEvict) {
        const node = ssrEnv.runner.evaluatedModules.getModuleById(id);
        if (node) {
          ssrEnv.runner.evaluatedModules.invalidateModule(node);
        }
      }
      const deOnlyChild = readScopeTranslator(
        await ssrEnv.runner.import(childIndexFile),
      );
      const deOnlyParent = readScopeTranslator(
        await ssrEnv.runner.import(parentIndexFile),
      );
      expect(deOnlyChild("de-DE").t("label")).toBe("Deutsch v3-only");
      expect(deOnlyParent("de-DE").t("child.freshKey")).toBe("Frisch DE v3");

      // Verify Vite client transform produces lazy dynamic import + HMR dispose
      const clientResult = await server.environments.client.transformRequest(
        "/src/child/i18n/index.ts",
      );
      expect(clientResult?.code).toContain("globalThis.__vibeI18nRegistry");
      expect(clientResult?.code).toContain("import.meta.hot.dispose");
      expect(clientResult?.code).not.toContain("require(");
    } finally {
      await server.close();
    }
  });
});
