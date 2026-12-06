/**
 * Blog topic clusters - which section of the blog index a post sits in, which
 * landing page is its hub, and which sibling guides it recommends. One source
 * for the grouped blog index, the hub pages' guide lists and the "Related
 * guides" block at the end of every post.
 */

import { BLOG_POST_SLUGS } from "./posts-cards";
import type { BlogPostSlug } from "./posts-meta";

/** Blog index sections, in display order. */
export const BLOG_TOPICS = [
  "uncensored",
  "media",
  "developers",
  "updates",
  "engineering",
  "referral",
] as const;

export type BlogTopic = (typeof BLOG_TOPICS)[number];

/** Section of each post on the blog index. Exhaustive: a new post needs one. */
export const POST_TOPICS: Record<BlogPostSlug, BlogTopic> = {
  "ai-with-no-restrictions": "uncensored",
  "best-uncensored-ai": "uncensored",
  "ask-uncensored-ai": "uncensored",
  "glm-flash-vs-deepseek-flash": "uncensored",
  "gemini-4-vs-gpt-6-2": "uncensored",
  "seedream-uncensored-guide": "media",
  "deepseek-r1-guide": "uncensored",
  "venice-uncensored-1-2-guide": "uncensored",
  "glm-uncensored-model-guide": "uncensored",
  "gemma-uncensored-model-guide": "uncensored",
  "lustify-v8-image-guide": "media",
  "wan-video-model-guide": "media",
  "seedance-vs-wan": "media",
  "uncensored-models-in-ollama": "uncensored",
  "abliterated-model-gguf-guide": "uncensored",
  "glm-flash-heretic-guide": "uncensored",
  "janitor-ai-vs-sillytavern": "uncensored",
  "chub-ai-vs-character-ai": "uncensored",
  "venice-vs-nanogpt": "developers",
  "deepseek-uncensored-api-quickstart": "developers",
  "ai-fanfiction-writing-workflow": "uncensored",
  "grok-video-alternatives": "media",
  "payment-censorship": "updates",
  "uncensored-ai-alternatives": "uncensored",
  "azure-openai-alternatives": "developers",
  "bedrock-alternatives": "developers",
  "ai-agent-runs-a-startup": "updates",
  "ai-ops-agent-tudo-sobre-ia": "updates",
  "claude-alternatives": "uncensored",
  "nanogpt-alternatives": "uncensored",
  "sillytavern-alternatives": "uncensored",
  "crushon-ai-alternatives": "uncensored",
  "chub-ai-alternatives": "uncensored",
  "poe-alternatives": "developers",
  "typingmind-alternatives": "developers",
  "janitor-ai-alternatives": "uncensored",
  "free-uncensored-ai": "uncensored",
  "freedomgpt-alternatives": "uncensored",
  "gab-ai-alternatives": "uncensored",
  "nofiltergpt-alternatives": "uncensored",
  "deepseek-uncensored": "uncensored",
  "grok-alternative": "uncensored",
  "claude-without-filters": "uncensored",
  "openrouter-alternatives": "developers",
  "best-uncensored-llm": "uncensored",
  "uncensored-ai-writer": "uncensored",
  "unbiased-ai-chatbot": "uncensored",
  "ai-chat-no-sign-up": "uncensored",
  "uncensored-llm-without-gpu": "uncensored",
  "uncensored-llm-api": "developers",
  "chatgpt-jailbreak-alternative": "uncensored",
  "venice-ai-alternatives": "uncensored",
  "character-ai-alternatives": "uncensored",
  "abliterated-vs-uncensored-models": "uncensored",
  "uncensored-ai-image-generator": "media",
  "ai-roleplay-without-filter": "uncensored",
  "ai-music-and-voice-generators": "media",
  "ai-video-generators-compared": "media",
  "openai-anthropic-compatible-api": "developers",
  "chatgpt-alternative-without-filters": "uncensored",
  "unbottled-api-in-coding-tools": "developers",
  "uncensored-models-what-each-is-good-at": "uncensored",
  "model-refresh-uncensored-providers": "uncensored",
  "whats-new-november-2026": "updates",
  "hermes-thea-two-way-remote": "updates",
  "interactive-coding-agent": "engineering",
  "e2e-tests-found-real-bugs": "engineering",
  "whats-new-may-2026": "updates",
  "whats-new-april-2026": "updates",
  "one-endpoint-every-surface": "engineering",
  "skill-sharing-economy": "referral",
  "referral-for-beginners": "referral",
  "referral-for-developers": "referral",
  "referral-for-affiliate-pros": "referral",
  "one-codebase-13-platforms": "engineering",
  "type-checker-made-ai-stop-lying": "engineering",
  "dead-trading-bot-to-monitoring-engine": "engineering",
};

/** Landing pages that anchor a topic cluster. */
export type TopicHub = "uncensored" | "abliterated";

/** Locale-less path of each hub page. */
export const TOPIC_HUB_PATHS: Record<TopicHub, string> = {
  uncensored: "/story/uncensored-ai",
  abliterated: "/story/abliterated-ai-chat",
};

/** Short answer page that every uncensored hub and guide links to. */
export const UNCENSORED_AI_FAQ_PATH = "/story/uncensored-ai-faq";

/** Guides each hub page lists, most useful first. */
export const HUB_GUIDES: Record<TopicHub, readonly BlogPostSlug[]> = {
  uncensored: [
    "best-uncensored-ai",
    "best-uncensored-llm",
    "ai-with-no-restrictions",
    "ask-uncensored-ai",
    "uncensored-models-what-each-is-good-at",
    "abliterated-vs-uncensored-models",
    "venice-uncensored-1-2-guide",
    "lustify-v8-image-guide",
    "seedream-uncensored-guide",
    "wan-video-model-guide",
    "seedance-vs-wan",
    "janitor-ai-vs-sillytavern",
    "chub-ai-vs-character-ai",
    "venice-vs-nanogpt",
    "ai-fanfiction-writing-workflow",
    "grok-video-alternatives",
    "chatgpt-alternative-without-filters",
    "chatgpt-jailbreak-alternative",
    "claude-without-filters",
    "grok-alternative",
    "deepseek-uncensored",
    "unbiased-ai-chatbot",
    "uncensored-ai-writer",
    "ai-roleplay-without-filter",
    "claude-alternatives",
    "gemini-4-vs-gpt-6-2",
    "janitor-ai-alternatives",
    "chub-ai-alternatives",
    "crushon-ai-alternatives",
    "sillytavern-alternatives",
    "character-ai-alternatives",
    "venice-ai-alternatives",
    "uncensored-ai-alternatives",
    "nanogpt-alternatives",
    "nofiltergpt-alternatives",
    "freedomgpt-alternatives",
    "gab-ai-alternatives",
    "free-uncensored-ai",
    "ai-chat-no-sign-up",
    "uncensored-llm-without-gpu",
    "uncensored-llm-api",
    "azure-openai-alternatives",
    "bedrock-alternatives",
    "uncensored-ai-image-generator",
    "ai-video-generators-compared",
    "model-refresh-uncensored-providers",
  ],
  abliterated: [
    "abliterated-vs-uncensored-models",
    "best-uncensored-llm",
    "deepseek-uncensored",
    "glm-uncensored-model-guide",
    "glm-flash-vs-deepseek-flash",
    "deepseek-r1-guide",
    "gemma-uncensored-model-guide",
    "uncensored-models-in-ollama",
    "abliterated-model-gguf-guide",
    "glm-flash-heretic-guide",
    "deepseek-uncensored-api-quickstart",
    "uncensored-models-what-each-is-good-at",
    "unbiased-ai-chatbot",
    "chatgpt-jailbreak-alternative",
    "ai-chat-no-sign-up",
    "uncensored-llm-api",
  ],
};

interface RelatedGuideSet {
  hub: TopicHub | null;
  /** Two or three sibling guides, closest match first. */
  related: readonly BlogPostSlug[];
}

/** Curated hub + siblings. Posts not listed fall back to their topic. */
const CURATED_RELATED: Partial<Record<BlogPostSlug, RelatedGuideSet>> = {
  "ai-with-no-restrictions": {
    hub: "uncensored",
    related: [
      "chatgpt-alternative-without-filters",
      "free-uncensored-ai",
      "best-uncensored-ai",
    ],
  },
  "best-uncensored-ai": {
    hub: "uncensored",
    related: [
      "best-uncensored-llm",
      "deepseek-uncensored",
      "ai-with-no-restrictions",
    ],
  },
  "ask-uncensored-ai": {
    hub: "uncensored",
    related: [
      "uncensored-models-what-each-is-good-at",
      "free-uncensored-ai",
      "abliterated-vs-uncensored-models",
    ],
  },
  "glm-flash-vs-deepseek-flash": {
    hub: "abliterated",
    related: [
      "glm-uncensored-model-guide",
      "deepseek-uncensored",
      "deepseek-uncensored-api-quickstart",
    ],
  },
  "gemini-4-vs-gpt-6-2": {
    hub: "uncensored",
    related: [
      "chatgpt-alternative-without-filters",
      "claude-alternatives",
      "best-uncensored-llm",
    ],
  },
  "seedream-uncensored-guide": {
    hub: "uncensored",
    related: [
      "lustify-v8-image-guide",
      "uncensored-ai-image-generator",
      "seedance-vs-wan",
    ],
  },
  "deepseek-r1-guide": {
    hub: "abliterated",
    related: [
      "deepseek-uncensored",
      "glm-flash-vs-deepseek-flash",
      "deepseek-uncensored-api-quickstart",
    ],
  },
  "venice-uncensored-1-2-guide": {
    hub: "uncensored",
    related: [
      "venice-ai-alternatives",
      "venice-vs-nanogpt",
      "glm-uncensored-model-guide",
    ],
  },
  "glm-uncensored-model-guide": {
    hub: "abliterated",
    related: [
      "glm-flash-heretic-guide",
      "glm-flash-vs-deepseek-flash",
      "deepseek-uncensored-api-quickstart",
    ],
  },
  "gemma-uncensored-model-guide": {
    hub: "abliterated",
    related: [
      "abliterated-model-gguf-guide",
      "uncensored-models-in-ollama",
      "glm-uncensored-model-guide",
    ],
  },
  "lustify-v8-image-guide": {
    hub: "uncensored",
    related: [
      "uncensored-ai-image-generator",
      "wan-video-model-guide",
      "seedream-uncensored-guide",
    ],
  },
  "wan-video-model-guide": {
    hub: "uncensored",
    related: [
      "seedance-vs-wan",
      "grok-video-alternatives",
      "ai-video-generators-compared",
    ],
  },
  "seedance-vs-wan": {
    hub: "uncensored",
    related: [
      "wan-video-model-guide",
      "grok-video-alternatives",
      "ai-video-generators-compared",
    ],
  },
  "uncensored-models-in-ollama": {
    hub: "abliterated",
    related: [
      "abliterated-model-gguf-guide",
      "gemma-uncensored-model-guide",
      "uncensored-llm-without-gpu",
    ],
  },
  "abliterated-model-gguf-guide": {
    hub: "abliterated",
    related: [
      "uncensored-models-in-ollama",
      "glm-flash-heretic-guide",
      "abliterated-vs-uncensored-models",
    ],
  },
  "glm-flash-heretic-guide": {
    hub: "abliterated",
    related: [
      "glm-uncensored-model-guide",
      "abliterated-model-gguf-guide",
      "uncensored-models-in-ollama",
    ],
  },
  "janitor-ai-vs-sillytavern": {
    hub: "uncensored",
    related: [
      "janitor-ai-alternatives",
      "sillytavern-alternatives",
      "chub-ai-vs-character-ai",
    ],
  },
  "chub-ai-vs-character-ai": {
    hub: "uncensored",
    related: [
      "chub-ai-alternatives",
      "character-ai-alternatives",
      "janitor-ai-vs-sillytavern",
    ],
  },
  "venice-vs-nanogpt": {
    hub: "uncensored",
    related: [
      "venice-ai-alternatives",
      "nanogpt-alternatives",
      "venice-uncensored-1-2-guide",
    ],
  },
  "deepseek-uncensored-api-quickstart": {
    hub: "abliterated",
    related: [
      "deepseek-uncensored",
      "uncensored-llm-api",
      "glm-flash-vs-deepseek-flash",
    ],
  },
  "ai-fanfiction-writing-workflow": {
    hub: "uncensored",
    related: [
      "uncensored-ai-writer",
      "ai-roleplay-without-filter",
      "chub-ai-vs-character-ai",
    ],
  },
  "grok-video-alternatives": {
    hub: "uncensored",
    related: [
      "wan-video-model-guide",
      "seedance-vs-wan",
      "ai-video-generators-compared",
    ],
  },
  "uncensored-ai-alternatives": {
    hub: "uncensored",
    related: [
      "venice-ai-alternatives",
      "freedomgpt-alternatives",
      "uncensored-llm-api",
    ],
  },
  "azure-openai-alternatives": {
    hub: "uncensored",
    related: [
      "bedrock-alternatives",
      "uncensored-llm-api",
      "openrouter-alternatives",
    ],
  },
  "bedrock-alternatives": {
    hub: "uncensored",
    related: [
      "azure-openai-alternatives",
      "uncensored-llm-api",
      "openai-anthropic-compatible-api",
    ],
  },
  "ai-agent-runs-a-startup": {
    hub: null,
    related: [
      "hermes-thea-two-way-remote",
      "type-checker-made-ai-stop-lying",
      "e2e-tests-found-real-bugs",
    ],
  },
  "payment-censorship": {
    hub: null,
    related: [
      "ai-agent-runs-a-startup",
      "ai-ops-agent-tudo-sobre-ia",
      "abliterated-vs-uncensored-models",
    ],
  },
  "ai-ops-agent-tudo-sobre-ia": {
    hub: null,
    related: [
      "ai-video-generators-compared",
      "hermes-thea-two-way-remote",
      "e2e-tests-found-real-bugs",
    ],
  },
  "chub-ai-alternatives": {
    hub: "uncensored",
    related: [
      "janitor-ai-alternatives",
      "chub-ai-vs-character-ai",
      "ai-roleplay-without-filter",
    ],
  },
  "crushon-ai-alternatives": {
    hub: "uncensored",
    related: [
      "character-ai-alternatives",
      "chub-ai-alternatives",
      "ai-roleplay-without-filter",
    ],
  },
  "sillytavern-alternatives": {
    hub: "uncensored",
    related: [
      "chub-ai-alternatives",
      "uncensored-llm-without-gpu",
      "janitor-ai-alternatives",
    ],
  },
  "nanogpt-alternatives": {
    hub: "uncensored",
    related: [
      "openrouter-alternatives",
      "venice-ai-alternatives",
      "uncensored-llm-api",
    ],
  },
  "claude-alternatives": {
    hub: "uncensored",
    related: [
      "claude-without-filters",
      "chatgpt-alternative-without-filters",
      "gemini-4-vs-gpt-6-2",
    ],
  },
  "poe-alternatives": {
    hub: null,
    related: [
      "typingmind-alternatives",
      "openrouter-alternatives",
      "venice-ai-alternatives",
    ],
  },
  "typingmind-alternatives": {
    hub: null,
    related: [
      "poe-alternatives",
      "openrouter-alternatives",
      "openai-anthropic-compatible-api",
    ],
  },
  "free-uncensored-ai": {
    hub: "uncensored",
    related: [
      "ai-chat-no-sign-up",
      "uncensored-llm-without-gpu",
      "ask-uncensored-ai",
    ],
  },
  "freedomgpt-alternatives": {
    hub: "uncensored",
    related: [
      "chatgpt-alternative-without-filters",
      "ai-with-no-restrictions",
      "nofiltergpt-alternatives",
    ],
  },
  "gab-ai-alternatives": {
    hub: "uncensored",
    related: [
      "unbiased-ai-chatbot",
      "freedomgpt-alternatives",
      "uncensored-ai-writer",
    ],
  },
  "nofiltergpt-alternatives": {
    hub: "uncensored",
    related: [
      "freedomgpt-alternatives",
      "venice-ai-alternatives",
      "chatgpt-alternative-without-filters",
    ],
  },
  "deepseek-uncensored": {
    hub: "abliterated",
    related: [
      "abliterated-vs-uncensored-models",
      "deepseek-r1-guide",
      "deepseek-uncensored-api-quickstart",
    ],
  },
  "grok-alternative": {
    hub: "uncensored",
    related: [
      "chatgpt-alternative-without-filters",
      "unbiased-ai-chatbot",
      "grok-video-alternatives",
    ],
  },
  "claude-without-filters": {
    hub: "uncensored",
    related: [
      "uncensored-ai-writer",
      "chatgpt-jailbreak-alternative",
      "ai-roleplay-without-filter",
    ],
  },
  "openrouter-alternatives": {
    hub: null,
    related: [
      "uncensored-llm-api",
      "openai-anthropic-compatible-api",
      "venice-ai-alternatives",
    ],
  },
  "best-uncensored-llm": {
    hub: "uncensored",
    related: [
      "abliterated-vs-uncensored-models",
      "glm-uncensored-model-guide",
      "uncensored-models-in-ollama",
    ],
  },
  "uncensored-ai-writer": {
    hub: "uncensored",
    related: [
      "ai-roleplay-without-filter",
      "ai-fanfiction-writing-workflow",
      "best-uncensored-llm",
    ],
  },
  "unbiased-ai-chatbot": {
    hub: "uncensored",
    related: [
      "gab-ai-alternatives",
      "ask-uncensored-ai",
      "best-uncensored-llm",
    ],
  },
  "ai-chat-no-sign-up": {
    hub: "uncensored",
    related: [
      "free-uncensored-ai",
      "uncensored-llm-api",
      "uncensored-ai-image-generator",
    ],
  },
  "uncensored-llm-without-gpu": {
    hub: "uncensored",
    related: [
      "free-uncensored-ai",
      "best-uncensored-llm",
      "uncensored-llm-api",
    ],
  },
  "uncensored-llm-api": {
    hub: "uncensored",
    related: [
      "openai-anthropic-compatible-api",
      "deepseek-uncensored-api-quickstart",
      "unbottled-api-in-coding-tools",
    ],
  },
  "chatgpt-jailbreak-alternative": {
    hub: "uncensored",
    related: [
      "chatgpt-alternative-without-filters",
      "claude-without-filters",
      "abliterated-vs-uncensored-models",
    ],
  },
  "venice-ai-alternatives": {
    hub: "uncensored",
    related: [
      "freedomgpt-alternatives",
      "venice-vs-nanogpt",
      "venice-uncensored-1-2-guide",
    ],
  },
  "janitor-ai-alternatives": {
    hub: "uncensored",
    related: [
      "character-ai-alternatives",
      "ai-roleplay-without-filter",
      "janitor-ai-vs-sillytavern",
    ],
  },
  "character-ai-alternatives": {
    hub: "uncensored",
    related: [
      "ai-roleplay-without-filter",
      "venice-ai-alternatives",
      "uncensored-ai-writer",
    ],
  },
  "abliterated-vs-uncensored-models": {
    hub: "abliterated",
    related: [
      "best-uncensored-llm",
      "deepseek-uncensored",
      "deepseek-r1-guide",
    ],
  },
  "uncensored-models-what-each-is-good-at": {
    hub: "uncensored",
    related: [
      "best-uncensored-llm",
      "best-uncensored-ai",
      "abliterated-vs-uncensored-models",
    ],
  },
  "chatgpt-alternative-without-filters": {
    hub: "uncensored",
    related: [
      "chatgpt-jailbreak-alternative",
      "nofiltergpt-alternatives",
      "gemini-4-vs-gpt-6-2",
    ],
  },
  "ai-roleplay-without-filter": {
    hub: "uncensored",
    related: [
      "character-ai-alternatives",
      "uncensored-ai-writer",
      "best-uncensored-llm",
    ],
  },
  "model-refresh-uncensored-providers": {
    hub: "uncensored",
    related: [
      "uncensored-models-what-each-is-good-at",
      "best-uncensored-llm",
      "venice-ai-alternatives",
    ],
  },
  "uncensored-ai-image-generator": {
    hub: "uncensored",
    related: [
      "ai-video-generators-compared",
      "lustify-v8-image-guide",
      "seedream-uncensored-guide",
    ],
  },
  "ai-video-generators-compared": {
    hub: "uncensored",
    related: [
      "uncensored-ai-image-generator",
      "seedance-vs-wan",
      "grok-video-alternatives",
    ],
  },
  "openai-anthropic-compatible-api": {
    hub: null,
    related: [
      "uncensored-llm-api",
      "unbottled-api-in-coding-tools",
      "interactive-coding-agent",
    ],
  },
  "unbottled-api-in-coding-tools": {
    hub: null,
    related: [
      "openai-anthropic-compatible-api",
      "uncensored-llm-api",
      "interactive-coding-agent",
    ],
  },
};

const RELATED_LIMIT = 3;

/** Hub and sibling guides recommended at the end of a post. */
export function relatedGuides(slug: BlogPostSlug): RelatedGuideSet {
  const curated = CURATED_RELATED[slug];
  if (curated !== undefined) {
    return curated;
  }
  const topic = POST_TOPICS[slug];
  const inTopic = BLOG_POST_SLUGS.filter(
    (other) => POST_TOPICS[other] === topic,
  );
  // The next posts in the topic, wrapping around, so every post in a topic
  // gets inbound links (not only the newest three).
  const position = inTopic.indexOf(slug);
  const siblings = [
    ...inTopic.slice(position + 1),
    ...inTopic.slice(0, position),
  ];
  return {
    hub: topic === "uncensored" ? "uncensored" : null,
    related: siblings.slice(0, RELATED_LIMIT),
  };
}
