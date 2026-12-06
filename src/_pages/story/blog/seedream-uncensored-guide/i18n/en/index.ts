export const translations = {
  meta: {
    title: "Seedream 4.5 NSFW? What It Allows, What to Use",
    description:
      "Is Seedream uncensored? How Seedream 4.5 and 5.5 handle NSFW prompts, why we list them as Open, and which uncensored image models to use for explicit work.",
    category: "Image models",
    imageAlt: "Seedream image models next to uncensored image models",
    keywords:
      "Seedream 4.5 NSFW, Seedream uncensored, uncensored Seedream, Seedream 5.5, Seedream v4.5, Seedream NSFW, Seedream alternative NSFW, uncensored image generator, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Image models",
    readTime: "6 min read",
    title:
      "Seedream uncensored? What 4.5 and 5.5 allow, and what to use instead",
    subtitle:
      "Seedream is a strong editor, not an uncensored model. Live tiers and prices per image, plus the models that do take explicit prompts.",
  },
  intro: {
    lead: "Seedream is not uncensored. {{newName}} and {{oldName}} are ByteDance image models with light filters; for explicit images, {{appName}} has uncensored image models in the same app.",
    p2: "That does not make Seedream useless for adult creators. It is very good at edits, faces and composing several reference images. Use it for what it does well, and switch models for the rest.",
  },
  answer: {
    title: "The short answer",
    tier: "Both Seedream models sit in our Open tier: fewer restrictions than mainstream models, but not uncensored. Explicit prompts can be refused upstream.",
    instead:
      "For NSFW images use {{lustifyName}} (about {{lustifyPrice}} an image) or {{chromaName}} (about {{chromaPrice}}). Both are in the Uncensored tier.",
    edit: "For uncensored editing of an existing image, use {{editName}}. It takes your image as input.",
  },
  models: {
    title: "The models, with live prices",
    intro:
      "Tier, edit support and price per image read from our media registry when this page loads.",
    colModel: "Model",
    colTier: "Tier",
    colEdits: "Takes images",
    colPrice: "Per image",
    colTry: "Try",
    yes: "Yes",
    no: "No",
    legacy: "Legacy: replaced by a newer model",
    tryLink: "Open in Create",
    footnote:
      "Model names link to the full spec page. Prices are per generated image at the default size.",
  },
  seedream: {
    title: "What Seedream is good at",
    intro:
      "Use Seedream where it is strong: {{newName}} costs about {{newPrice}} an image.",
    edit: "Edits that keep the subject consistent: change the background, the light or the outfit without changing the face.",
    refs: "{{newName}} takes several reference images at once and composes them into one picture: a product, a model and a location.",
    old: "{{oldName}} is the older version. We keep it for existing workflows; {{newName}} replaced it and costs less.",
    weak: "Where it stops: explicit nudity and sexual content. Prompts like that can come back refused.",
  },
  tiers: {
    title: "Open vs Uncensored: what the labels mean",
    intro:
      "Every model in our catalog carries one of three tiers. Seedream and the NSFW models sit in different ones.",
    openTitle: "Open (Seedream)",
    open: "Light filters. Takes on most edgy topics, but ByteDance and the host we route through keep their own content rules. We add nothing on top, and we cannot switch theirs off.",
    uncensoredTitle:
      "Uncensored ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "No content restrictions from the model side. These models are trained or tuned for adult work and take explicit prompts as written, after a one-time 18+ confirmation.",
    callout:
      "We never add a content filter or a refusal layer. If an Open model refuses, that is the upstream model or host, not us. Switch to an Uncensored model instead of rewording.",
  },
  workflow: {
    title: "A workflow that uses both",
    intro:
      "Many creators combine a strong editor with an uncensored generator. Four steps.",
    oneTitle: "Generate the scene",
    one: "Use {{lustifyName}} or {{chromaName}} for the explicit image. Describe pose, light and style in plain words.",
    twoTitle: "Fix details, uncensored",
    two: "Need a change to that image? Send it to {{editName}}: it edits your picture instead of starting from scratch.",
    threeTitle: "Use Seedream for the safe parts",
    three:
      "Product shots, covers, teasers and anything that has to pass on mainstream platforms: {{newName}} is cheap and keeps faces consistent.",
    fourTitle: "Change one thing per run",
    four: "Image models are random. Keep the prompt, change one detail, compare. That beats rewriting everything.",
    createLink: "Open {{lustifyName}} in Create",
    chatLink: "Or ask for images inside a chat",
  },
  price: {
    title: "What it costs",
    intro:
      "Images are paid from the same credits as chat. {{newName}} costs about {{newPrice}}, {{lustifyName}} about {{lustifyPrice}} per image.",
    guest:
      "No account: {{guestCredits}} free credits a month, enough for a few test images.",
    free: "Free account: {{freeCredits}} credits a month, {{maxCredits}} with the newsletter.",
    plans:
      "Plans: {{planList}} a month. Every plan includes every image model.",
    consent:
      "Uncensored models ask for a one-time 18+ confirmation before the first use.",
    pricingLink: "See plans and credit prices",
    modelLink: "{{model}}: specs and live price",
  },
  faq: {
    title: "FAQ",
    nsfw: {
      q: "Can Seedream 4.5 make NSFW images?",
      a: "Not reliably. We list {{oldName}} and {{newName}} in the Open tier: light filters, and the upstream model and host keep their own content rules. For explicit images use {{lustifyName}} or {{chromaName}}.",
    },
    filter: {
      q: "Does {{appName}} add a filter to Seedream?",
      a: "No. We add no content filter to any model. Refusals on Seedream come from the model or the host behind it.",
    },
    which: {
      q: "Which image model is uncensored?",
      a: "{{lustifyName}} and {{chromaName}} for new images, {{editName}} for edits. All three sit in our Uncensored tier.",
    },
    legacy: {
      q: "Seedream 4.5 or 5.5?",
      a: "{{newName}}. It replaced {{oldName}}, takes several reference images and costs less per image.",
    },
    edit: {
      q: "Can I do uncensored edits on my own photo?",
      a: "Yes, with {{editName}}. Upload the image, say what to change. It asks for the one-time 18+ confirmation first.",
    },
    free: {
      q: "Can I try it for free?",
      a: "Yes. {{guestCredits}} free credits a month without an account, {{freeCredits}} with one. That covers several test images on the cheaper models.",
    },
    lustifyLink: "Lustify v8 guide: controls, price, limits",
    imageLink: "Uncensored AI image generators with prices",
    videoLink: "Seedance 2.5 vs Wan 3.0 for video",
  },
  sources: {
    title: "Sources",
    intro:
      "Where the facts on this page come from. Tiers and prices are read live from our registry.",
    registry:
      "Our image model registry (open source): tiers, legacy status, reference-image limits and routes.",
    openrouter:
      "OpenRouter model API: the Seedream models and their per-image list prices.",
    veniceModels:
      "Venice image model list: Lustify v8, Chroma and the uncensored edit model.",
  },
  cta: {
    title: "Make the image Seedream refuses",
    subtitle:
      "{{lustifyName}} and {{chromaName}} take explicit prompts. {{guestCredits}} free credits a month, no account needed.",
    start: "Open {{lustifyName}}",
    chat: "Start a chat",
  },
};
