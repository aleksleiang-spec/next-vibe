import { describe, expect, test } from "bun:test";
import { SEO_LOCALES } from "next-vibe/core/i18n/core/seo-locales";

import { searchTopicCopy } from "./copy";
import { scopedTranslation } from "./i18n";
import {
  isSearchTopicPath,
  SEARCH_TOPIC_LINKS,
  SEARCH_TOPIC_PATHS,
} from "./paths";

const topics = Object.keys(SEARCH_TOPIC_PATHS).filter(isSearchTopicPath);

describe("search landing pages", () => {
  for (const locale of SEO_LOCALES) {
    test(`renders compact, localized snippets and answers in ${locale}`, () => {
      const { t } = scopedTranslation.scopedT(locale);
      for (const path of topics) {
        const { title, description, heading, answer } = searchTopicCopy(
          path,
          locale,
        );
        const anchor = t(`topics.${SEARCH_TOPIC_PATHS[path]}.link`);
        expect(title.length).toBeLessThanOrEqual(60);
        expect(description.length).toBeLessThanOrEqual(160);
        expect(description.length).toBeGreaterThan(110);
        expect(heading.length).toBeGreaterThan(12);
        expect(answer.length).toBeGreaterThan(75);
        expect(anchor.length).toBeGreaterThan(12);
        expect(
          [title, description, heading, answer, anchor].join(" "),
        ).not.toMatch(/\u2014|\bunfiltered\b|\{\{|topics\./iu);
        if (!locale.startsWith("en-")) {
          expect(title).not.toBe(searchTopicCopy(path, "en-GLOBAL").title);
          expect(answer).not.toBe(searchTopicCopy(path, "en-GLOBAL").answer);
        }
      }
    });
  }

  test("gives every target crawlable links from at least three related routes", () => {
    for (const path of topics) {
      const sources = Object.entries(SEARCH_TOPIC_LINKS).filter(
        ([source, links]) => source !== path && links?.includes(path),
      );
      expect(sources.length).toBeGreaterThanOrEqual(3);
    }
    for (const [source, links] of Object.entries(SEARCH_TOPIC_LINKS)) {
      const destinations = links ?? [];
      expect(destinations.length).toBeGreaterThan(0);
      expect(new Set(destinations).size).toBe(destinations.length);
      expect(destinations).not.toContain(source);
    }
  });
});
