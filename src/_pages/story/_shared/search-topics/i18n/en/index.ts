export const translations = {
  related: "Related guides and comparisons",
  topics: {
    home: {
      title: "Uncensored AI Chat: Pick Your Model | {{appName}}",
      description:
        "Start an uncensored AI chat in your browser with free guest credits. Choose an abliterated or uncensored model and keep incognito history on this device.",
      heading: "How do I start an uncensored chat?",
      answer:
        "Open an incognito chat, then choose an uncensored model in the model picker. Confirm you are 18 or older once. You can spend your free guest credits before creating an account.",
      link: "Open uncensored AI chat",
    },
    guest: {
      title: "Uncensored AI Chat Without an Account",
      description:
        "Try uncensored AI without an email or card. See how free guest credits work, where incognito chats are saved and when you need an account.",
      heading: "What happens when guest credits run out?",
      answer:
        "Guest credits renew monthly. If you run out, you can wait for the next allowance or create a free account for additional credits. Incognito history is saved in this browser.",
      link: "Chat without signing up",
    },
    api: {
      title: "Uncensored LLM API for OpenAI and Anthropic SDKs",
      description:
        "Call uncensored LLMs with OpenAI or Anthropic SDKs. Get model IDs, token prices, an example request and how a purchase opens your API key.",
      heading: "How do I make the first API call?",
      answer:
        "Any purchase opens API access. Create a key, then point your SDK to the endpoint in the example. Use an ID from the model table. Confirm you are 18 or older once before calling uncensored models.",
      link: "Use the uncensored LLM API",
    },
    platforms: {
      title: "Compare Uncensored AI Platforms: Chat, API and Price",
      description:
        "Compare uncensored AI platforms for guest chat, roleplay and API use. Check account requirements, model choice, price and what each service stores.",
      heading: "Which service should I start with?",
      answer:
        "For a browser trial, start with the rows that offer guest chat. If you are building an app, compare model IDs, billing and API access. For local use, check which models offer downloadable weights.",
      link: "Compare uncensored AI platforms",
    },
    gpt5: {
      title: "OpenAI GPT-5: Specs and Current Replacement",
      description:
        "Look up the original OpenAI GPT-5 and the model that replaced it on {{appName}}. Compare context, inputs and pricing with what you can run today.",
      heading: "Can I still choose the original GPT-5?",
      answer:
        "No. GPT-5 is retired on {{appName}}: chats and API calls that name it now run on the successor shown above. This page keeps the original specs for reference. For an uncensored chat, pick an uncensored model in the picker.",
      link: "OpenAI GPT-5 specs and successor",
    },
    lustify: {
      title: "Lustify v8: Uncensored Image Generator and Price",
      description:
        "Generate uncensored images from text with Lustify v8. See the price per image, supported inputs and where to start a portrait in your browser.",
      heading: "What does Lustify v8 take as input?",
      answer:
        "Start with a text prompt describing the subject, lighting and framing. Lustify v8 generates one image per request. Use an image-editing model if your starting point is an existing photo.",
      link: "Lustify v8 image model and price",
    },
    venice: {
      title: "Venice Uncensored 1.2: Chat, API ID and Price",
      description:
        "Try Venice Uncensored 1.2 in chat. Check its current price, context and API model ID, and see when the separate Role Play version is a better fit.",
      heading: "Which Venice Uncensored model should I pick?",
      answer:
        "Use Venice Uncensored 1.2 for general chat and drafting. Choose the separate Role Play version for long in-character exchanges. For API calls, copy the ID from the specifications on this page.",
      link: "Venice Uncensored 1.2 model details",
    },
    deepseek: {
      title: "DeepSeek R1 vs V4 Pro: Which Should You Use?",
      description:
        "Compare DeepSeek R1 and DeepSeek V4 Pro on context, price and reasoning. See what replaced R1 on {{appName}} and where to find uncensored DeepSeek.",
      heading: "Can I still use DeepSeek R1?",
      answer:
        "R1 is retired on {{appName}}: chats and API calls that name R1 now run on DeepSeek V4.1 Flash. For long reasoning tasks, pick V4 Pro: 1M tokens of context against 164K for R1. For uncensored answers, choose DeepSeek V4.1 Flash Uncensored.",
      link: "Compare DeepSeek R1 and V4 Pro",
    },
    wan30: {
      title: "Wan 3.0 Uncensored? What It Allows, Price per Clip",
      description:
        "Wan 3.0 by Alibaba turns text or an image into video with native audio, up to 30 seconds. See which filters apply on {{appName}} and what a clip costs.",
      heading: "Is Wan 3.0 uncensored?",
      answer:
        "Not on {{appName}}. Wan 3.0 sits in our Open tier: we add no filter of our own, but the provider that serves it keeps its moderation, and a refused job costs nothing. Venice.ai flags its own Wan 3.0 variants as uncensored, but we do not route Wan 3.0 through Venice. For explicit work, use the uncensored image models.",
      link: "Wan 3.0: filters and price per clip",
    },
    seedance25: {
      title: "Seedance 2.5 Flash Uncensored? Filters and Price",
      description:
        "Seedance 2.5 Flash by ByteDance makes video with audio from text or an image, up to 30 seconds at 480p or 720p. See which filters apply and the price.",
      heading: "Is Seedance 2.5 Flash uncensored?",
      answer:
        "No. Seedance 2.5 Flash runs through Venice.ai and sits in our Open tier. We add no filter, the provider's moderation still applies, and a refused job costs nothing. Venice does not flag its Seedance variants as uncensored. Explicit video is not on offer on {{appName}} today.",
      link: "Seedance 2.5 Flash: filters and price",
    },
    seedream45: {
      title: "Seedream 4.5: NSFW Rules, Price per Image, Editing",
      description:
        "Seedream 4.5 by ByteDance generates and edits images from text and reference photos. See its NSFW limits, the price per image and the uncensored options.",
      heading: "Can Seedream 4.5 make NSFW images?",
      answer:
        "Not reliably. Seedream 4.5 sits in our Open tier: light filters, and ByteDance and the host keep their own content rules, so explicit prompts can be refused upstream. We add no filter on top. For explicit images, switch to Lustify v8 or Chroma in the Uncensored tier. Seedream 5.5 is the newer version of this model.",
      link: "Seedream 4.5: NSFW limits and price",
    },
    liberty: {
      title: "FreedomGPT Liberty: Chat Online Without the App",
      description:
        "Chat with FreedomGPT Liberty in your browser, no FreedomGPT app or account. Compare it with other uncensored models in one chat, price per message shown.",
      heading: "Is this the FreedomGPT app?",
      answer:
        "No. {{appName}} runs Liberty, FreedomGPT's own model, through FreedomGPT's API, so you chat with it in the browser without the FreedomGPT app or account. FreedomGPT does not say which model Liberty is built on. It sits in our Uncensored tier: confirm once that you are 18 or older, then check its answers against other uncensored models in the same thread.",
      link: "FreedomGPT Liberty in the browser",
    },
    arya: {
      title: "Gab AI Arya: Online Chat, API ID and Price",
      description:
        "Chat with Gab AI Arya in your browser or call it by API as gab-ai-arya. Check its answers against UncensoredLM and mainstream models in the same thread.",
      heading: "Can I use Arya through an API?",
      answer:
        "Yes. Gab's own API needs an active Plus plan. On {{appName}}, any purchase opens the OpenAI-compatible API, and Arya answers under the model ID gab-ai-arya, served through Gab's own API. In the browser, confirm once that you are 18 or older and ask Arya next to other models in one chat.",
      link: "Gab AI Arya: chat and API",
    },
    fable52: {
      title: "Claude Fable 5.2: Specs, Price and API ID",
      description:
        "Claude Fable 5.2 is Anthropic's frontier reasoner with 1M tokens of context. See the price per message, inputs and API ID, then chat with it online.",
      heading: "What is Claude Fable 5.2?",
      answer:
        "Anthropic's frontier reasoner, built for deep synthesis and long-horizon planning. It replaces Fable 5.1 on {{appName}}: chats and API calls that name Fable 5.1 or Fable 5 run on 5.2. It reads text and images, calls tools and holds 1M tokens of context. Its API ID is claude-fable-5.2. It keeps Anthropic's filters; pick an uncensored model for answers without them.",
      link: "Claude Fable 5.2: specs and price",
    },
    deepseekR1: {
      title: "DeepSeek R1: Specs, What Replaced It, Chat Online",
      description:
        "DeepSeek R1 is the January 2025 open-weight reasoning model. See its specs, the model that runs R1 requests on {{appName}} today and when to pick V4 Pro.",
      heading: "What is DeepSeek R1, and what replaced it?",
      answer:
        "DeepSeek's January 2025 open-weight reasoning model: 671B parameters, 164K tokens of context, text only. It is legacy on {{appName}}: chats and API calls that name R1 now run on DeepSeek V4.1 Flash, the cheap everyday pick. For long reasoning, choose DeepSeek V4 Pro with 1M tokens of context. For answers without refusals, choose DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek R1: specs and replacement",
    },
    deepseekV4Pro: {
      title: "DeepSeek V4 Pro Online: 1M Context, API ID deepseek-v4-pro",
      description:
        "Chat with DeepSeek V4 Pro online or call it as deepseek-v4-pro: 1.6T-parameter MoE, 1M tokens of context, tool calls. DeepSeek's current Pro model.",
      heading: "Is there a DeepSeek V4.1 Pro or an uncensored V4 Pro?",
      answer:
        "No to both. V4 Pro is DeepSeek's current Pro model: a 1.6T-parameter mixture-of-experts, MIT licensed, with 1M tokens of context and tool calls, text only. It sits in our Open tier: we add no filter, but DeepSeek's own training still shapes some answers. There is no uncensored V4 Pro build; for answers without refusals, use DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek V4 Pro: 1M context and API",
    },
    deepseekFlashUncensored: {
      title: "DeepSeek V4.1 Flash Uncensored: Abliterated, Online",
      description:
        "Chat with DeepSeek V4.1 Flash Uncensored online: abliterated DeepSeek with 1M context, image input and the API ID venice-deepseek-v4.1-flash-uncensored.",
      heading: "What is DeepSeek V4.1 Flash Uncensored?",
      answer:
        "Venice.ai's abliterated build of DeepSeek V4.1 Flash: the mainstream model, slightly changed so it stops dodging. Same training, same worldview: DeepSeek's framing still shapes political answers. It reads images, calls tools and holds 1M tokens of context. API ID: venice-deepseek-v4.1-flash-uncensored. Confirm once that you are 18 or older. GLM 5.3 Flash Uncensored is the cheaper uncensored alternative.",
      link: "DeepSeek V4.1 Flash Uncensored online",
    },
    glmFlashUncensored: {
      title: "GLM 5.3 Flash Uncensored: Abliterated GLM, Chat and API",
      description:
        "GLM 5.3 Flash Uncensored is Z.AI's GLM with refusals removed: 320B MoE, 1M context, reads images, calls tools. Chat online or call it by API.",
      heading: "What is GLM 5.3 Flash Uncensored?",
      answer:
        "Z.AI's GLM 5.3 Flash, abliterated: refusals removed, training and worldview unchanged, politics included. A 320B mixture-of-experts that reads images, calls tools and holds 1M tokens of context, served via Venice.ai, NanoGPT and other hosts. API ID: glm-5.3-flash-uncensored. Confirm once that you are 18 or older. For the hardest reasoning, step up to GLM 5.3 Uncensored.",
      link: "GLM 5.3 Flash Uncensored: chat and API",
    },
  },
};
