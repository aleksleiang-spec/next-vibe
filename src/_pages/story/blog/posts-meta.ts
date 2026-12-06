/**
 * Blog post registry - one place for slug, publication date and index order.
 * Dates are the day each post first shipped (first commit of its page).
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { getLanguageFromLocale } from "next-vibe/core/i18n/core/language-utils";
import { SEO_LOCALES } from "next-vibe/core/i18n/core/seo-locales";

export const BLOG_POST_DATES = {
  "ai-with-no-restrictions": "2026-12-05",
  "best-uncensored-ai": "2026-12-05",
  "ask-uncensored-ai": "2026-12-04",
  "glm-flash-vs-deepseek-flash": "2026-12-04",
  "gemini-4-vs-gpt-6-2": "2026-12-04",
  "seedream-uncensored-guide": "2026-12-04",
  "deepseek-r1-guide": "2026-12-04",
  "venice-uncensored-1-2-guide": "2026-12-03",
  "glm-uncensored-model-guide": "2026-12-03",
  "gemma-uncensored-model-guide": "2026-12-03",
  "lustify-v8-image-guide": "2026-12-03",
  "wan-video-model-guide": "2026-12-03",
  "seedance-vs-wan": "2026-12-03",
  "uncensored-models-in-ollama": "2026-12-03",
  "abliterated-model-gguf-guide": "2026-12-03",
  "glm-flash-heretic-guide": "2026-12-03",
  "janitor-ai-vs-sillytavern": "2026-12-03",
  "chub-ai-vs-character-ai": "2026-12-03",
  "venice-vs-nanogpt": "2026-12-03",
  "deepseek-uncensored-api-quickstart": "2026-12-03",
  "ai-fanfiction-writing-workflow": "2026-12-03",
  "grok-video-alternatives": "2026-12-03",
  "payment-censorship": "2026-12-02",
  "uncensored-ai-alternatives": "2026-12-01",
  "azure-openai-alternatives": "2026-11-27",
  "bedrock-alternatives": "2026-11-27",
  "ai-agent-runs-a-startup": "2026-11-25",
  "ai-ops-agent-tudo-sobre-ia": "2026-11-25",
  "claude-alternatives": "2026-11-25",
  "nanogpt-alternatives": "2026-11-25",
  "sillytavern-alternatives": "2026-11-25",
  "crushon-ai-alternatives": "2026-11-25",
  "chub-ai-alternatives": "2026-11-25",
  "poe-alternatives": "2026-11-24",
  "typingmind-alternatives": "2026-11-24",
  "janitor-ai-alternatives": "2026-11-24",
  "free-uncensored-ai": "2026-11-24",
  "freedomgpt-alternatives": "2026-11-24",
  "gab-ai-alternatives": "2026-11-24",
  "nofiltergpt-alternatives": "2026-11-23",
  "deepseek-uncensored": "2026-11-22",
  "grok-alternative": "2026-11-22",
  "claude-without-filters": "2026-11-22",
  "openrouter-alternatives": "2026-11-22",
  "best-uncensored-llm": "2026-11-22",
  "uncensored-ai-writer": "2026-11-22",
  "unbiased-ai-chatbot": "2026-11-22",
  "ai-chat-no-sign-up": "2026-11-22",
  "uncensored-llm-without-gpu": "2026-11-21",
  "uncensored-llm-api": "2026-11-27",
  "chatgpt-jailbreak-alternative": "2026-11-21",
  "venice-ai-alternatives": "2026-11-21",
  "character-ai-alternatives": "2026-11-19",
  "abliterated-vs-uncensored-models": "2026-11-19",
  "uncensored-ai-image-generator": "2026-11-17",
  "ai-roleplay-without-filter": "2026-11-17",
  "ai-music-and-voice-generators": "2026-11-16",
  "ai-video-generators-compared": "2026-11-15",
  "openai-anthropic-compatible-api": "2026-11-15",
  "chatgpt-alternative-without-filters": "2026-11-13",
  "unbottled-api-in-coding-tools": "2026-11-12",
  "uncensored-models-what-each-is-good-at": "2026-11-09",
  "model-refresh-uncensored-providers": "2026-11-07",
  "whats-new-november-2026": "2026-11-06",
  "hermes-thea-two-way-remote": "2026-11-06",
  "interactive-coding-agent": "2026-11-06",
  "e2e-tests-found-real-bugs": "2026-11-06",
  "whats-new-may-2026": "2026-05-04",
  "whats-new-april-2026": "2026-04-06",
  "one-endpoint-every-surface": "2026-04-03",
  "skill-sharing-economy": "2026-03-30",
  "referral-for-beginners": "2026-03-30",
  "referral-for-developers": "2026-03-30",
  "referral-for-affiliate-pros": "2026-03-30",
  "one-codebase-13-platforms": "2026-03-28",
  "type-checker-made-ai-stop-lying": "2026-03-28",
  "dead-trading-bot-to-monitoring-engine": "2026-03-28",
} as const;

export type BlogPostSlug = keyof typeof BLOG_POST_DATES;

/**
 * Card keys of guides published without Portuguese and Indonesian editions
 * (a union of `posts.*` keys, `never` while every guide has both).
 */
export type PendingGuideCardKey = never;

/**
 * Guides published without Portuguese and Indonesian editions. Listed guides
 * redirect pt/id requests to English and stay out of pt/id cards, sitemaps
 * and hreflang until their dictionaries exist.
 */
export const GUIDES_PENDING_PT_ID: readonly (readonly [
  BlogPostSlug,
  PendingGuideCardKey,
])[] = [];

export function hasBlogPostTranslation(
  slug: string,
  locale: CountryLanguage,
): boolean {
  const language = getLanguageFromLocale(locale);
  return (
    (language !== "pt" && language !== "id") ||
    !GUIDES_PENDING_PT_ID.some(([pendingSlug]) => pendingSlug === slug)
  );
}

export function blogPostSeoLocales(slug: string): CountryLanguage[] {
  return SEO_LOCALES.filter((locale) => hasBlogPostTranslation(slug, locale));
}

const postDateFormatters = new Map<
  ReturnType<typeof getLanguageFromLocale>,
  Intl.DateTimeFormat
>();

/** "4 May 2026" / "4. Mai 2026" / "4 maja 2026" - UTC so SSR and client agree. */
export function formatPostDate(
  slug: BlogPostSlug,
  locale: CountryLanguage,
): string {
  const language = getLanguageFromLocale(locale);
  let formatter = postDateFormatters.get(language);
  if (formatter === undefined) {
    formatter = new Intl.DateTimeFormat(language, {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
    postDateFormatters.set(language, formatter);
  }
  return formatter.format(new Date(`${BLOG_POST_DATES[slug]}T00:00:00Z`));
}
