/**
 * Webpack loader (browser compile only): per-locale translations.
 *
 * Every scope's `i18n/index.ts` lazy-loads its non-English translations with
 * `de: () => require("./de").translations`. A synchronous require still puts
 * the de + pl objects into the same client chunk, so every visitor downloaded
 * all three languages.
 *
 * In the browser this loader rewrites each lazy require into a
 * top-level-awaited dynamic import that only runs for the page's language,
 * and registers every dictionary in `globalThis.__vibeI18nRegistry` so a
 * client-side language switch (`client-language-switch.ts`) can load the new
 * language for every evaluated scope before the UI re-renders:
 *
 *   const __vibeI18n_0 = { language: "de", value: __vibeI18nLang === "de"
 *     ? (await import("./de")).translations : undefined,
 *     load: () => import("./de") };
 *   __vibeI18nScope.push(__vibeI18n_0);
 *   ...
 *   de: () => __vibeI18n_0.value ?? {},
 *
 * The page language is `globalThis.__vibeI18nActiveLang` once a client switch
 * set it (chunks evaluated after the switch load the new language), else the
 * URL's locale segment (`/de-DE/...`).
 *
 * Top-level await keeps `t()` synchronous: importers wait for the chunk before
 * they render, on hydration and on lazily loaded routes alike. A missing
 * language resolves to `{}` and `createScopedTranslation` falls back to English.
 *
 * Server, native and CLI builds never run this loader (they keep the sync
 * require). The Vite dev client (`vite-compiler.ts`, `cjs-require-polyfill`)
 * calls `transformClientLocaleSource` below, so dev and prod behave the same.
 */

"use strict";

const LAZY_LOCALE_PATTERN =
  /\(\)\s*=>\s*require\((["'])([^"'`]+\/(de|pl|fr|it|es|sk|hi|pt|id))\1\)\.translations/g;

const LANGUAGE_EXPRESSION =
  'typeof globalThis.__vibeI18nActiveLang === "string" ? globalThis.__vibeI18nActiveLang : typeof location === "undefined" ? undefined : (location.pathname.split("/")[1] || "").split("-")[0].toLowerCase()';

/**
 * @param {string} source
 * @returns {string}
 */
function transformClientLocaleSource(source) {
  if (!source.includes("require(")) {
    return source;
  }
  const declarations = [];
  let counter = 0;
  const rewritten = source.replace(
    LAZY_LOCALE_PATTERN,
    (...[, , specifier, language]) => {
      const name = `__vibeI18n_${counter++}`;
      const lang = JSON.stringify(language);
      const spec = JSON.stringify(specifier);
      declarations.push(
        `const ${name} = { language: ${lang}, value: __vibeI18nLang === ${lang} ? (await import(${spec})).translations : undefined, load: () => import(${spec}) };`,
        `__vibeI18nScope.push(${name});`,
      );
      return `() => ${name}.value ?? {}`;
    },
  );
  if (declarations.length === 0) {
    return source;
  }
  return `const __vibeI18nLang = ${LANGUAGE_EXPRESSION};\nconst __vibeI18nScope = (globalThis.__vibeI18nRegistry ??= []);\n${declarations.join("\n")}\n${rewritten}`;
}

/** Apply the browser locale loader to Vite scope IDs, including HMR queries. */
function transformViteClientLocaleSource(source, id) {
  const path = id.replace(/\?.*$/, "");
  const isScope =
    /[\\/](?:i18n|layout-i18n|i18n[\\/]shared)[\\/]index\.ts$/.test(path);
  return isScope ? transformClientLocaleSource(source) : source;
}

/** Give Vite's SSR graph an import edge for a locale edited in development. */
function transformDevSsrLocaleSource(source) {
  const imports = [];
  const rewritten = source.replace(
    LAZY_LOCALE_PATTERN,
    (...[, , specifier]) => {
      const name = `__vibeSsrI18n_${imports.length}`;
      imports.push(
        `import { translations as ${name} } from ${JSON.stringify(specifier)};`,
      );
      return `() => ${name}`;
    },
  );
  return imports.length ? `${imports.join("\n")}\n${rewritten}` : source;
}

/** Eager dev SSR imports for pages that need live locale edits at hydration. */
function transformViteDevSsrLocaleSource(source, id) {
  const path = id.replaceAll("\\", "/").replace(/\?.*$/, "");
  const isLiveScope =
    /\/src\/(?:_pages\/(?:create|story\/(?:_components|business|dpa|framework|self-host))|user\/public\/signup|vibe\/(?:help-tool|agent\/(?:ai-stream\/stream|media-studio\/history|models)))\/i18n\/index\.ts$/.test(
      path,
    );
  return isLiveScope ? transformDevSsrLocaleSource(source) : source;
}

/**
 * @this {{ cacheable?: (flag: boolean) => void }}
 * @param {string} source
 * @returns {string}
 */
function clientLocaleLoader(source) {
  if (this && typeof this.cacheable === "function") {
    this.cacheable(true);
  }
  return transformClientLocaleSource(source);
}

module.exports = clientLocaleLoader;
module.exports.transformClientLocaleSource = transformClientLocaleSource;
module.exports.transformDevSsrLocaleSource = transformDevSsrLocaleSource;
module.exports.transformViteClientLocaleSource =
  transformViteClientLocaleSource;
module.exports.transformViteDevSsrLocaleSource =
  transformViteDevSsrLocaleSource;
