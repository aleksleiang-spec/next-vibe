export const translations = {
  meta: {
    title: "Lustify v8 Guide: Controls, Price, Limits | {{appName}}",
    description:
      "What Lustify v8 is, which controls work on {{appName}}, a portrait workflow, the price per image and when Chroma or Qwen Edit Uncensored fits better.",
    category: "Model Guide",
    imageAlt: "{{appName}}: Lustify v8 image model guide",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, uncensored image model, uncensored SDXL, Lustify vs Chroma, Lustify prompt, Lustify settings, photoreal AI portrait, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Model Guide",
    readTime: "7 min read",
    title: "Lustify v8: what it is and how to use it well",
    subtitle:
      "An uncensored SDXL image model served by Venice.ai, {{price}} per image here. The controls that work, a portrait workflow, and when to pick another model.",
  },
  intro: {
    lead: "Lustify v8 is version 8 of LUSTIFY!, a community SDXL checkpoint published on Civitai and built for uncensored, photoreal adult imagery. On {{appName}} it runs through Venice.ai in our Uncensored tier: no blur and no refusal layer from us, {{credits}} credits ({{price}}) per image.",
    p2: "This guide is not about explicit output. It covers what the model is, the exact controls you get here, a clean portrait workflow, the limits, and how it stacks up against the other uncensored image models on the same balance.",
    unavailable:
      "Lustify v8 is not live on this instance right now. The facts below describe the model; the comparison only lists live models.",
  },
  identity: {
    title: "Model identity: the facts",
    intro:
      "Checked on 3 December 2026 against Venice's live model list, the Civitai model page and our own model registry.",
    base: "Base: Stable Diffusion XL 1.0. Civitai lists v8 under the name APEX, published April 2026. Venice also lists Lustify SDXL and Lustify v7 as separate models; {{appName}} serves v8 only.",
    provider:
      "Provider: Venice.ai. Venice's model list flags Lustify v8 as uncensored and gives it the trait most_uncensored.",
    input: "Input: text only. One image per request, delivered as WebP.",
    prompt:
      "Prompt: up to 1,500 characters. Venice sets that limit. A longer prompt is rejected before anything is charged.",
    steps:
      "Steps: Venice runs 30 by default, 50 at most. Steps are not adjustable on {{appName}}.",
    price:
      "Price: {{credits}} credits ({{price}}) per image, Venice's price plus our {{markup}}% markup. 1 credit = {{creditValue}}.",
    tier: "Tier: Uncensored. A one-time 18+ confirmation gives you access.",
    modelPage: "Lustify v8 model page: specs and price",
  },
  controls: {
    title: "Controls that actually reach the model",
    intro:
      "The image generator page shows fields that other models use. For Lustify v8, this is what gets through.",
    colControl: "Control",
    colStatus: "Status",
    colEffect: "What happens",
    status: {
      works: "Works",
      noEffect: "No effect",
      notAvailable: "Not available",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Everything the model sees. Up to 1,500 characters.",
      },
      aspect: {
        name: "Aspect ratio",
        effect:
          "Snaps to the closest of five sizes: {{sizes}}. Works from chat too: say “portrait” or “2:3”.",
      },
      quality: {
        name: "Quality",
        effect:
          "Not sent to Venice for this model. Neither the image nor the price changes.",
      },
      reference: {
        name: "Reference image",
        effect:
          "Lustify takes text only. An attached picture is rejected with a clear message, never silently dropped.",
      },
      negative: {
        name: "Negative prompt",
        effect:
          "The image generator has no negative prompt field. Describe what you want, not what you want gone.",
      },
      seed: {
        name: "Seed, steps, CFG, sampler",
        effect:
          "Fixed by the provider. The same prompt twice gives two different images.",
      },
      upscale: {
        name: "Upscale",
        effect:
          "Venice prices 2x and 4x upscales on its own API. {{appName}} does not offer them for this model.",
      },
    },
  },
  workflow: {
    title: "Workflow: a non-explicit creative portrait",
    intro:
      "Example brief: an editorial portrait for a short story cover. Nothing explicit. What you see below is the input you write. What comes back changes with every run, so judge it with your own eyes.",
    steps: {
      open: {
        title: "Open the generator with Lustify v8",
        body: "The link below opens the image generator with Lustify v8 already selected. In any chat, “use Lustify v8” does the same.",
      },
      prompt: {
        title: "Write the prompt in a fixed order",
        body: "Subject, clothing, setting, light, camera. One idea per phrase, commas between. Short descriptive phrases suit SDXL checkpoints better than long sentences.",
      },
      ratio: {
        title: "Pick 2:3 for a cover",
        body: "2:3 maps to 1024×1536 pixels. Phone wallpaper: 9:16, which is 1024×1792. Banner: 16:9, which is 1792×1024.",
      },
      iterate: {
        title: "Change one thing per run",
        body: "No seed means every run is a fresh image. Change one phrase at a time (light, lens, colors) so you know what moved the result. {{runs}} runs cost {{tenRuns}} credits ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Edit the keeper with an edit model",
        body: "Lustify cannot take your image back in. To change clothing or background on the picture you kept, attach it in a chat and name Qwen Edit Uncensored or FireRed Image Edit.",
      },
    },
    exampleLabel: "Illustrative prompt (your input, not a model output)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "About 230 characters, well under the 1,500 limit. Aspect ratio 2:3.",
    generatorLink: "Open the image generator with Lustify v8",
  },
  decide: {
    title: "When Lustify v8 fits, and when it does not",
    intro: "Pick by the job, not by the label.",
    useTitle: "Use Lustify v8 for",
    use: {
      people:
        "Photoreal people: faces, skin, bodies, natural light. Adult work or not, with no refusal layer and no blur from us.",
      volume:
        "Many variations on a budget: {{credits}} credits per image puts {{runs}} attempts at {{tenRuns}} credits.",
    },
    skipTitle: "Pick another model for",
    skip: {
      styles:
        "Illustration, painting, anime: Chroma covers more styles and Venice accepts prompts up to 7,500 characters for it.",
      edit: "Changing a picture you already have: Qwen Edit Uncensored and FireRed Image Edit take an image as input.",
      text: "Lettering, logos, posters: our model notes rate Lustify weak at text in images. Open and mainstream models do this better.",
      scenes:
        "Busy scenes with many people: our model notes also rate it weak at complex scenes. Keep to one or two subjects per prompt.",
    },
  },
  compare: {
    title: "Uncensored image models on the same balance",
    intro:
      "Live from our registry, cheapest first. Prices include our {{markup}}% markup. 1 credit = {{creditValue}}.",
    colModel: "Model",
    colInput: "Input",
    colCredits: "Credits / image",
    colBestFor: "Best for",
    inputText: "Text",
    inputEdit: "Text or image",
    bestFor: {
      lustify: "Photoreal people",
      chroma: "Art styles, long prompts",
      qwenEdit: "Uncensored edits of your own picture",
      fireRed: "Precise edits, rest of the image untouched",
      other: "See the model page",
    },
    allLink: "Every image model with filter level and price",
  },
  limits: {
    title: "The limits, straight",
    intro: "Know them before you spend.",
    textOnly:
      "Text in, image out. No reference image, no inpainting, no face lock.",
    noSeed:
      "No seed control. You cannot reproduce an exact image, so save the ones you like.",
    prompt:
      "1,500 characters per prompt. Cut adjectives before you cut the subject.",
    weak: "Our model notes rate it weak at text in images, complex scenes and art styles.",
    commercial:
      "Commercial use: our catalog marks it restricted under a community license, and the Civitai page carries the creator's own license terms. Read both before you sell anything made with it.",
    law: "Uncensored means the law is on you. Sexual imagery of minors is illegal everywhere. In many countries, so is sexual imagery of a real person made without consent.",
    callout:
      "Uncensored means we do not censor your prompts or outputs. It does not mean the model is good at everything. Use it for what it does best.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "What is Lustify v8?",
      a: "Version 8, named APEX on Civitai, of the LUSTIFY! checkpoint: a community fine-tune of Stable Diffusion XL for photoreal adult imagery. On {{appName}} it runs through Venice.ai for {{credits}} credits per image.",
    },
    free: {
      q: "Can I try Lustify v8 for free?",
      a: "Yes, within the free credits. {{guestCredits}} credits a month without an account cover {{freeImages}} Lustify v8 images. After that, plans start at {{subPrice}} a month.",
    },
    chroma: {
      q: "Lustify v8 or Chroma?",
      a: "Lustify v8 for photoreal people. Chroma for range: illustration, painting, fantasy, and prompts up to 7,500 characters. Chroma costs {{chromaCredits}} credits per image here, so run one prompt on both and compare.",
    },
    reference: {
      q: "Can Lustify v8 use a reference photo or keep the same face?",
      a: "No. It takes text only. To work from your own picture, use Qwen Edit Uncensored or FireRed Image Edit.",
    },
    negative: {
      q: "Does Lustify v8 support negative prompts or seeds?",
      a: "Not on {{appName}}. Seed, steps, sampler and CFG are fixed by the provider. You control the prompt and the aspect ratio.",
    },
    versions: {
      q: "Is Lustify v8 the same as Lustify SDXL or v7?",
      a: "No. Venice lists Lustify SDXL, Lustify v7 and Lustify v8 as separate models. {{appName}} serves v8 only.",
    },
    commercial: {
      q: "Can I sell images made with Lustify v8?",
      a: "Check two things first: our catalog marks it restricted under a community license, and the Civitai page carries the creator's license terms. If in doubt, don't sell.",
    },
    roleplayLink:
      "Character art for your stories: the uncensored roleplay guide",
    abliteratedLink: "Abliterated vs uncensored models: the difference",
    faqLink: "Uncensored AI FAQ: straight answers",
    pricingLink: "See plans and credit packs",
  },
  sources: {
    title: "Sources",
    intro: "Primary sources, checked on 3 December 2026.",
    items: {
      veniceModels:
        "Venice API, live image model list: Lustify v8 spec, prompt limit, steps, price.",
      civitai:
        "Civitai, LUSTIFY! model page: versions, base model, license terms.",
      registry:
        "Our model registry (open source): tier, inputs, provider price.",
      integration:
        "Our Venice integration (open source): pixel sizes, prompt limit check, what gets sent.",
    },
  },
  cta: {
    title: "Write the prompt. Run it.",
    subtitle:
      "Lustify v8 opens preselected. {{credits}} credits per image, no blur from us.",
    generate: "Open Lustify v8",
    models: "Compare image models",
  },
};
