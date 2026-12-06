export const translations = {
  meta: {
    title: "Wan 3.0 Video Guide: Inputs, Cost, Limits | {{appName}}",
    description:
      "Wan 3.0 on {{appName}}: storyboard to clip, the inputs that work, cost per second and per clip, and why its filter depends on the provider serving it.",
    category: "Model Guide",
    imageAlt: "{{appName}}: Wan 3.0 video model guide",
    keywords:
      "Wan 3.0, Wan 3.0 uncensored, Wan 3 uncensored, Wan video, Alibaba Wan 3.0, Wan 3.0 image to video, Wan 3.0 price, Wan 3.0 length, Wan 3.0 first last frame, AI storyboard to video, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Model Guide",
    readTime: "8 min read",
    title: "Wan 3.0: from storyboard to video",
    subtitle:
      "Alibaba's video model on one balance: what it takes as input, what a clip costs, and why the filter question depends on who serves it.",
  },
  intro: {
    lead: "Wan 3.0 is Alibaba's video model. On {{appName}} it runs through {{provider}} in our Open tier: text or a start image in, {{minSeconds}} to {{maxSeconds}} seconds out, {{resolutions}}, with native sound. From {{lowRate}} credits a second.",
    p2: "Straight answer on the search that brings most people here: Wan 3.0 is not uncensored on {{appName}}. The same model name is served under different rules by different providers. Below: those rules, a safe storyboard turned into clips step by step, every input, real costs and the limits.",
    unavailable:
      "Wan 3.0 is not live on this instance right now. The policy facts below still hold; prices only show for live models.",
  },
  policy: {
    title: "Is Wan 3.0 uncensored? Depends on the provider",
    intro:
      "A model's weights are one thing. The rules of the service that runs them are another. Checked on 3 December 2026:",
    ours: "On {{appName}}: Wan 3.0 runs through {{provider}} and sits in our Open tier. We add no censorship of our own, but the provider's moderation applies. A refused job costs you nothing.",
    openrouter:
      "OpenRouter: its terms require you to follow the terms of the model and provider you use, and allow it to screen inputs. For Wan 3.0, OpenRouter lists Alibaba as the provider.",
    venice:
      "Venice.ai: its public model list flags its own Wan 3.0 variants as uncensored. {{appName}} does not route Wan 3.0 through Venice today, so that flag does not apply here.",
    takeaway:
      "So “Wan 3.0 uncensored” is a property of a service, not of the model name. Check who actually runs your job.",
    uncensoredHere:
      "Need uncensored output on {{appName}} today? Use the uncensored image models (Lustify v8, Chroma) and the uncensored chat models. Explicit video is not on offer.",
    lustifyLink: "Lustify v8 guide: uncensored photoreal images",
  },
  inputs: {
    title: "Inputs and controls, one by one",
    intro:
      "What the video generator sends to Wan 3.0 on this route. In chat, the AI can pass the prompt, the model and images; length, resolution and aspect ratio stay at defaults.",
    colInput: "Input",
    colStatus: "Status",
    colNote: "What to know",
    status: {
      works: "Works",
      notAvailable: "Not available",
      generatorOnly: "Generator page only",
      notForwarded: "Not sent",
      notCovered: "Not covered here",
      alwaysOn: "Always on",
      off: "Off",
    },
    rows: {
      prompt: {
        name: "Text prompt",
        note: "Up to 2,000 characters. Subject, action, camera, light, sound.",
      },
      firstFrame: {
        name: "Start image",
        note: "Becomes the opening frame. That is image to video.",
      },
      lastFrame: {
        name: "End image",
        note: "Pins the final frame. The model animates from start to end.",
      },
      references: {
        name: "Reference video or audio",
        note: "OpenRouter lists video and audio inputs for Wan 3.0. We have not verified them on this route, so this guide does not rely on them.",
      },
      negative: {
        name: "Negative prompt",
        note: "The field exists on the generator page but is not passed on for this route. Phrase what you want instead.",
      },
      duration: {
        name: "Length",
        note: "{{minSeconds}} to {{maxSeconds}} seconds. Chat asks for {{chatSeconds}} seconds.",
      },
      resolution: {
        name: "Resolution",
        note: "{{resolutions}}. Higher costs more per second.",
      },
      aspect: {
        name: "Aspect ratio",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Sound",
        note: "Native audio is generated with the picture on every clip from this route.",
      },
    },
  },
  workflow: {
    title: "Workflow: a safe storyboard becomes three clips",
    intro:
      "Example project: a 3-shot opener for a short film about a lighthouse keeper. Nothing graphic. The shot list below is illustrative input you would write; no output is shown, because every run differs.",
    storyboardLabel: "Illustrative storyboard (your input)",
    shots: {
      one: "Shot 1, wide: a white lighthouse on a rocky point at dusk, waves below, slow push-in, wind and gulls.",
      two: "Shot 2, close: weathered hands strike a match and light an oil lamp, warm flicker, the hiss of the flame.",
      three:
        "Shot 3, wide: the beam sweeps across a dark sea, camera static, low hum and distant surf.",
    },
    steps: {
      write: {
        title: "One shot, one prompt",
        body: "Write each shot as its own clip: subject, action, camera move, light, sound. Wan 3.0 makes sound, so name the sound you want.",
      },
      frames: {
        title: "Optional: give each shot a start image",
        body: "Make a still per shot with an image model, then attach it as the start image. Same palette in every still keeps the shots consistent. Add an end image when the last frame must land exactly.",
      },
      draft: {
        title: "Draft cheap",
        body: "Run all three shots at {{lowRes}} and {{draftSeconds}} seconds first. That costs {{draftTotal}} credits ({{draftTotalPrice}}) for the set. Fix the prompts here, not in the final render.",
      },
      final: {
        title: "Render the keepers",
        body: "Rerun the approved prompts at {{finalRes}} and {{finalSeconds}} seconds on the video generator page: {{finalTotal}} credits ({{finalTotalPrice}}) for three shots.",
      },
      edit: {
        title: "Cut in your editor",
        body: "Download the clips and cut them together in any video editor. {{appName}} does not stitch clips.",
      },
    },
    generatorLink: "Open the video generator with Wan 3.0",
  },
  cost: {
    title: "What Wan 3.0 costs here",
    intro:
      "Credits per second times seconds. Rates below include our {{markup}}% markup. 1 credit = {{creditValue}}.",
    colResolution: "Resolution",
    colRate: "Credits / second",
    colChat: "{{chatSeconds}} s clip",
    colLong: "{{maxSeconds}} s clip",
    defaultResolution: "Provider default",
    reported:
      "Wan 3.0 runs through OpenRouter, which reports the actual provider cost per job. We bill that cost plus our markup, so the final charge can land below or above these listed rates.",
    failed:
      "Credits come off only after a clip is delivered. Failed job, refused prompt, timeout: nothing charged.",
    plans: "Plans from {{subPrice}} a month. Credit packs top up any plan.",
    pricingLink: "See plans and credit packs",
  },
  decide: {
    title: "Wan 3.0 or another video model?",
    intro: "Use the specs you need, not the hype.",
    use: "Pick Wan 3.0 for long takes up to {{maxSeconds}} seconds, a start and end frame, sound in the same pass and {{highRes}} at the top end.",
    compare:
      "Weighing it against Seedance 2.5? The head-to-head lists both side by side with the same jobs priced.",
    compareLink: "Seedance vs Wan: the decision guide",
    allLink: "Every video model compared, with prices",
  },
  limits: {
    title: "The limits, straight",
    intro: "Know the edges before you spend.",
    filter:
      "Open tier: we add no censorship of our own, but the provider's moderation applies. Explicit content can be refused upstream.",
    chat: "In chat, length, resolution and aspect ratio stay at defaults. Use the video generator page for full control.",
    time: "A clip takes about a minute up to several minutes.",
    references:
      "Only the start and end image are covered here. Other reference inputs listed by providers are not verified on this route.",
    legacy:
      "Older Wan versions ({{legacyNames}}) are marked legacy and left out of this guide.",
    stitch:
      "One clip per request. Multi-shot films are cut by you, in your editor.",
    callout:
      "Uncensored is our promise for chat and for the dedicated uncensored image models. Video on {{appName}} runs on models from mainstream labs, with their providers' filters.",
  },
  faq: {
    title: "FAQ",
    uncensored: {
      q: "Is Wan 3.0 uncensored?",
      a: "Not on {{appName}}. Here it runs through {{provider}} in our Open tier, with the provider's moderation. Venice.ai flags its own Wan 3.0 variants as uncensored, but {{appName}} does not use that route. For uncensored output here, use the uncensored image and chat models.",
    },
    length: {
      q: "How long can a Wan 3.0 clip be?",
      a: "{{minSeconds}} to {{maxSeconds}} seconds per clip on this route. A chat request asks for {{chatSeconds}} seconds; set a longer length on the video generator page.",
    },
    cost: {
      q: "How much does Wan 3.0 cost?",
      a: "From {{lowRate}} credits a second at {{lowRes}} to {{highRate}} at {{highRes}}, markup included. A {{chatSeconds}}-second clip at {{lowRes}} costs {{chatLowCredits}} credits ({{chatLowPrice}}).",
    },
    image: {
      q: "Can Wan 3.0 animate my picture?",
      a: "Yes. Attach the image in a chat or set it as the start image on the video generator page. Add a second image as the end frame to pin the ending.",
    },
    audio: {
      q: "Does Wan 3.0 make sound?",
      a: "Yes. This route generates native audio with every clip. Describe the sound in the prompt.",
    },
    negative: {
      q: "Does the negative prompt work with Wan 3.0?",
      a: "Not on this route: the field is not passed on. Describe what you want to see instead.",
    },
    older: {
      q: "What happened to Wan 2.x?",
      a: "Older Wan versions are marked legacy on {{appName}}. Wan 3.0 replaced them in the current lineup.",
    },
    imageLink: "Uncensored AI image generator: live models and prices",
    faqLink: "Uncensored AI FAQ: straight answers",
  },
  sources: {
    title: "Sources",
    intro: "Primary sources, checked on 3 December 2026.",
    items: {
      openrouterModel:
        "OpenRouter, Wan 3.0 model page: provider, inputs, lengths, resolutions, list price.",
      openrouterTerms:
        "OpenRouter terms of service: model and provider terms apply, input screening.",
      veniceModels:
        "Venice API, live video model list: uncensored flags on its Wan 3.0 variants.",
      registry:
        "Our video model registry (open source): route, tier, lengths, rates, audio.",
    },
  },
  cta: {
    title: "Storyboard first. Then render.",
    subtitle:
      "Wan 3.0 opens preselected on the video generator page. Draft at {{lowRes}}, finish at {{highRes}}.",
    generate: "Open Wan 3.0",
    compare: "Seedance vs Wan",
  },
};
