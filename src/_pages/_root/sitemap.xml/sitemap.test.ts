import { describe, expect, test } from "bun:test";
import type { AgentEnvAvailability } from "next-vibe/agent/env-availability";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { SkillsRepository } from "next-vibe/agent/skills/repository";
import {
  seoLanguageAlternates,
  SEO_LOCALES,
} from "next-vibe/core/i18n/core/seo-locales";

import { CREATE_KINDS } from "../../create/_shared/create-kinds";
import { moreComparisons } from "../../models/_shared/model-compare";
import {
  canonicalComparisonPath,
  isIndexableComparison,
  listModelFacts,
  suggestComparisons,
} from "../../models/_shared/model-facts";
import { listMediaFacts } from "../../models/_shared/model-media-facts";
import {
  BLOG_POST_DATES,
  GUIDES_PENDING_PT_ID,
} from "../../story/blog/posts-meta";
import {
  buildSitemapIndexXml,
  buildSitemapXml,
  collectSitemapEntries,
  listSitemapUrls,
  parseSitemapPart,
  SITEMAP_STATIC_PATHS,
  SITEMAP_TYPES,
  sitemapType,
} from "./build-sitemap";
import * as rootRoute from "./root-route";

/** Every provider key configured. */
const ALL: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: true,
  voice: true,
  braveSearch: true,
  kagiSearch: true,
  mojeekSearch: true,
  yepSearch: true,
  anySearch: true,
  uncensoredAI: true,
  freedomGPT: true,
  gabAI: true,
  veniceAI: true,
  nanoGPT: true,
  scrappey: true,
  openAiImages: true,
  openAiStt: true,
  replicate: true,
  falAi: true,
  modelsLab: true,
  edenAiStt: true,
  deepgram: true,
  openAiTts: true,
  edenAiTts: true,
  elevenlabs: true,
  unbottledSystem: false,
  unbottledForce: false,
};

const BASE = "https://example.test";

function locs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? "");
}

function pathsUnder(urls: readonly string[], prefix: string): string[] {
  return urls.filter((url) => {
    const path = url.slice(BASE.length).replace(/^\/[a-z]{2}-[A-Z]+/, "");
    return path.startsWith(prefix);
  });
}

describe("sitemap.xml", () => {
  test("is never prerendered at build time", () => {
    // A prerendered sitemap is baked with the build's placeholder env (no
    // provider keys): prod shipped zero model pages that way.
    expect(rootRoute.dynamic).toBe("force-dynamic");
  });

  test("lists every model, comparison, media, skill and published blog edition", () => {
    const skillPages = [
      ...SkillsRepository.listPublicDefaultSkillIds().map((id) => ({
        id,
        updatedAt: null,
      })),
      { id: "community-skill", updatedAt: new Date("2026-11-01T10:00:00Z") },
    ];
    const urls = locs(buildSitemapXml(ALL, skillPages, BASE));
    const n = SEO_LOCALES.length;
    const blogUrls = new Set(pathsUnder(urls, "/story/blog/"));

    const chat = listModelFacts(ALL);
    const media = listMediaFacts(ALL);
    expect(chat.length).toBeGreaterThan(0);
    expect(media.length).toBeGreaterThan(0);

    const compare = pathsUnder(urls, "/models/compare/");
    const modelPages = pathsUnder(urls, "/models/").filter(
      (url) =>
        !url.includes("/models/compare/") &&
        !url.endsWith("/models/compare") &&
        !url.endsWith("/models/changelog"),
    );
    expect(modelPages.length).toBe((chat.length + media.length) * n);
    expect(compare.length).toBeGreaterThan(0);
    expect(pathsUnder(urls, "/skill/").length).toBe(skillPages.length * n);
    const pendingGuides = new Set<string>(
      GUIDES_PENDING_PT_ID.map(([slug]) => slug),
    );
    expect(blogUrls.size).toBe(
      Object.keys(BLOG_POST_DATES).length * n - pendingGuides.size * 2,
    );

    for (const locale of SEO_LOCALES) {
      expect(urls).toContain(`${BASE}/${locale}/story`);
      expect(urls).toContain(`${BASE}/${locale}/story/uncensored-ai`);
      expect(urls).toContain(`${BASE}/${locale}/story/uncensored-ai-faq`);
      expect(urls).toContain(`${BASE}/${locale}/story/abliterated-ai-chat`);
      expect(urls).toContain(`${BASE}/${locale}/models/${chat[0]?.slug}`);
      expect(urls).toContain(`${BASE}/${locale}/models/${media[0]?.slug}`);
      expect(urls).toContain(`${BASE}/${locale}/skill/community-skill`);
      expect(urls).toContain(`${BASE}/${locale}/models/changelog`);
      for (const slug of Object.keys(BLOG_POST_DATES)) {
        const pending =
          (locale === "pt-BR" || locale === "id-ID") && pendingGuides.has(slug);
        expect(blogUrls.has(`${BASE}/${locale}/story/blog/${slug}`)).toBe(
          !pending,
        );
      }
    }
    const faqEntry = collectSitemapEntries(ALL).find(
      (entry) => entry.path === "/story/uncensored-ai-faq",
    );
    expect(faqEntry?.lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.length).toBeGreaterThan(SITEMAP_STATIC_PATHS.length * n);
  });

  test("lists only published blog editions in child sitemaps and hreflang", () => {
    const en = buildSitemapXml(ALL, [], BASE, {
      type: "blog",
      locale: "en-GLOBAL",
    });
    for (const locale of ["pt-BR", "id-ID"] as const) {
      const localized = buildSitemapXml(ALL, [], BASE, {
        type: "blog",
        locale,
      });
      expect(localized).toContain(
        `<loc>${BASE}/${locale}/story/blog/chub-ai-alternatives</loc>`,
      );
      for (const [slug] of GUIDES_PENDING_PT_ID) {
        expect(en).toContain(`<loc>${BASE}/en-GLOBAL/story/blog/${slug}</loc>`);
        const deferredHref = `${BASE}/${locale}/story/blog/${slug}`;
        expect(en).not.toContain(deferredHref);
        expect(localized).not.toContain(deferredHref);
      }
    }
  });

  test("lists the public hub pages (help, self-host, framework, business, create, skills, pricing) in every SEO locale", () => {
    const urls = new Set(locs(buildSitemapXml(ALL, [], BASE)));
    const hubs = [
      "/help",
      "/docs/api",
      "/story/self-host",
      "/story/framework",
      "/story/business",
      "/story/build-a-skill",
      "/subscription/overview",
      "/skills",
      "/models",
      "/models/changelog",
      "/create",
      ...CREATE_KINDS.map((kind) => `/create/${kind}`),
    ];
    for (const locale of SEO_LOCALES) {
      for (const path of hubs) {
        expect(urls.has(`${BASE}/${locale}${path}`), `${locale}${path}`).toBe(
          true,
        );
      }
    }
  });

  test("GET serves model pages whenever a chat provider key is configured", async () => {
    const availability = await getEnvAvailability();
    const index = await rootRoute.GET(
      new Request("http://localhost/sitemap.xml"),
    );
    expect(index.status).toBe(200);
    const children = locs(await index.text());
    expect(children.length).toBeGreaterThan(0);
    const fetchChild = async (type: string): Promise<string[]> => {
      const child = children.find((url) =>
        url.endsWith(`?type=${type}&amp;locale=en-GLOBAL`),
      );
      if (!child) {
        return [];
      }
      const query = child.slice(child.indexOf("?")).replaceAll("&amp;", "&");
      const response = await rootRoute.GET(
        new Request(`http://localhost/sitemap.xml${query}`),
      );
      expect(response.status).toBe(200);
      return locs(await response.text());
    };
    expect((await fetchChild("skills")).length).toBeGreaterThan(0);
    if (listModelFacts(availability).length > 0) {
      expect((await fetchChild("models")).length).toBeGreaterThan(0);
    }
    const unknown = await rootRoute.GET(
      new Request("http://localhost/sitemap.xml?type=nope&locale=en-GLOBAL"),
    );
    expect(unknown.status).toBe(404);
    const nonCanonical = await rootRoute.GET(
      new Request("http://localhost/sitemap.xml?type=blog&locale=en-US"),
    );
    expect(nonCanonical.status).toBe(404);
  }, 60_000);

  test("index splits every URL into exactly one type x locale child", () => {
    const skillPages = [{ id: "community-skill", updatedAt: null }];
    const full = locs(buildSitemapXml(ALL, skillPages, BASE));
    const index = buildSitemapIndexXml(ALL, skillPages, BASE);
    expect(index).toContain("<sitemapindex");
    const children = locs(index);
    expect(children.length).toBe(SITEMAP_TYPES.length * SEO_LOCALES.length);
    const union: string[] = [];
    for (const child of children) {
      const params = new URL(child.replaceAll("&amp;", "&")).searchParams;
      const part = parseSitemapPart(params);
      if (!part) {
        expect.unreachable(`unparseable child ${child}`);
      }
      const urls = locs(buildSitemapXml(ALL, skillPages, BASE, part));
      expect(urls.length, child).toBeGreaterThan(0);
      for (const url of urls) {
        expect(url.startsWith(`${BASE}/${part.locale}/`), url).toBe(true);
        const path = new URL(url).pathname.slice(part.locale.length + 1);
        expect(sitemapType(path), url).toBe(part.type);
      }
      union.push(...urls);
    }
    expect(union.toSorted()).toEqual(full.toSorted());
    expect(
      listSitemapUrls(ALL, skillPages, BASE).map(({ url }) => url),
    ).toEqual(full);
    // en-US canonicalizes to en-GLOBAL: never listed.
    expect(full.some((url) => url.startsWith(`${BASE}/en-US/`))).toBe(false);
  });

  test("omits redirecting paths and skill IDs that do not resolve as landing pages", () => {
    const xml = buildSitemapXml(
      ALL,
      [
        "community-skill",
        "community-skill",
        "science-bot",
        "thea__brilliant",
        "default",
        ".",
        "oops/",
      ].map((id) => ({ id, updatedAt: null })),
      BASE,
    );
    const urls = locs(xml);
    expect(pathsUnder(urls, "/skill/")).toEqual(
      SEO_LOCALES.map((locale) => `${BASE}/${locale}/skill/community-skill`),
    );
    for (const locale of SEO_LOCALES) {
      expect(urls).not.toContain(`${BASE}/${locale}`);
      expect(urls).not.toContain(`${BASE}/${locale}/subscription`);
      expect(urls).not.toContain(`${BASE}/${locale}/pricing`);
    }
    expect(urls.some((url) => url.endsWith("/"))).toBe(false);
  });

  test("includes the comparison targets linked from model detail and comparison pages", () => {
    const paths = new Set(collectSitemapEntries(ALL).map(({ path }) => path));
    const models = listModelFacts(ALL);
    const byId = new Map(models.map((facts) => [facts.id, facts]));
    for (const facts of models) {
      const suggestions = suggestComparisons(facts, ALL);
      for (const other of suggestions) {
        expect(paths.has(canonicalComparisonPath(facts, other))).toBe(true);
      }
      const first = suggestions[0];
      const exclude = first && byId.get(first.id);
      if (exclude) {
        for (const link of moreComparisons(facts, exclude, ALL)) {
          expect(paths.has(link.path)).toBe(true);
        }
      }
    }
  });

  test("lists one URL per comparison and points every hreflang at a listed canonical", () => {
    const xml = buildSitemapXml(ALL, [], BASE);
    const urls = new Set(locs(xml));
    const chatModels = new Map(
      listModelFacts(ALL).map((facts) => [facts.slug, facts]),
    );
    for (const url of pathsUnder([...urls], "/models/compare/")) {
      const [, locale, , , leftSlug, rightSlug] = new URL(url).pathname.split(
        "/",
      );
      const left = leftSlug && chatModels.get(leftSlug);
      const right = rightSlug && chatModels.get(rightSlug);
      if (!left || !right) {
        expect.unreachable("sitemap compares unavailable models");
      }
      expect(left.id).not.toBe(right.id);
      expect(isIndexableComparison(left, right)).toBe(true);
      const path = canonicalComparisonPath(left, right);
      expect(path).toBe(canonicalComparisonPath(right, left));
      expect(url).toBe(`${BASE}/${locale}${path}`);
    }
    for (const locale of SEO_LOCALES) {
      expect(
        urls.has(
          `${BASE}/${locale}/models/compare/deepseek-r1/deepseek-v4-pro`,
        ),
      ).toBe(true);
    }
    // Every legacy model with an available successor has its upgrade comparison
    // in the sitemap (real "old vs new" search queries).
    const legacyWithSuccessor = listModelFacts(ALL).filter(
      (facts) => facts.isLegacy && facts.successor !== null,
    );
    expect(legacyWithSuccessor.length).toBeGreaterThan(0);
    for (const legacy of legacyWithSuccessor) {
      if (!legacy.successor) {
        continue;
      }
      const upgradePath = canonicalComparisonPath(legacy, legacy.successor);
      for (const locale of SEO_LOCALES) {
        expect(urls.has(`${BASE}/${locale}${upgradePath}`)).toBe(true);
      }
    }
    for (const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const page = block[1] ?? "";
      const [url] = locs(page);
      if (!url) {
        expect.unreachable("sitemap entry lacks loc");
      }
      const [, , ...path] = new URL(url).pathname.split("/");
      const alternates = Object.fromEntries(
        [...page.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(
          ([, language, href]) => [language, href],
        ),
      );
      const localeFreePath = `/${path.join("/")}`;
      const pendingTranslation = GUIDES_PENDING_PT_ID.some(
        ([slug]) => localeFreePath === `/story/blog/${slug}`,
      );
      const editionLocales = pendingTranslation
        ? SEO_LOCALES.filter(
            (locale) => locale !== "pt-BR" && locale !== "id-ID",
          )
        : SEO_LOCALES;
      expect(alternates).toEqual(
        seoLanguageAlternates(BASE, localeFreePath, editionLocales),
      );
      for (const target of Object.values(alternates)) {
        expect(urls.has(target ?? "")).toBe(true);
      }
    }
  });

  test("lists only self-canonical URL shapes: SEO locale, no query, no skill variant, no trailing slash", () => {
    const xml = buildSitemapXml(ALL, [], BASE);
    const seo = new Set<string>(SEO_LOCALES);
    for (const url of locs(xml)) {
      const parsed = new URL(url);
      const [, locale, ...rest] = parsed.pathname.split("/");
      // Non-SEO locales (en-US, pl-US, ...) canonicalize to an SEO locale.
      expect(seo.has(locale ?? "")).toBe(true);
      // Query variants (?tab=, ?model=) canonicalize to the bare path.
      expect(parsed.search).toBe("");
      expect(parsed.hash).toBe("");
      expect(url.endsWith("/")).toBe(false);
      // /skill/<id>__<variant> canonicalizes to /skill/<id>.
      if (rest[0] === "skill") {
        expect(rest[1]?.includes("__")).toBe(false);
      }
    }
  });
});
