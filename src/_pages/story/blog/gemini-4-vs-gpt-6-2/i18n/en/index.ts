export const translations = {
  meta: {
    title: "Gemini 4 vs GPT-6.2: Hydrogen, Argon, Carbon, Sol",
    description:
      "Gemini 4 Hydrogen, Argon and Carbon against GPT-6.2 Sol and Astra: live prices per million tokens, inputs, context, and which model fits which job.",
    category: "Comparison",
    imageAlt: "Gemini 4 models and GPT-6.2 models compared on price and inputs",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, Gemini 4 Argon price, Gemini 4 Argon cost, GPT-6.2 Astra price, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Comparison",
    readTime: "8 min read",
    title: "Gemini 4 vs GPT-6.2: which model for which job",
    subtitle:
      "Hydrogen, Argon and Carbon against Sol and Astra. Prices read live from our registry; upstream list prices checked on {{checked}}.",
  },
  intro: {
    lead: "Google sells three Gemini 4 models, OpenAI two GPT-6.2 models, and the names say nothing about price or strength. This page puts all five in one table and tells you which one to open for which job.",
    p2: "All five are mainstream models with big-lab safety filters. When one of them refuses, {{appName}} has {{uncensored}} uncensored models in the same chat, one 18+ confirmation away.",
  },
  answer: {
    title: "The short answer",
    cheap:
      "Everyday chat and code: {{hydrogen}} or {{sol}}. The cheapest of the five right now is {{cheapestName}}.",
    media:
      "Video or audio in the prompt: Gemini 4. All three Gemini 4 models read video and audio; GPT-6.2 takes text and images.",
    hard: "The hardest reasoning, code and agent work: {{carbon}} or {{astra}}. {{priciestName}} is the most expensive of the five.",
    refuse:
      "Refused or watered down: ask an uncensored model such as {{kimi}} instead of rewording the prompt five times.",
  },
  models: {
    title: "All five, with live prices",
    intro:
      "Read from our model registry when this page loads. Token prices include our markup; per message means one reference message.",
    colModel: "Model",
    colInputs: "Reads",
    colContext: "Context",
    colTokens: "Per 1M tokens",
    colMessage: "Per message",
    tokensValue: "{{input}} in / {{output}} out",
    modality: {
      text: "text",
      image: "images",
      video: "video",
      audio: "audio",
    },
    footnote:
      "Model names link to the full spec page. Prices change when the labs change theirs; this table follows.",
    longPrompt:
      "Long prompts cost more on GPT-6.2: above {{longPrompt}} prompt tokens a higher token rate applies. Gemini 4 keeps one rate across its context.",
  },
  families: {
    title: "What each name means",
    intro: "The short version of how each lab positions its models.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: the workhorse. Fast coding and analysis, reads every media type, about {{hydrogenPrice}} a message.",
    argon:
      "{{argon}}: Google's flagship with frontier reasoning, about {{argonPrice}} a message.",
    carbon:
      "{{carbon}}: Google's strongest Gemini for the hardest code, agent and reasoning work, about {{carbonPrice}} a message.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: reads text and images, writes code and calls tools. About {{solPrice}} a message.",
    astra:
      "{{astra}}: built for complex engineering and analysis. About {{astraPrice}} a message, the top of OpenAI's line.",
  },
  jobs: {
    title: "Which one for which job",
    intro:
      "Start with the cheaper model. Move up only when the answer is not good enough.",
    colJob: "Job",
    colPick: "Pick",
    colWhy: "Why",
    rows: {
      everyday: {
        job: "Everyday chat, emails, summaries",
        pick: "{{hydrogen}} or {{sol}}",
        why: "Cheapest strong models of each lab. More power rarely changes the answer here.",
      },
      media: {
        job: "Video, voice memos, recordings",
        pick: "{{hydrogen}}",
        why: "Gemini 4 reads video and audio directly. GPT-6.2 takes text and images only.",
      },
      hardest: {
        job: "Hard code, agents, multi-step reasoning",
        pick: "{{carbon}} or {{astra}}",
        why: "The top model of each lab. Worth the price when cheaper models get stuck.",
      },
      longDocs: {
        job: "Very long documents",
        pick: "{{hydrogen}} or {{argon}}",
        why: "Gemini 4 keeps one token rate across its full context; GPT-6.2 charges more for long prompts.",
      },
      budget: {
        job: "Tight budget, high volume",
        pick: "{{cheapestName}}",
        why: "The cheapest of the five per message right now.",
      },
      refused: {
        job: "The model refused or hedged",
        pick: "{{kimi}}",
        why: "An abliterated reasoning model: same kind of capability, refusals removed.",
      },
    },
  },
  refusals: {
    title: "When Gemini or GPT says no",
    intro:
      "Both labs filter: medical doses, security research, adult fiction, political edge cases.",
    p1: "You do not need a jailbreak. Switch the model in the same chat. {{kimi}} is a reasoning model with the refusals removed, about {{kimiPrice}} a message. {{glm}} is the larger GLM build with the same treatment.",
    p2: "Want a different worldview, not just fewer refusals? UncensoredLM is trained on books and documents banned from the mainstream internet, resulting in a model with contrary political opinions.",
    chatLink: "Ask {{model}} ({{price}} a message)",
    indexLink: "Which models refuse what: the refusal index",
    callout:
      "We add no censorship on top of the uncensored models. Uncensored models ask for a one-time 18+ confirmation.",
  },
  price: {
    title: "What it costs on {{appName}}",
    intro:
      "One credit balance pays for all five and every other model. No separate Google or OpenAI subscription.",
    guest:
      "No account: {{guestCredits}} free credits a month, enough to test the cheaper models a few times.",
    free: "Free account: {{freeCredits}} credits a month, {{maxCredits}} with the newsletter.",
    plans: "Plans: {{planList}} a month. Every plan includes every model.",
    api: "Any purchase unlocks API keys: the same models through an OpenAI-compatible endpoint.",
    pricingLink: "See plans and credit prices",
    compareLink: "{{a}} vs {{b}}: side by side",
  },
  faq: {
    title: "FAQ",
    better: {
      q: "Is Gemini 4 or GPT-6.2 better?",
      a: "Neither wins every job. Gemini 4 reads video and audio and keeps one price across long prompts. GPT-6.2 is strong at code and tool calls. For hard problems, compare {{carbon}} and {{astra}} on your own prompt.",
    },
    argonCarbon: {
      q: "What is the difference between Gemini 4 Argon and Carbon?",
      a: "Google positions {{argon}} as its flagship with frontier reasoning and {{carbon}} as its strongest model for the hardest code and agent work. Right now they cost about {{argonPrice}} and {{carbonPrice}} a message.",
    },
    solAstra: {
      q: "GPT-6.2 Sol or Astra?",
      a: "{{sol}} for everyday code, analysis and tool calls at about {{solPrice}} a message. {{astra}} for complex engineering at about {{astraPrice}}. Try Sol first.",
    },
    price: {
      q: "How much does Gemini 4 Argon cost?",
      a: "About {{argonPrice}} per reference message here, with per-token prices in the table above. You pay from the same credits as every other model.",
    },
    video: {
      q: "Which model can watch a video?",
      a: "The Gemini 4 models: {{hydrogen}}, {{argon}} and {{carbon}} read video and audio. GPT-6.2 reads text and images.",
    },
    refuse: {
      q: "What do I do when Gemini or GPT refuses?",
      a: "Switch to an uncensored model in the same chat, for example {{kimi}}. After a one-time 18+ confirmation it answers without the refusal.",
    },
    chatgptLink: "Uncensored ChatGPT alternatives that work",
    claudeLink: "Claude alternatives: mainstream and uncensored",
    bestLink: "Best uncensored LLMs, ranked by task and price",
  },
  sources: {
    title: "Sources",
    intro:
      "Upstream list prices read on {{checked}}. Our prices, inputs and context come from the model registry when this page renders.",
    openrouter:
      "OpenRouter model API: list prices, inputs and context for the Gemini 4 and GPT-6.2 models.",
    registry:
      "Our model registry (open source): routes, inputs, long-prompt tiers and positioning of each model.",
  },
  cta: {
    title: "Try all five in one chat",
    subtitle:
      "{{guestCredits}} free credits a month, no account. Switch models mid-conversation and compare.",
    start: "Start with {{hydrogen}}",
    models: "Compare all models",
  },
};
