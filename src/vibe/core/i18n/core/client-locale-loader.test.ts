import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

import { Glob } from "bun";
import { describe, expect, it } from "bun:test";

import {
  getDevSsrLocaleTargets,
  transformClientLocaleSource,
  transformDevSsrLocaleSource,
  transformViteClientLocaleSource,
} from "./client-locale-loader.cjs";

const SCOPE_GLOB = new Glob("src/**/en/index.ts");

describe("client-locale-loader", () => {
  it("rewrites lazy non-English requires into page-language dynamic imports", () => {
    const source = [
      'import { translations as enTranslations } from "./en";',
      "export const scopedTranslation = createScopedTranslation({",
      "  en: enTranslations,",
      '  de: () => require("./de").translations,',
      '  pl: () => require("next-vibe/ui/i18n/pl").translations,',
      '  fr: () => require("./fr").translations,',
      '  it: () => require("./it").translations,',
      '  es: () => require("./es").translations,',
      '  pt: () => require("./pt").translations,',
      '  id: () => require("./id").translations,',
      "});",
    ].join("\n");

    const out = transformClientLocaleSource(source);

    expect(out).not.toContain("require(");
    expect(out).toContain(
      'const __vibeI18n_0 = { language: "de", value: __vibeI18nLang === "de" ? (await import("./de")).translations : undefined, load: () => import("./de") };',
    );
    expect(out).toContain(
      'const __vibeI18n_1 = { language: "pl", value: __vibeI18nLang === "pl" ? (await import("next-vibe/ui/i18n/pl")).translations : undefined, load: () => import("next-vibe/ui/i18n/pl") };',
    );
    expect(out).toContain('await import("./it")');
    expect(out).toContain('await import("./es")');
    expect(out).toContain('await import("./pt")');
    expect(out).toContain('await import("./id")');
    expect(out).toContain("de: () => __vibeI18n_0.value ?? {},");
    expect(out).toContain("pl: () => __vibeI18n_1.value ?? {},");
    expect(out).toContain(
      'const __vibeI18n_2 = { language: "fr", value: __vibeI18nLang === "fr" ? (await import("./fr")).translations : undefined, load: () => import("./fr") };',
    );
    expect(out).toContain("fr: () => __vibeI18n_2.value ?? {},");
    // Every dictionary is registered for a later client-side language switch
    expect(out).toContain(
      "const __vibeI18nScope = (globalThis.__vibeI18nRegistry ??= []);",
    );
    expect(out).toContain("__vibeI18nScope.push(__vibeI18n_0);");
    expect(out).toContain("__vibeI18nScope.push(__vibeI18n_2);");
    // A client switch overrides the URL language for chunks evaluated later
    expect(out).toContain(
      'typeof globalThis.__vibeI18nActiveLang === "string" ? globalThis.__vibeI18nActiveLang',
    );
    // Webpack client loader never emits Vite-only import.meta.hot hooks
    expect(out).not.toContain("import.meta.hot");
  });

  it("leaves files without the lazy pattern untouched", () => {
    const source = 'export const a = require("./x").value;';
    expect(transformClientLocaleSource(source)).toBe(source);
  });

  it.each([
    "src/_pages/create/i18n/index.ts",
    "src/_pages/layout-i18n/index.ts",
    "src/vibe/core/i18n/shared/index.ts",
  ])("keeps Vite locale loading lazy after an HMR request for %s", (file) => {
    const id = resolve(file);
    const source = readFileSync(id, "utf8");
    const out = transformViteClientLocaleSource(source, id);

    expect(out).not.toContain("require(");
    for (const language of [
      "de",
      "pl",
      "fr",
      "it",
      "es",
      "sk",
      "hi",
      "pt",
      "id",
    ]) {
      expect(out).toContain(
        `value: __vibeI18nLang === "${language}" ? (await import("./${language}")).translations : undefined, load: () => import("./${language}")`,
      );
    }
    expect(out).toContain("import.meta.hot.dispose");
    expect(transformViteClientLocaleSource(source, `${id}?t=123`)).toBe(out);
  });

  it("makes edited locale sources dependencies of the production SSR transform", () => {
    const out = transformDevSsrLocaleSource(
      'export const locales = { pl: () => require("./pl").translations };',
    );
    expect(out).toBe(
      'import { translations as __vibeSsrI18n_0 } from "./pl";\nexport const locales = { pl: () => __vibeSsrI18n_0 };',
    );
  });

  it.each([
    ["/repo/src/_pages/story/business/i18n/de/index.ts", "de", "/repo/src/_pages/story/business/i18n"],
    ["/repo/src/_pages/layout-i18n/pl/index.ts", "pl", "/repo/src/_pages/layout-i18n"],
    ["/repo/src/vibe/core/i18n/shared/fr/index.ts", "fr", "/repo/src/vibe/core/i18n/shared"],
    ["/repo/src/vibe/ui/web/i18n/it/index.ts", "it", "/repo/src/vibe/ui/web/i18n"],
    ["/repo/src/credits/i18n/es/index.ts", "es", "/repo/src/credits/i18n"],
    ["/repo/src/vibe/help-tool/i18n/sk/index.ts", "sk", "/repo/src/vibe/help-tool/i18n"],
    ["/repo/src/user/public/signup/i18n/hi/index.ts", "hi", "/repo/src/user/public/signup/i18n"],
    ["/repo/src/contact/i18n/pt/index.ts?t=456", "pt", "/repo/src/contact/i18n"],
    ["C:\\repo\\src\\contact\\i18n\\id\\index.ts", "id", "C:/repo/src/contact/i18n"],
  ])(
    "maps non-English locale file %s to its Vite-tracked SSR scope entries",
    (filePath, language, expectedScopeDir) => {
      expect(getDevSsrLocaleTargets(filePath)).toEqual({
        scopeDir: expectedScopeDir,
        language,
        enEntry: `${expectedScopeDir}/en/index.ts`,
        scopeEntry: `${expectedScopeDir}/index.ts`,
      });
    },
  );

  it("ignores English and non-locale files when resolving dev SSR locale targets", () => {
    expect(
      getDevSsrLocaleTargets("/repo/src/contact/i18n/en/index.ts"),
    ).toBeNull();
    expect(
      getDevSsrLocaleTargets("/repo/src/contact/i18n/index.ts"),
    ).toBeNull();
    expect(getDevSsrLocaleTargets("/repo/src/contact/route.ts")).toBeNull();
  });

  it("covers every scope in the repo (no non-English left in client bundles)", () => {
    const missed: string[] = [];
    let scopes = 0;
    for (const english of SCOPE_GLOB.scanSync({ cwd: process.cwd() })) {
      const file = join(dirname(dirname(english)), "index.ts");
      if (file.includes("/generated/")) {
        continue;
      }
      const source = readFileSync(file, "utf8");
      if (!/require\(["'][^"']+\/(de|pl)["']\)/.test(source)) {
        continue;
      }
      scopes++;
      if (transformClientLocaleSource(source).includes("require(")) {
        missed.push(file);
      }
    }
    expect(scopes).toBeGreaterThan(100);
    expect(missed).toEqual([]);
  });
});
