export const translations = {
  meta: {
    title: "DeepSeek R1 in 2026: Still Worth It? What Replaced It",
    description:
      "DeepSeek R1 is still online, but no longer DeepSeek's best. What R1 is, what V4 Pro and V4.1 Flash changed, and the uncensored DeepSeek builds to use instead.",
    category: "Model guide",
    imageAlt: "DeepSeek R1 next to the current DeepSeek V4 models",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 uncensored, DeepSeek R1 alternative, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek unrestricted model, DeepSeek abliterated, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Model guide",
    readTime: "6 min read",
    title: "DeepSeek R1 in 2026: still worth it, or time to switch?",
    subtitle:
      "What R1 is, where it stands in our catalog today, and which DeepSeek model to open instead. Live specs and prices for all five.",
  },
  intro: {
    lead: "DeepSeek R1 made open reasoning models mainstream in early 2025. It still runs on {{appName}}, but we list it as legacy: newer DeepSeek models do the same job with more context and a lower price.",
    p2: "If you came for uncensored DeepSeek: R1 is not it. It sits in our Open tier, with fewer restrictions than ChatGPT but trained refusals still in place. The uncensored builds below have those refusals removed.",
  },
  answer: {
    title: "The short answer",
    status:
      "{{r1Name}} still works, about {{r1Price}} a message, {{r1Context}} tokens of context, text only. We mark it legacy.",
    instead:
      "For hard reasoning, use {{proName}}. For cheap everyday work, {{flashName}} at about {{flashPrice}} a message.",
    uncensored:
      "For DeepSeek without refusals, use {{uncensoredName}} at about {{uncensoredPrice}} a message, after a one-time 18+ confirmation.",
  },
  what: {
    title: "What R1 is",
    intro: "From DeepSeek's own model cards.",
    release:
      "Released by DeepSeek in January 2025 as an open-weight reasoning model under the MIT license.",
    size: "A mixture-of-experts model: 671B parameters in total, about 37B active per token.",
    update: "Updated in May 2025 as R1-0528, the version we route to today.",
    thinking:
      "It writes out its reasoning before the answer. That helps on maths and logic, and costs extra output tokens on every reply.",
  },
  models: {
    title: "R1 and the current DeepSeek line",
    intro:
      "Tier, parameters, context, image input and price per message, read live from our registry when this page loads.",
    colModel: "Model",
    colTier: "Tier",
    colParams: "Parameters",
    colContext: "Context",
    colImages: "Reads images",
    colPrice: "Per message",
    legacy: "Legacy: kept online, replaced by newer models",
    reasoning: "Tagged for reasoning",
    paramsValue: "{{count}}B",
    unknown: "Not published",
    yes: "Yes",
    no: "No",
    footnote:
      "Model names link to the full spec page. Per message means one reference message on the cheapest route we serve.",
  },
  switch: {
    title: "What to switch to",
    intro: "Pick by what you used R1 for.",
    reasoning: {
      title: "Hard reasoning, maths, long code: {{proName}}",
      body: "1.6T parameters and {{proContext}} tokens of context, built for full-codebase analysis and multi-step work. About {{proPrice}} a message.",
    },
    cheap: {
      title: "Everyday questions and quick code: {{flashName}}",
      body: "Tagged fast, reads images, about {{flashPrice}} a message: cheaper than R1 for most chats.",
    },
    uncensored: {
      title: "No refusals: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash with the refusals removed. Same knowledge, no lectures. {{csfName}} is a second abliterated build tagged for reasoning.",
    },
    keep: {
      title: "When R1 still makes sense",
      body: "You have prompts tuned for R1 and want identical behaviour, or you are comparing old results. Otherwise move on.",
    },
    callout:
      "We have not run our own benchmarks between R1 and V4. The switch advice follows the registry tags, context and price, not a leaderboard.",
  },
  censorship: {
    title: "Is DeepSeek R1 censored?",
    intro:
      "Yes, in two layers, and only one of them depends on where you run it.",
    app: "DeepSeek's own app adds a moderation layer on topics sensitive in China. Other hosts, including us, do not run that layer.",
    model:
      "The model itself was trained to refuse and deflect some requests. That is why we list {{r1Name}} as Open, not Uncensored.",
    abliterated:
      "Abliterated builds such as {{uncensoredName}} remove the trained refusals from the weights. Nothing else changes.",
    worldview:
      "Abliteration keeps the worldview of the base model. For contrary political takes, ask {{ownModel}}, trained on books and documents banned from the mainstream internet.",
    deepLink: "Uncensored DeepSeek online: both layers explained",
  },
  price: {
    title: "What it costs",
    intro:
      "All DeepSeek models are paid from the same credits as every other model. {{r1Name}} costs about {{r1Price}} a message.",
    guest:
      "No account: {{guestCredits}} free credits a month, enough to compare R1 with its successors.",
    free: "Free account: {{freeCredits}} credits a month, {{maxCredits}} with the newsletter.",
    plans:
      "Plans: {{planList}} a month. Every plan includes every DeepSeek model.",
    consent:
      "Uncensored builds ask for a one-time 18+ confirmation before the first message.",
    pricingLink: "See plans and credit prices",
    modelLink: "{{model}}: specs and live price",
  },
  faq: {
    title: "FAQ",
    still: {
      q: "Can I still use DeepSeek R1?",
      a: "Yes. {{r1Name}} runs on {{appName}} at about {{r1Price}} a message. We list it as legacy because newer DeepSeek models replaced it.",
    },
    replaced: {
      q: "What replaced DeepSeek R1?",
      a: "Our catalog names {{successor}} as the successor for everyday work. For the hardest reasoning, {{proName}}. Both have far more context than R1.",
    },
    uncensored: {
      q: "Is there an uncensored DeepSeek R1?",
      a: "We serve uncensored builds of the newer DeepSeek V4.1 Flash instead: {{uncensoredName}} and {{csfName}}. They are abliterated, so the trained refusals are gone.",
    },
    free: {
      q: "Can I use DeepSeek for free?",
      a: "Yes. {{guestCredits}} free credits a month without an account, {{freeCredits}} with a free account. That covers many messages on {{flashName}}.",
    },
    local: {
      q: "Can I run R1 on my own computer?",
      a: "The full model has 671B parameters and needs server hardware. Small distilled versions run locally but are different, weaker models. Our GGUF guide explains how to size a download.",
    },
    api: {
      q: "Can I call these models over an API?",
      a: "Yes. Any purchase unlocks API keys, and every model here works through our OpenAI-compatible endpoint.",
    },
    apiLink: "DeepSeek uncensored API quickstart",
    flashLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash, uncensored",
    ggufLink: "Abliterated GGUF models: choose the quant",
  },
  sources: {
    title: "Sources",
    intro:
      "Release facts read on {{checked}}. Tiers, specs and prices come from our registry when this page renders.",
    r1Card:
      "DeepSeek-R1 model card: January 2025 release, MIT license, 671B total and 37B active parameters.",
    r10528Card: "DeepSeek-R1-0528 model card: the May 2025 update.",
    deepseekDocs:
      "DeepSeek API docs: the models DeepSeek serves today under its own names.",
    registry:
      "Our model registry (open source): the R1 route, its legacy flag and the current DeepSeek models.",
  },
  cta: {
    title: "Try DeepSeek without the refusals",
    subtitle:
      "{{uncensoredName}} next to R1, in the same chat. {{guestCredits}} free credits a month, no account needed.",
    start: "Chat with uncensored DeepSeek",
    models: "Compare all models",
  },
};
