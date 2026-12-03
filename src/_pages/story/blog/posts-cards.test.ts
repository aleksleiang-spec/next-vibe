import { expect, test } from "bun:test";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { getLanguageFromLocale } from "next-vibe/core/i18n/core/language-utils";

import {
  buildBlogPostStructuredData,
  pageUrl,
} from "../../_components/structured-data";
import { buildLlmsTxt } from "../../_root/llms.txt/build-llms";
import { guideCards } from "./guide-links";
import { getBlogPostCard, listBlogPostCards } from "./posts-cards";
import { BLOG_POST_DATES, GUIDES_PENDING_PT_ID } from "./posts-meta";
import { HUB_GUIDES, relatedGuides } from "./topics";

const locales: CountryLanguage[] = [
  "en-GLOBAL",
  "de-DE",
  "pl-PL",
  "fr-FR",
  "it-IT",
  "es-ES",
  "sk-SK",
  "hi-IN",
  "pt-BR",
  "id-ID",
];

test.each(locales)("localized post lookups match the index in %s", (locale) => {
  const index = listBlogPostCards(locale);
  expect(new Set(index.map((card) => card.path)).size).toBe(index.length);
  for (const card of index) {
    expect(getBlogPostCard(card.slug, locale)).toEqual(card);
    expect(card.path).toBe(`/story/blog/${card.slug}`);
    const siblings = relatedGuides(card.slug).related;
    expect(siblings).not.toContain(card.slug);
    expect(new Set(siblings).size).toBe(siblings.length);
    expect(guideCards(locale, siblings)).toHaveLength(siblings.length);
  }
  for (const slugs of Object.values(HUB_GUIDES)) {
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(guideCards(locale, slugs).map((card) => card.slug)).toEqual([
      ...slugs,
    ]);
  }
});

test.each(["pt-BR", "pt-PT", "id-ID"] as const)(
  "queued guides stay out of public cards and LLM documents in %s",
  async (locale) => {
    const index = listBlogPostCards(locale);
    const pending = GUIDES_PENDING_PT_ID.map(([slug]) => slug);
    expect(
      index.find((card) => card.slug === "chub-ai-alternatives"),
    ).toBeDefined();
    expect(guideCards(locale, pending)).toEqual([]);
    const llmsTxt = await buildLlmsTxt(locale, "short");
    for (const slug of pending) {
      expect(index.some((card) => card.slug === slug)).toBe(false);
      expect(getBlogPostCard(slug, locale)).toBeUndefined();
      expect(llmsTxt).not.toContain(`/story/blog/${slug}`);
    }
  },
  60_000,
);

test.each(locales)(
  "blog cards supply localized structured data and both LLM documents in %s",
  async (locale) => {
    const cards = listBlogPostCards(locale);
    const language = getLanguageFromLocale(locale);
    const lines = cards.map((card) => {
      const url = pageUrl(locale, card.path);
      expect(
        buildBlogPostStructuredData({ locale, slug: card.slug }),
      ).toMatchObject({
        "@graph": [
          {
            "@type": "BlogPosting",
            headline: card.title,
            description: card.excerpt,
            articleSection: card.category,
            inLanguage: language,
            mainEntityOfPage: url,
            datePublished: BLOG_POST_DATES[card.slug],
          },
          { "@type": "BreadcrumbList" },
        ],
      });
      return `- [${card.title}](${url}): ${card.excerpt}`;
    });
    for (const variant of ["short", "full"] as const) {
      const documentLines = new Set(
        (await buildLlmsTxt(locale, variant)).split("\n"),
      );
      for (const line of lines) {
        expect(documentLines.has(line), line).toBe(true);
      }
    }
  },
  60_000,
);
