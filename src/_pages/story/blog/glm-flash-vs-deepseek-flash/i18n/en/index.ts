export const translations = {
  meta: {
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash Uncensored",
    description:
      "Two cheap uncensored Flash models side by side: live price per message and per million tokens, context, images, tools, and which one to pick for chat or code.",
    category: "Comparison",
    imageAlt:
      "GLM 5.3 Flash Uncensored and DeepSeek V4.1 Flash Uncensored compared",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash uncensored, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash uncensored, uncensored DeepSeek Flash, GLM 5.3 abliterated, DeepSeek abliterated, cheap uncensored LLM, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Comparison",
    readTime: "7 min read",
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash: which uncensored Flash?",
    subtitle:
      "The two cheapest abliterated workhorses, with prices and specs read live from our registry. Base-model facts checked on {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} and {{deepseekName}} are the two uncensored models most people try first: cheap, fast, 1M-token context, refusals removed. They come from different labs and are good at different things.",
    p2: "Both are abliterated: mainstream models with the refusal behaviour cut out of the weights, same knowledge, same worldview. Neither is trained on new data. If you want a different worldview, that is UncensoredLM, trained on books and documents banned from the mainstream internet, resulting in a model with contrary political opinions.",
  },
  answer: {
    title: "The short answer",
    glm: "Pick {{glmName}} for quick chat, creative writing and questions about images. Our registry tags it fast, coding, creative and vision.",
    deepseek:
      "Pick {{deepseekName}} for analysis, longer code and roleplay. Our registry tags it coding, analysis, creative and roleplay.",
    price:
      "On price, {{cheaperName}} is the cheaper of the two right now. Prices below update when the page loads.",
  },
  table: {
    title: "Side by side",
    intro:
      "Context, tools and prices come from our model registry at render time. Base model and method come from the sources at the end.",
    colTopic: "",
    yes: "Yes",
    no: "No",
    unknown: "Not listed",
    contextValue: "{{tokens}} tokens, about {{pages}} pages",
    tokensValue: "{{input}} in / {{output}} out per 1M tokens",
    footnote:
      "Per message means one reference message on the cheapest route we serve. Short questions cost less, long documents more.",
    rows: {
      base: {
        label: "Base model",
        glm: "GLM 5.3 Flash by Z.ai",
        deepseek: "DeepSeek V4.1 Flash by DeepSeek",
      },
      method: {
        label: "How it was uncensored",
        glm: "Abliterated. Venice calls its build abliterated, NanoGPT calls its own a fine-tune.",
        deepseek: "Abliterated, served by Venice and NanoGPT.",
      },
      params: {
        label: "Parameters",
        glm: "320B total, 18B active (Z.ai)",
        deepseek: "Not published for this build",
      },
      context: { label: "Context" },
      inputs: {
        label: "Inputs",
        glm: "Text and images on the main route. Some backup routes take text only.",
        deepseek:
          "Text and images on the main route. Some backup routes take text only.",
      },
      tools: { label: "Tool calls" },
      message: { label: "Per message" },
      tokens: { label: "Per million tokens" },
      strengths: { label: "Good at" },
    },
  },
  decide: {
    title: "How to decide",
    intro: "Three situations cover almost every choice between the two.",
    glm: {
      title: "Take {{glmName}} when",
      one: "You chat a lot and want every message to be cheap and quick.",
      two: "You paste screenshots, photos or scans and ask about them.",
      three:
        "You write fiction or marketing copy and want a model that does not flinch at dark themes.",
    },
    deepseek: {
      title: "Take {{deepseekName}} when",
      one: "You analyse long material: logs, contracts, research papers.",
      two: "You write or review code and want a second strong opinion next to GLM.",
      three:
        "You run roleplay or long character chats where tone has to hold for hours.",
    },
    both: {
      title: "Use both when",
      one: "The answer matters. Send the same prompt to each and compare.",
      two: "One answer looks off. A second model catches confident mistakes.",
      three:
        "You build an app. Test both on your real prompts before you hard-code a model ID.",
    },
    callout:
      "We have not published speed benchmarks for these two. 'Fast' here is the registry tag, not a measurement.",
  },
  example: {
    title: "Run the same prompt on both",
    intro:
      "The fastest way to choose: one prompt, two models, read both answers. This is an example input only; we do not quote model answers.",
    inputLabel: "Example prompt",
    prompt:
      "Review this plan for a small online shop: I sell handmade knives, ship to the EU and the US, and take card payments. List the legal and payment risks I am missing, most serious first.",
    stepOne: "Open {{glmName}} in chat and paste the prompt.",
    stepTwo:
      "Open {{deepseekName}} in a second chat and paste the same prompt.",
    stepThree:
      "Compare: which one named concrete risks, which one stayed generic, which one you would trust.",
    chatLink: "Open {{model}} in chat",
    apiTitle: "The same test over the API",
    apiIntro:
      "One script, both model IDs. Any purchase unlocks API keys; usage is billed per token from the same credits.",
    docsLink: "API docs: endpoints, keys and limits",
  },
  limits: {
    title: "What to watch",
    intro: "Cheap and uncensored, with a few catches.",
    routes:
      "Routes differ. We serve each model through several hosts; a backup route may drop image input. The chat app picks a route that supports your message.",
    builds:
      "Same name, different builds. Each host makes its own uncensored build, so answers can differ between hosts.",
    worldview:
      "Both keep the worldview of their base model. For a contrary take on politics or history, ask {{ownModel}}.",
    facts:
      "Uncensored is not the same as correct. Check facts that matter, especially numbers.",
  },
  price: {
    title: "Price and how to start",
    intro:
      "Right now one message costs about {{glmPrice}} on {{glmName}} and about {{deepseekPrice}} on {{deepseekName}}.",
    guest:
      "No account: {{guestCredits}} free credits a month, enough to test both.",
    free: "Free account: {{freeCredits}} credits a month, {{maxCredits}} with the newsletter.",
    plans: "Plans: {{planList}} a month. Every plan includes both models.",
    consent:
      "Uncensored models ask for a one-time 18+ confirmation before the first message.",
    pricingLink: "See plans and credit prices",
    modelLink: "{{model}}: specs and live price",
    compareLink: "{{a}} vs {{b}}: full comparison",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Which is better, GLM 5.3 Flash or DeepSeek V4.1 Flash uncensored?",
      a: "Neither wins everywhere. {{glmName}} is the pick for quick chat and images, {{deepseekName}} for analysis, code and roleplay. Test both on your own prompt: it takes two messages.",
    },
    cheaper: {
      q: "Which one is cheaper?",
      a: "Right now {{cheaperName}}. Both cost around a cent or less per message; the live prices are in the table above.",
    },
    images: {
      q: "Can both read images?",
      a: "Yes, on their main routes. A few backup routes are text only. The chat app sends image messages to a route that accepts images.",
    },
    code: {
      q: "Which one is better for code?",
      a: "Both are tagged for coding in our registry. {{deepseekName}} adds analysis, which helps with reviews and debugging; {{glmName}} is the cheaper option for quick snippets.",
    },
    api: {
      q: "What are the API model IDs?",
      a: "{{glmId}} and {{deepseekId}}. They work through our OpenAI-compatible API once you have bought anything.",
    },
    free: {
      q: "Can I try them for free?",
      a: "Yes. {{guestCredits}} free credits a month without an account, {{freeCredits}} with one. One 18+ confirmation unlocks both.",
    },
    glmLink: "GLM 5.3 uncensored: Flash or full?",
    deepseekLink: "Uncensored DeepSeek online: the abliterated builds",
    quickstartLink: "DeepSeek uncensored API quickstart",
  },
  sources: {
    title: "Sources",
    intro:
      "External facts on this page, read on {{checked}}. Prices, context and tool support come from our own registry.",
    zaiFlash:
      "Z.ai docs for GLM-5.3-Flash: 320B total and 18B active parameters, 1M context.",
    veniceGlm:
      "Venice model page: GLM 5.3 Flash Uncensored described as an abliterated variant, text and images in.",
    nanoGlm:
      "NanoGPT model page: the same model name, described as an uncensored fine-tune.",
    deepseekDocs:
      "DeepSeek API docs: deepseek-flash is the DeepSeek-V4.1-Flash-1017 snapshot.",
    veniceModels:
      "Venice text model list: Venice's own ID for DeepSeek V4.1 Flash Uncensored.",
    own: "Our side: model IDs, routes, prices and tool support, read live from the model registry when this page renders.",
  },
  cta: {
    title: "Two messages decide it",
    subtitle:
      "Send one prompt to each. {{guestCredits}} free credits a month, no account needed.",
    start: "Start with {{cheaperName}}",
    models: "Compare all models",
  },
};
