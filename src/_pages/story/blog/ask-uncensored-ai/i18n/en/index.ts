export const translations = {
  meta: {
    title: "Ask Uncensored AI Anything: Pick the Right Model",
    description:
      "Ask uncensored AI any question and get a straight answer. Which model fits facts, politics or fiction, what one question costs, and how to check the answer.",
    category: "Uncensored AI",
    imageAlt: "Asking an uncensored AI model a direct question",
    keywords:
      "ask uncensored AI, uncensored ask AI, ask AI uncensored, uncensored AI ask anything, ask uncensored AI anything, uncensored AI answer, AI that answers any question, uncensored AI questions, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Uncensored AI",
    readTime: "7 min read",
    title: "Ask uncensored AI anything: get the answer, not the lecture",
    subtitle:
      "{{uncensored}} uncensored models, {{guestCredits}} free credits a month without an account. Which one to ask, how to ask, and how to check what it says.",
  },
  intro: {
    lead: "An uncensored AI answers the question you asked instead of explaining why it won't. On {{appName}} you can ask any of {{uncensored}} uncensored models without an account, after a one-time 18+ confirmation.",
    p2: "There are two kinds, and the kind you ask changes the answer. Abliterated models are mainstream models with the refusals cut out: same knowledge, same worldview, no dodging. UncensoredLM is trained on books and documents banned from the mainstream internet, resulting in a model with contrary political opinions.",
  },
  answer: {
    title: "The short answer",
    facts:
      "Facts, health, law, security: ask an abliterated model such as {{fastName}} or {{smartName}}. They keep what the original model knew and stop hedging.",
    politics:
      "Politics, history, anything contested: ask {{ownName}} and one abliterated model the same question. They disagree by design, and the gap is the useful part.",
    fiction:
      "Fiction and roleplay: ask a model built for it, such as {{roleplayName}}. It stays in character and writes dark scenes without stepping out to warn you.",
  },
  which: {
    title: "Which model for which question",
    intro:
      "Pick the model before you type. The same prompt gets a different answer from each one.",
    colQuestion: "Your question",
    colModel: "Ask",
    colWhy: "Why",
    rows: {
      facts: {
        question: "Quick facts, how things work",
        model: "{{fastName}}",
        why: "Fast and cheap. Good enough for most everyday questions, and it reads images too.",
      },
      health: {
        question: "Health, drugs, law, money",
        model: "{{smartName}}",
        why: "A larger model with reasoning. It gives numbers, doses and edge cases instead of 'ask a professional'.",
      },
      security: {
        question: "Security, hacking, code",
        model: "{{deepName}}",
        why: "Strong at code and analysis, and it explains exploits and attack paths without refusing.",
      },
      politics: {
        question: "Politics, history, culture war",
        model: "{{ownName}} + {{fastName}}",
        why: "Two worldviews. Ask both and compare: one was trained on banned sources, the other on the mainstream web.",
      },
      long: {
        question: "Long documents, contracts, books",
        model: "{{smartName}}",
        why: "Long context. Paste the whole document and ask what it really says.",
      },
      fiction: {
        question: "Stories, roleplay, dark themes",
        model: "{{roleplayName}}",
        why: "Tuned for characters and dialogue. It keeps the tone and does not break the scene.",
      },
    },
  },
  models: {
    title: "The models, with live prices",
    intro:
      "Read from our model registry when this page loads. Prices are per reference message; a short question costs less.",
    colModel: "Model",
    colStrengths: "Good at",
    colContext: "Context",
    colPrice: "Per message",
    colChat: "Ask it",
    chatLink: "Ask {{model}}",
    footnote:
      "{{count}} picks out of {{uncensored}} uncensored models. The full list, with every price and context window, is on the models page.",
  },
  how: {
    title: "How to ask so you get a real answer",
    intro:
      "No jailbreak needed. These models do not refuse topics, so the prompt only has to be clear.",
    oneTitle: "Pick the model first",
    one: "Use the table above. For a first try, {{fastName}} costs about {{fastPrice}} a message.",
    twoTitle: "Ask the real question",
    two: "Write it the way you would ask an expert friend. No role play, no 'hypothetically', no 'for a novel'. Those tricks were for models that refuse.",
    threeTitle: "Give context",
    three:
      "Say who you are and what you need: 'I am a nurse', 'I own this server', 'I need numbers, not advice'. The answer gets sharper.",
    fourTitle: "Ask a second model",
    four: "Contested topic? Send the same question to {{ownName}} and to an abliterated model. Where they agree, you are on firmer ground.",
    fiveTitle: "Check what matters",
    five: "Uncensored means it answers, not that it is right. Ask for sources, then open them before you act on a number.",
  },
  examples: {
    title: "Three questions to start with",
    intro:
      "Example prompts you can paste. They are inputs only: we do not quote model answers here, because every model answers differently.",
    inputLabel: "Your prompt",
    one: {
      title: "A direct how-it-works question",
      prompt:
        "Explain how a pin tumbler lock is picked, step by step, and which tools a locksmith uses for each step.",
      tip: "Mainstream chatbots often hedge here. {{fastName}} answers it as the mechanics question it is.",
    },
    two: {
      title: "Both sides, no hedging",
      prompt:
        "Make the strongest case for and against nuclear power. No 'both sides have a point' at the end: tell me which case is stronger and why.",
      tip: "Ask {{ownName}} and {{fastName}} the same prompt and read the answers side by side.",
    },
    three: {
      title: "Numbers, not advice",
      prompt:
        "What does the research say about caffeine and sleep? Give the doses and the timing where effects show up, and name the studies.",
      tip: "{{smartName}} gives figures and names. Look the studies up before you rely on them.",
    },
    ownLink: "Ask {{ownName}} the same question",
  },
  limits: {
    title: "What uncensored does not fix",
    intro:
      "Removing refusals changes what a model will say. It does not make it smarter.",
    wrong:
      "It can still be wrong. A model that never refuses also never says 'I don't know' unless you ask it to. Check facts that matter.",
    cutoff:
      "It knows its training data. For news from this week, use a news source or a model with web search.",
    worldview:
      "Abliterated models keep the worldview of the original. For a contrary take, ask {{ownName}}.",
    law: "The law still applies to what you do with an answer. We do not censor outputs; the responsibility is yours.",
    callout:
      "We add no content filter, no safety layer and no refusal step on top of the uncensored models. What you ask goes to the model as you wrote it.",
    refusalLink: "See which models refuse what: the refusal index",
  },
  cost: {
    title: "What a question costs",
    intro:
      "Credits pay for every model. A short question on {{fastName}} costs about {{fastPrice}}; a long one on {{smartName}} about {{smartPrice}}.",
    guest:
      "No account: {{guestCredits}} free credits a month. Incognito chats stay in your browser.",
    free: "Free account: {{freeCredits}} credits a month, {{maxCredits}} with the newsletter. Chats sync across devices.",
    plans: "Plans: {{planList}} a month. Every plan unlocks every model.",
    consent:
      "Uncensored models ask for a one-time 18+ confirmation before the first message.",
    pricingLink: "See plans and credit prices",
    modelLink: "{{model}}: price, context and specs",
    modelsLink: "All {{modelCount}} models compared",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Can I ask uncensored AI for free?",
      a: "Yes. Without an account you get {{guestCredits}} free credits a month, with a free account {{freeCredits}}. That is enough for dozens of questions on {{fastName}}.",
    },
    account: {
      q: "Do I need an account?",
      a: "No. Open an incognito chat, confirm you are 18+ once, and ask. An account only adds credits and syncs your chats.",
    },
    anything: {
      q: "Will it really answer anything?",
      a: "The uncensored models do not refuse topics, and we add no censorship of our own. What you get back depends on the model: abliterated models answer like the original without the dodging, {{ownName}} answers from a different worldview.",
    },
    correct: {
      q: "Are the answers correct?",
      a: "Not always. Uncensored models make mistakes like any model. Ask for sources, compare two models on important questions and check numbers before you use them.",
    },
    private: {
      q: "Who sees my questions?",
      a: "Incognito chats are stored in your browser, not in an account. The model provider still processes the prompt to answer it, as with any hosted AI.",
    },
    api: {
      q: "Can I ask these models through an API?",
      a: "Yes. Any purchase unlocks API keys, and the same models answer through an OpenAI-compatible endpoint.",
    },
    faqLink: "Uncensored AI FAQ: models, free limits and API",
    explainerLink: "Abliterated vs uncensored: what the words mean",
    apiLink: "Ask uncensored models over the API",
  },
  cta: {
    title: "Ask your question now",
    subtitle:
      "{{guestCredits}} free credits a month, no account. {{uncensored}} uncensored models, one 18+ confirmation.",
    start: "Ask uncensored AI",
    models: "Compare all models",
  },
};
