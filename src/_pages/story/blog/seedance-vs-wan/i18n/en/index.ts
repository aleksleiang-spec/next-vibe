export const translations = {
  meta: {
    title: "Seedance 2.5 vs Wan 3.0: Which Video Model? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash or Wan 3.0? Same jobs priced side by side, lengths, resolutions, frame control, provider rules and which one fits your shot.",
    category: "Model Comparison",
    imageAlt: "{{appName}}: Seedance 2.5 vs Wan 3.0 compared",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 uncensored, Wan 3 uncensored, best AI video model for artists, AI video price per second, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Model Comparison",
    readTime: "8 min read",
    title: "Seedance 2.5 vs Wan 3.0: which one for your shot",
    subtitle:
      "Two video model families, three routes, one balance. Prices for the same jobs, the specs that matter to artists, and who filters what.",
  },
  intro: {
    lead: "Short answer. Cheapest sketch: {{cheapSketch}}. Highest resolution here: {{hiResPick}}. Pinned end frame: {{endFramePick}}. All {{count}} run in our Open tier with their providers' filters, so none of them is uncensored on {{appName}}.",
    p2: "Below: the specs side by side from our registry, the same four jobs priced on every model, picks for common artist jobs, the provider rules behind the “uncensored” searches, and the limits.",
    unavailable:
      "Some of these models are not live on this instance right now. The tables only list live ones.",
  },
  specs: {
    title: "Side by side",
    intro:
      "Read live from our model registry. Rates include our {{markup}}% markup. 1 credit = {{creditValue}}.",
    colSpec: "Spec",
    rows: {
      provider: "Served through",
      tier: "Filter tier here",
      input: "Input",
      frames: "Frame control",
      length: "Length",
      resolution: "Resolution",
      aspect: "Aspect ratios",
      audio: "Sound",
      negative: "Negative prompt",
      rateLow: "Credits / second, lowest resolution",
      rateHigh: "Credits / second, highest resolution",
    },
    inputText: "Text",
    inputImage: "Text or start image",
    framesBoth: "Start and end frame",
    framesFirst: "Start frame only",
    framesNone: "None",
    seconds: "{{min}} to {{max}} s",
    audioYes: "Native, every clip",
    audioNo: "Silent",
    negativeYes: "Sent",
    negativeNo: "Not sent",
    higherTiers:
      "OpenRouter also lists 1080p and 4K tiers for Seedance 2.5. Our route does not offer them yet, so they are not in this table.",
  },
  jobs: {
    title: "The same four jobs, priced on each model",
    intro:
      "Listed price per clip, markup included. Lengths snap to what each model supports.",
    colJob: "Job",
    sketch: "Sketch: {{seconds}} s at {{resolution}}",
    social: "Social clip: {{seconds}} s at {{resolution}}",
    long: "Long take: {{seconds}} s at {{resolution}}",
    top: "Best this route allows: longest clip, highest resolution",
    topCell: "{{seconds}} s at {{resolution}}",
    note: "OpenRouter routes bill the provider's actual reported cost plus our markup; the Venice route bills its listed rate. Final charges can land slightly off these numbers. Failed or refused jobs cost nothing.",
  },
  test: {
    title: "Test it yourself before you commit",
    intro:
      "Specs do not tell you which look you like. Run one prompt on every model at sketch settings and compare.",
    label: "Illustrative test prompt (your input, not a model output)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "One sketch on each of the {{count}} models costs {{testTotal}} credits ({{testTotalPrice}}) in total.",
    generatorLink: "Open the video generator",
  },
  picks: {
    title: "Which one for which job",
    intro:
      "Rules, not taste. Each pick is computed from the specs above, so it stays true when the lineup changes.",
    pickLine: "Pick: {{names}}",
    none: "None of these three on our routes today.",
    hiRes: {
      title: "Portfolio piece at the highest resolution",
      body: "When the clip is the deliverable and resolution matters most.",
    },
    endFrame: {
      title: "A shot that must end on an exact frame",
      body: "Loops, reveals, transitions into the next shot. You need end-frame control.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Letterboxed, film-style framing without cropping later.",
    },
    sketch: {
      title: "Cheapest sketches",
      body: "Testing motion and framing at volume before the real render.",
    },
    longCheap: {
      title: "Long take on a budget",
      body: "The lowest listed price for a long take at 720p.",
    },
    negative: {
      title: "You rely on a negative prompt",
      body: "Only routes that pass the negative prompt field to the provider.",
    },
  },
  claims: {
    title: "What the labs claim, and what our routes expose",
    intro:
      "Vendor descriptions, checked on 3 December 2026. They describe the models, not what you get on every service.",
    seedance:
      "ByteDance Seed describes Seedance 2.5 as built for 30-second storytelling, with reference control, editing and the option to extend a clip twice.",
    wan: "OpenRouter describes Wan 3.0 as text to video, image to video and reference-guided video, 2 to 30 seconds, 480p to 1080p.",
    ours: "On {{appName}} all three routes take text plus a start image; Seedance 2.5 and Wan 3.0 also take an end image. Video editing, clip extension and reference videos are not exposed here.",
  },
  policy: {
    title: "“Seedance uncensored”, “Wan 3 uncensored”: the provider rules",
    intro:
      "Filtering is set by the service that runs the job. Checked on 3 December 2026:",
    ours: "On {{appName}}: all {{count}} models sit in our Open tier. We add no censorship of our own, the provider's moderation applies, and a refused job costs nothing.",
    openrouter:
      "OpenRouter (Seedance 2.5 via ByteDance Seed, Wan 3.0 via Alibaba): its terms require you to follow the model and provider terms, and allow it to screen inputs.",
    venice:
      "Venice.ai (our route for Seedance 2.5 Flash): its public model list flags its own Wan 3.0 variants as uncensored but not its Seedance variants. We do not route Wan 3.0 through Venice, so that flag does not apply on {{appName}}.",
    takeaway:
      "Uncensored output on {{appName}} today means the uncensored chat models and the dedicated uncensored image models. Explicit video is not on offer.",
    lustifyLink: "Lustify v8 guide: uncensored photoreal images",
  },
  limits: {
    title: "The limits, straight",
    intro: "Know the edges before you spend.",
    chat: "In chat, length, resolution and aspect ratio stay at defaults ({{chatSeconds}} seconds). The video generator page sets all of them.",
    time: "A clip takes about a minute up to several minutes. A timeout costs nothing.",
    stitch:
      "One clip per request. Longer films are cut by you, in your editor.",
    taste:
      "We do not rank visual quality. Run the test prompt and judge with your own eyes.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Seedance 2.5 or Wan 3.0: which is better?",
      a: "Depends on the shot. Highest resolution here: {{hiResPick}}. Pinned end frame: {{endFramePick}}. Cheapest sketch: {{cheapSketch}}. Run the same prompt on each at sketch settings for {{testTotal}} credits in total and decide by eye.",
    },
    uncensored: {
      q: "Is Seedance 2.5 or Wan 3.0 uncensored?",
      a: "Not on {{appName}}. All {{count}} routes sit in our Open tier with their providers' filters. Venice.ai flags its own Wan 3.0 variants as uncensored, but {{appName}} does not run Wan 3.0 through Venice.",
    },
    flash: {
      q: "What is the difference between Seedance 2.5 and Seedance 2.5 Flash?",
      a: "Here, Flash runs through Venice.ai, takes a start frame only and passes the negative prompt. Seedance 2.5 runs through OpenRouter and takes a start and end frame. Compare their rates in the table above.",
    },
    length: {
      q: "Which one makes the longest clips?",
      a: "All three reach {{longest}} seconds per clip on our routes. Set the length on the video generator page; chat asks for {{chatSeconds}} seconds.",
    },
    artist: {
      q: "Can I use the clips commercially?",
      a: "Our model pages mark commercial use for all three as unclear, because the terms are unconfirmed or limited by the host. Read the provider terms before you sell work made with them.",
    },
    wanLink: "Wan 3.0 guide: storyboard to video",
    imageLink:
      "Uncensored AI image generator: every model and its price per image",
    allLink: "Every video model compared, with prices",
    faqLink: "Uncensored AI FAQ: straight answers",
  },
  sources: {
    title: "Sources",
    intro: "Primary sources, checked on 3 December 2026.",
    items: {
      seed: "ByteDance Seed, Seedance 2.5 page: vendor description, 30-second clips, extension.",
      openrouterSeedance:
        "OpenRouter, Seedance 2.5 model page: provider, inputs, resolution tiers, list price.",
      openrouterWan:
        "OpenRouter, Wan 3.0 model page: provider, inputs, lengths, list price.",
      openrouterTerms:
        "OpenRouter terms of service: model and provider terms apply, input screening.",
      veniceModels:
        "Venice API, live video model list: Seedance 2.5 Flash spec, uncensored flags.",
      registry:
        "Our video model registry (open source): routes, tiers, lengths, rates.",
    },
  },
  cta: {
    title: "Run the test. Then pick.",
    subtitle:
      "All three models on one balance, with full control on the video generator page.",
    generate: "Open the video generator",
    wan: "Read the Wan 3.0 guide",
  },
};
