export const translations = {
  meta: {
    title: "Uncensored AI FAQ: Models, Free Limits & API | {{appName}}",
    description:
      "Uncensored AI answered plainly: top models, abliterated vs fine-tuned weights, free credits, live prices, privacy, API keys and self-hosting.",
    category: "FAQ",
    imageAlt: "Uncensored AI questions, answered",
    keywords:
      "uncensored AI FAQ, best uncensored AI chat, best uncensored AI chatbot, ChatGPT without restrictions, ChatGPT no restrictions, abliterated vs uncensored, what is abliterated, free uncensored AI, uncensored AI API, self-hosted uncensored AI, UncensoredLM, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "Best uncensored AI chat, ChatGPT without restrictions, abliterated vs uncensored, prices and API. Each answered in one sentence.",
  linkLabel: "Uncensored AI FAQ: straight answers",
  footerLabel: "Uncensored AI FAQ",
  back: "Uncensored AI",
  hero: {
    category: "FAQ",
    readTime: "5 min read",
    updated: "Updated {{date}}",
    title: "Uncensored AI: straight answers",
    subtitle:
      "The questions people ask about uncensored AI chat, answered in the first sentence. Every number on this page is read live from our model catalog and price list.",
  },
  lead: "{{appName}} is an uncensored AI chat platform with {{modelCount}} chat models from {{labCount}} labs, {{uncensored}} of them in the uncensored tier. Guests get {{guestCredits}} free credits a month without an account. Paid plans start at {{subPrice}} a month.",
  disclosure:
    "Disclosure: this is our own site. Where another platform fits a job better, we say so. The platform facts come from our sourced comparison.",
  toc: "On this page",
  readMore: "Read more",
  best: {
    q: "What is the best uncensored AI chat?",
    a: "It depends on the job. For many uncensored and mainstream models in one browser chat, with free credits and no sign-up: {{appName}}. For a privacy-first app with its own uncensored models: Venice.ai. For pay-per-use across a huge catalog: NanoGPT. For character roleplay: Janitor AI or SillyTavern. For full privacy on your own hardware: Ollama or LM Studio.",
    tableIntro:
      "The platforms people compare most, with prices and filters from their own pages. The full comparison covers {{platformCount}}.",
    link: "Full comparison: {{platformCount}} uncensored AI platforms, with sources",
  },
  different: {
    q: "What makes {{appName}} different?",
    a: "Mainstream, abliterated and truly uncensored models in one account, and you choose the filter level per chat. {{modelCount}} chat models from {{labCount}} labs, the same models over an OpenAI and Anthropic compatible API, and the whole platform is open source and self-hostable.",
    link: "How {{appName}} compares with {{platformCount}} other platforms",
  },
  chatgpt: {
    q: "Is there a ChatGPT without restrictions?",
    a: "No. OpenAI keeps the same safety training in every GPT model, in ChatGPT, over the API and on {{appName}}. Jailbreak prompts stop working after the next update. What works is a different model: an abliterated model, which is a mainstream model with the refusals cut out, or a truly uncensored model such as UncensoredLM.",
    tableIntro: "What changes when you switch away from GPT.",
    colOption: "Option",
    colRefusals: "Refusals",
    colWorldview: "Worldview",
    colExamples: "Try on {{appName}}",
    gpt: {
      name: "ChatGPT / GPT models",
      refusals: "Refuses or hedges on sensitive topics",
      worldview: "Mainstream",
    },
    abliterated: {
      name: "Abliterated models",
      refusals: "Refusals removed from the weights",
      worldview: "Same as the base model",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Trained to answer",
      worldview: "Contrary political opinions",
    },
    gptExamples: "Every GPT model, filters included",
    link: "ChatGPT without restrictions: the alternatives that work",
    jailbreakLink: "Why ChatGPT jailbreaks keep breaking",
  },
  abliterated: {
    q: "Abliterated vs uncensored: what is the difference?",
    a: "Abliterated is one way to make a model uncensored. Abliteration edits a mainstream model's weights to remove its refusal direction, so knowledge, style and worldview stay the same. Uncensored is the umbrella term: it also covers fine-tunes trained to answer freely and models trained on different material. UncensoredLM is trained on books and documents banned from the mainstream internet, resulting in a model with contrary political opinions.",
    tableIntro:
      "Three ways a model becomes uncensored, from the smallest change to the biggest.",
    colMethod: "Method",
    colChanges: "What changes",
    colStays: "What stays",
    colExamples: "Examples on {{appName}}",
    rows: {
      abliterated: {
        method: "Abliterated",
        changes: "Refusals cut out of the weights",
        stays: "Knowledge, writing style, worldview",
      },
      fineTuned: {
        method: "Fine-tuned",
        changes: "Refusals and often the voice",
        stays: "Most of the base model's knowledge",
      },
      ownWorldview: {
        method: "Own worldview",
        changes: "The training material and the answers themselves",
        stays: "Nothing of a mainstream model's framing",
      },
    },
    none: "None live right now",
    link: "Abliterated vs uncensored models, explained in depth",
    hubLink: "Try abliterated models in chat",
  },
  models: {
    q: "Which uncensored models can I use?",
    a: "{{count}} uncensored chat models are live right now, from {{cheapestCredits}} credits per message. Each one links to its page with context window, price and the method behind it.",
    empty: "No uncensored chat models are live on this instance right now.",
    colModel: "Model",
    colKind: "Kind",
    colContext: "Context",
    colCredits: "Credits per message",
    footnote:
      "Credits per message cover {{input}} input and {{output}} output tokens on the cheapest route. 1 credit = {{creditValue}}.",
    link: "Every uncensored model with live chat",
  },
  free: {
    q: "Is there a free uncensored AI?",
    a: "Yes. Guests get {{guestCredits}} free credits a month with no account and no card. A free account with a confirmed email gets up to {{freeCredits}} credits a month, {{maxCredits}} with the newsletter. The cheapest uncensored model costs {{cheapestCredits}} credits per message.",
    link: "Free uncensored AI: what each platform really gives",
    noSignUpLink: "Uncensored AI chat with no sign-up: guest credits",
  },
  noSignUp: {
    q: "Can I use uncensored AI without signing up?",
    a: "Yes. Open {{appName}} in your browser as a guest and you get {{guestCredits}} free credits a month with no account, no email and no card. Confirm once that you are 18 or older, pick an uncensored model and chat straight away.",
  },
  price: {
    q: "How much does uncensored AI chat cost?",
    a: "Plans start at {{subPrice}} a month: {{planList}}. 1 credit is worth {{creditValue}}, and every model page shows its price per message. Subscribers can top up with credit packs ({{packPrice}} for {{packCredits}} credits) that never expire.",
    colPlan: "Plan",
    colPrice: "Price",
    colCredits: "Credits",
    link: "Pricing and plans",
  },
  payment: {
    q: "How can I pay?",
    a: "Accepted right now: {{payment}}. Plans bill monthly or yearly. Credit packs top up an active plan and never expire.",
    link: "Plans and checkout",
  },
  api: {
    q: "Is there an uncensored AI API?",
    a: "Yes. The same uncensored models answer over OpenAI and Anthropic compatible endpoints at {{apiBaseUrl}}. API keys unlock with any purchase, from {{apiSubPrice}}. Free credits do not unlock the API.",
    link: "Uncensored LLM API: model ids, prices and code",
    docsLink: "API docs",
  },
  selfHost: {
    q: "Can I self-host it?",
    a: "Yes. {{appName}} is open source: the app code is MIT licensed, the next-vibe framework core GPL-3.0. Clone the repository, install with Bun and start it. Setup happens in the browser.",
    link: "Self-host guide",
    repoLink: "Source code on GitHub",
  },
  privacy: {
    q: "Are uncensored AI chats private?",
    a: "Accounts, chats and files are stored on our own servers in Germany. Incognito chats stay in your browser, not on our servers. The AI provider receives each prompt to answer it. No third-party trackers, no ad pixels. With an account you can export your data or delete the account from settings.",
    link: "Privacy policy",
  },
  legal: {
    q: "Is uncensored AI legal? Do I have to be 18?",
    a: "Using a model that refuses less is legal. What you do with the answers falls under the same laws as any other text. Before your first uncensored model you confirm once that you are 18 or older.",
  },
  nsfw: {
    q: "Can an uncensored AI write adult fiction and dark themes?",
    a: "Yes, after the one-time 18+ confirmation. Uncensored-tier models write violence, villains and adult scenes that mainstream models soften or refuse. Pick a model with a large context window for long stories.",
    link: "Uncensored AI writer: models and workflow for fiction",
    roleplayLink: "AI roleplay on uncensored models",
    imageLink: "Uncensored AI image generator: live models and prices",
    videoLink: "Uncensored AI video generator? Compare every video model",
  },
  gpu: {
    q: "Do I need a GPU to run uncensored models?",
    a: "No. Every model runs in your browser on desktop or phone, with no install. A GPU only matters if you want to run a model entirely on your own hardware.",
    link: "Uncensored LLM online, no GPU",
  },
  cta: {
    title: "Ask your own question",
    subtitle:
      "{{guestCredits}} free credits, no sign-up. Confirm once that you are 18 or older and pick a model from the uncensored tier.",
    try: "Start an uncensored chat",
    models: "Compare uncensored models",
  },
};
