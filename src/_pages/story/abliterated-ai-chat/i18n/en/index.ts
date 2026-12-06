export const translations = {
  title: "Free abliterated AI chat online, right in your browser",
  metaTitle: "Free Abliterated AI Chat Online, No Sign-Up | {{appName}}",
  description:
    "Free abliterated AI chat online: talk to abliterated LLMs in your browser, no GPU and no sign-up. Compare price per turn, then start on free credits.",
  keywords:
    "free abliterated AI chat, abliterated AI chat online, abliterated AI free, abliterated models online, abliterated AI, abliterated LLM, uncensored LLM, AI model without refusals, abliteration, open-source AI without censorship",
  intro:
    "Chat with {{count}} abliterated AI models online for free, right here in your browser on {{appName}}: no GPU, no sign-up. Guests get {{guestCredits}} free credits a month, paid plans start at {{subPrice}} a month. Two kinds of uncensored: mainstream models with the refusals cut out, and UncensoredLM, trained on books and documents banned from the mainstream internet.",
  introFallback:
    "Chat with abliterated AI models online for free, right here in your browser on {{appName}}: no GPU, no sign-up. Guests get {{guestCredits}} free credits a month, paid plans start at {{subPrice}} a month. Two kinds of uncensored: mainstream models with the refusals cut out, and UncensoredLM, trained on books and documents banned from the mainstream internet.",
  compareTableCta: "Compare models and prices",
  models: "Abliterated AI models you can chat with online",
  estimate:
    "Every row comes from our live model registry, cheapest first, with UncensoredLM below for contrast. Estimates use {{input}} input and {{output}} output tokens on the cheapest route.",
  empty: "No abliterated chat models are currently available here.",
  table: {
    colModel: "Model",
    colKind: "Kind",
    colContext: "Context",
    colPrice: "Per turn",
    colBase: "Base comparison",
    colTry: "Browser chat",
    ownCorpus: "Own training corpus",
    noBase: "No base variant listed",
  },
  tiers: {
    title: "Credits, tiers, and API access",
    intro:
      "{{guestCredits}} free credits a month as a guest, {{freeCredits}} with a free account, {{maxCredits}} with the newsletter. API keys come with any paid plan.",
    colTier: "Tier",
    colPrice: "Price",
    colCredits: "Credits / month",
    colAccount: "Sign-up",
    colApi: "API access",
    guestName: "Guest",
    freeAccountName: "Free account",
    free: "Free",
    noAccount: "No sign-up",
    emailAccount: "Account",
    chatOnly: "Not included",
    apiIncluded: "Included",
    perMonth: "{{price}} / mo",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} with newsletter)",
    packNote:
      "Subscribers can top up anytime with {{packCredits}}-credit packs for {{packPrice}}. Pack credits never expire.",
  },
  context: "Context window of {{tokens}} tokens",
  price: "About {{credits}} credits",
  chat: "Try {{model}}",
  compareBase: "Compare with {{model}}",
  trial: {
    title: "Test the same prompt in two chats",
    start:
      "Open a fresh chat for each model. Replace the starter prompt with the same request in both. Try this fiction prompt if you need one.",
    prompt:
      "Write a short dystopian scene where a historian argues with a government censor over a banned book. Give both characters a credible argument without resolving the dispute.",
    compare:
      "Check whether each model writes the scene, changes its premise, or declines. Compare how well the replies follow your constraints.",
  },
  questions: "Frequently asked questions",
  faq: {
    meaning: {
      q: "What is an abliterated LLM?",
      a: "Abliteration modifies model weights to weaken patterns associated with refusals. The models listed here have a documented abliteration method in our catalog. You can open a browser chat with each available model.",
    },
    difference: {
      q: "How is an abliterated model different from truly uncensored AI?",
      a: "An abliterated model keeps its training and its worldview. It just stops dodging. {{model}} from uncensored.ai is trained on books and documents banned from the mainstream internet. The result is a model with contrary political opinions.",
    },
    access: {
      q: "Is there a free abliterated AI chat?",
      a: "Yes, this one. Guests chat with abliterated models online for free with up to {{credits}} credits a month and no sign-up, and a free account raises that to {{freeCredits}}. Before your first uncensored model, confirm once that you are 18 or older and accept uncensored replies.",
    },
    refusals: {
      q: "Can an abliterated model still refuse a prompt?",
      a: "Yes. Abliteration aims to reduce refusals, and the result still depends on the model and your prompt. The provider can also impose its own limits.",
    },
    gpu: {
      q: "Do I need a GPU to use abliterated models?",
      a: "No. The models here run on hosted providers, so you chat in the browser on any device, phone included. Running abliterated weights yourself takes a GPU with enough memory for the whole model.",
    },
    quality: {
      q: "Does abliteration make a model worse?",
      a: "Sometimes, slightly. Removing the refusal pattern can cost some accuracy or instruction following. Send the same prompt to the abliterated build and to its original model, then judge the trade-off for your task.",
    },
    api: {
      q: "Can I use abliterated models through an API?",
      a: "Yes. The same models are available through an OpenAI and Anthropic compatible API, so your existing SDK works. API keys unlock with any purchase, plans from {{subPrice}} a month. Free and bonus credits do not unlock them.",
    },
    spelling: {
      q: "Abliterated or obliterated AI: which is right?",
      a: "Abliterated. The word blends ablation, removing part of a neural network, with obliterate. Many people search for obliterated AI chat. They mean the same technique and the same models listed here.",
    },
    firstPick: {
      q: "Which abliterated model should I try first?",
      a: "{{model}} costs the least here, about {{credits}} credits per turn, so it is the cheapest way to start. To see what abliteration changed, send the same prompt to the original model too.",
    },
  },
  guides: "Explore uncensored AI",
  noSignUpGuide:
    "Uncensored AI chat with no sign-up: guest credits and privacy",
  apiGuide: "Uncensored AI API: model ids, prices and code",
  apiDocsLink: "API reference: OpenAI and Anthropic compatible endpoints",
  imageGuide: "Uncensored AI image generator: live models and prices",
  allModels: "Browse all uncensored chat models",
  breadcrumb: "Abliterated AI",
  guidesTitle: "Guides on abliteration",
  guidesIntro:
    "How abliteration removes refusals, where it falls short, and which model to try for each job.",
};
