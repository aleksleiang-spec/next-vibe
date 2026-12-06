export const SEARCH_TOPIC_PATHS = {
  "/story": "home",
  "/story/blog/ai-chat-no-sign-up": "guest",
  "/story/blog/uncensored-llm-api": "api",
  "/story/compare/uncensored-ai-platforms": "platforms",
  "/models/gpt-5": "gpt5",
  "/models/lustify-v8": "lustify",
  "/models/venice-uncensored": "venice",
  "/models/compare/deepseek-r1/deepseek-v4-pro": "deepseek",
  "/models/wan-3-0": "wan30",
  "/models/seedance-2-5-flash": "seedance25",
  "/models/seedream-4-5": "seedream45",
  "/models/freedomgpt-liberty": "liberty",
  "/models/gab-ai-arya": "arya",
  "/models/claude-fable-5-2": "fable52",
  "/models/deepseek-r1": "deepseekR1",
  "/models/deepseek-v4-pro": "deepseekV4Pro",
  "/models/venice-deepseek-v4-1-flash-uncensored": "deepseekFlashUncensored",
  "/models/glm-5-3-flash-uncensored": "glmFlashUncensored",
} as const;

export type SearchTopicPath = keyof typeof SEARCH_TOPIC_PATHS;

export function isSearchTopicPath(path: string): path is SearchTopicPath {
  return Object.hasOwn(SEARCH_TOPIC_PATHS, path);
}

/** Related editorial entry points for the public decision pages. */
export const SEARCH_TOPIC_LINKS: Partial<
  Record<string, readonly SearchTopicPath[]>
> = {
  "/story": [
    "/story/blog/ai-chat-no-sign-up",
    "/story/blog/uncensored-llm-api",
    "/story/compare/uncensored-ai-platforms",
  ],
  "/story/uncensored-ai": ["/story", "/story/compare/uncensored-ai-platforms"],
  "/story/blog/ask-uncensored-ai": ["/story", "/story/blog/ai-chat-no-sign-up"],
  "/story/blog/free-uncensored-ai": [
    "/story",
    "/story/blog/ai-chat-no-sign-up",
  ],
  "/story/blog/ai-chat-no-sign-up": [
    "/story",
    "/story/compare/uncensored-ai-platforms",
  ],
  "/story/blog/uncensored-llm-api": [
    "/story/blog/ai-chat-no-sign-up",
    "/models/compare/deepseek-r1/deepseek-v4-pro",
  ],
  "/story/blog/deepseek-uncensored-api-quickstart": [
    "/story/blog/uncensored-llm-api",
    "/models/compare/deepseek-r1/deepseek-v4-pro",
    "/models/venice-deepseek-v4-1-flash-uncensored",
  ],
  "/story/blog/deepseek-r1-guide": [
    "/models/deepseek-r1",
    "/models/deepseek-v4-pro",
    "/models/compare/deepseek-r1/deepseek-v4-pro",
  ],
  "/story/blog/deepseek-uncensored": [
    "/models/venice-deepseek-v4-1-flash-uncensored",
    "/models/deepseek-v4-pro",
    "/models/deepseek-r1",
  ],
  "/story/blog/glm-flash-vs-deepseek-flash": [
    "/models/glm-5-3-flash-uncensored",
    "/models/venice-deepseek-v4-1-flash-uncensored",
    "/models/compare/deepseek-r1/deepseek-v4-pro",
  ],
  "/story/blog/glm-uncensored-model-guide": [
    "/models/glm-5-3-flash-uncensored",
  ],
  "/story/blog/glm-flash-heretic-guide": ["/models/glm-5-3-flash-uncensored"],
  "/story/blog/best-uncensored-llm": [
    "/models/glm-5-3-flash-uncensored",
    "/models/venice-deepseek-v4-1-flash-uncensored",
  ],
  "/story/blog/abliterated-vs-uncensored-models": [
    "/models/venice-deepseek-v4-1-flash-uncensored",
    "/models/glm-5-3-flash-uncensored",
  ],
  "/story/blog/gemini-4-vs-gpt-6-2": ["/models/gpt-5"],
  "/story/blog/chatgpt-alternative-without-filters": [
    "/models/gpt-5",
    "/story/compare/uncensored-ai-platforms",
  ],
  "/story/blog/openai-anthropic-compatible-api": [
    "/models/gpt-5",
    "/story/blog/uncensored-llm-api",
  ],
  "/story/blog/lustify-v8-image-guide": ["/models/lustify-v8"],
  "/story/blog/uncensored-ai-image-generator": [
    "/models/lustify-v8",
    "/models/seedream-4-5",
  ],
  "/story/blog/seedream-uncensored-guide": [
    "/models/seedream-4-5",
    "/models/lustify-v8",
  ],
  "/story/blog/wan-video-model-guide": [
    "/models/wan-3-0",
    "/models/seedance-2-5-flash",
  ],
  "/story/blog/seedance-vs-wan": [
    "/models/seedance-2-5-flash",
    "/models/wan-3-0",
  ],
  "/story/blog/ai-video-generators-compared": [
    "/models/wan-3-0",
    "/models/seedance-2-5-flash",
  ],
  "/story/blog/grok-video-alternatives": [
    "/models/wan-3-0",
    "/models/seedance-2-5-flash",
  ],
  "/story/blog/freedomgpt-alternatives": [
    "/models/freedomgpt-liberty",
    "/models/gab-ai-arya",
  ],
  "/story/blog/gab-ai-alternatives": [
    "/models/gab-ai-arya",
    "/models/freedomgpt-liberty",
  ],
  "/story/blog/uncensored-ai-alternatives": [
    "/models/freedomgpt-liberty",
    "/models/gab-ai-arya",
  ],
  "/story/blog/unbiased-ai-chatbot": ["/models/gab-ai-arya"],
  "/story/blog/claude-without-filters": ["/models/claude-fable-5-2"],
  "/story/blog/claude-alternatives": ["/models/claude-fable-5-2"],
  "/story/blog/venice-uncensored-1-2-guide": ["/models/venice-uncensored"],
  "/story/blog/venice-vs-nanogpt": ["/models/venice-uncensored"],
  "/story/blog/venice-ai-alternatives": ["/models/venice-uncensored"],
  "/story/compare/uncensored-ai-platforms": [
    "/story",
    "/story/blog/ai-chat-no-sign-up",
    "/story/blog/uncensored-llm-api",
  ],
  "/models/gpt-6-2-sol": ["/models/gpt-5"],
  "/models/deepseek-r1": [
    "/models/deepseek-v4-pro",
    "/models/venice-deepseek-v4-1-flash-uncensored",
    "/models/compare/deepseek-r1/deepseek-v4-pro",
  ],
  "/models/deepseek-v4-pro": [
    "/models/deepseek-r1",
    "/models/venice-deepseek-v4-1-flash-uncensored",
    "/models/compare/deepseek-r1/deepseek-v4-pro",
  ],
  "/models/deepseek-v4-1-flash": [
    "/models/deepseek-r1",
    "/models/venice-deepseek-v4-1-flash-uncensored",
  ],
  "/models/venice-deepseek-v4-1-flash-uncensored": [
    "/models/glm-5-3-flash-uncensored",
    "/models/deepseek-v4-pro",
  ],
  "/models/glm-5-3-flash-uncensored": [
    "/models/venice-deepseek-v4-1-flash-uncensored",
  ],
  "/models/glm-5-3-flash": ["/models/glm-5-3-flash-uncensored"],
  "/models/glm-5-3-uncensored": ["/models/glm-5-3-flash-uncensored"],
  "/models/venice-uncensored-roleplay": ["/models/venice-uncensored"],
  "/models/wan-3-0": ["/models/seedance-2-5-flash"],
  "/models/seedance-2-5-flash": ["/models/wan-3-0"],
  "/models/seedance-2-5": ["/models/seedance-2-5-flash"],
  "/models/seedream-5-5": ["/models/seedream-4-5"],
  "/models/lustify-v8": ["/models/seedream-4-5"],
  "/models/freedomgpt-liberty": ["/models/gab-ai-arya"],
  "/models/gab-ai-arya": ["/models/freedomgpt-liberty"],
  "/models/claude-fable-5-1": ["/models/claude-fable-5-2"],
  "/models/claude-fable-5": ["/models/claude-fable-5-2"],
  "/models/claude-opus-5-5": ["/models/claude-fable-5-2"],
};
