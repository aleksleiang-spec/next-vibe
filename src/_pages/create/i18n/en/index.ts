export const translations = {
  meta: {
    category: "AI generation",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Media Studio",
  navName: "Studio",
  hub: {
    metaTitle: "Uncensored AI Media Studio: Image, Video, Voice & Music",
    metaDescription:
      "Create AI images, video clips, music, sound effects, speech and transcripts in one studio. Compare uncensored and mainstream models with pay-per-result credits, no lock-in.",
    keywords:
      "AI media studio, uncensored AI image generator, AI video generator, AI music generator, text to speech, speech to text",
    title: "Media Studio",
    subtitle:
      "{{count}} tools. Every major model, uncensored ones included. Pay per result, keep everything you make.",
    from: "From {{price}}",
    free: "Free",
    models: "{{count}} models",
    voices: "{{count}} voices",
    open: "Open",
  },
  asyncProgress:
    "Running. Video, music and sound effects often take one to three minutes. Progress also shows in your history.",
  ooc: {
    title: "Not enough free credits",
    need: "This run needs {{amount}} credits.",
    description:
      "A free account gets {{signedIn}} credits a month, {{max}} with the newsletter. Sign up and you land back here with your settings kept.",
    signUp: "Sign up free",
    defaults: "Try cheaper settings",
    haveAccount: "Have an account?",
    logIn: "Log in",
  },
  moreOptions: "More options",
  modelDefault: "Auto",
  model: "Model",
  voice: "Voice",
  estimate: "Estimated cost",
  credits: "{{amount}} credits",
  failed: "Generation failed",
  historyError: "Could not open your Studio history. Please try again.",
  unavailable: "No model is available for this generator right now.",
  file: "Audio file",
  language: "Recording language",
  languageAuto: "Detect automatically",
  needsImage: "Needs an input image",
  commercialUse: {
    compare: "All models by license",
    title: "Commercial use by model",
    intro:
      "Each model's license decides what you may do with its output, for example in an ad or a client project. Check the status before you publish.",
    showAll:
      "All {{count}} models by license ({{allowed}} allow commercial use)",
  },
  referenceAudio: "Reference audio URL",
  durationSeconds: "Recording length in seconds",
  duration: "Duration",
  ratio: "Aspect ratio",
  size: "Size",
  quality: "Quality",
  reference: "Reference image URL",
  startImageRequired:
    "This model animates an image. Add a start image to generate.",
  lastFrame: "Last frame URL",
  creating: "Generating · {{seconds}} s",
  submitImage: "Generate image",
  submitVideo: "Generate video",
  submitMusic: "Generate music",
  submitSound: "Generate sound",
  submitEdit: "Edit image",
  submitUpscale: "Upscale image",
  imageModes: {
    label: "Image tools",
    generate: "Create",
    edit: "Edit",
    upscale: "Upscale",
  },
  editSource: "Image to edit",
  upscaleSource: "Image to upscale",
  sourceHint:
    "Paste a direct link to a PNG, JPEG or WebP file, or open a result in your history and tap Edit or Upscale.",
  noEditModels: "No image editing model is available right now.",
  submitSpeech: "Generate speech",
  submitTranscribe: "Transcribe audio",
  meteredCost: "The final charge uses the provider’s reported usage.",
  estimatePending: "Add audio to estimate the cost.",
  needsCredits: "Needs {{amount}} credits",
  units: {
    image: "{{amount}} credits / image",
    video: "{{amount}} credits / sec",
    music: "{{amount}} credits / track",
    sound: "{{amount}} credits / sec",
    speech: "{{amount}} credits / 1,000 characters",
    transcribe: "{{amount}} credits / min",
    tokenImage: "≈ {{amount}} credits / image",
  },
  kinds: {
    image: {
      label: "Image",
      tab: "Image",
      pitch:
        "Text to image, edit a photo or upscale it 4x. Photoreal, anime, art, anything you describe.",
      title: "Create an image",
      metaTitle: "Uncensored AI Image Generator | {{appName}}",
      metaDescription:
        "Generate images from text or edit photos with uncensored, open, and mainstream AI models side by side. Pay per image with free guest credits.",
      description:
        "Generate images from text, edit a photo or upscale it across uncensored, open, and mainstream models on one credit balance.",
      keywords: "uncensored AI image generator, AI art, text to image",
    },
    video: {
      label: "Video",
      tab: "Video",
      pitch:
        "Text or a first frame to a clip. Pick length, ratio and resolution.",
      title: "Create a video",
      metaTitle: "AI Video Generator: Live Models | {{appName}}",
      metaDescription:
        "Turn a prompt or a first frame into a video clip across leading models with no watermark from us. Pick length, ratio and resolution. Pay per result.",
      description:
        "Turn a prompt or reference frame into a video clip with full control over length, aspect ratio, and resolution.",
      keywords:
        "AI video generator, uncensored AI video generator, text to video, image to video",
    },
    music: {
      label: "Music",
      tab: "Music",
      pitch: "A full track from a prompt: mood, genre, instruments, length.",
      title: "Make music",
      metaTitle: "AI music generator: {{appName}}",
      metaDescription:
        "Generate a full track from a prompt: mood, genre, instruments and length. Several music models in one studio. Pay per result.",
      description: "Describe the mood, instruments and length of your track.",
      keywords: "AI music generator, text to music, AI song",
    },
    sound: {
      label: "Sound",
      tab: "Sound",
      pitch:
        "Footsteps, rain, explosions, UI clicks. Describe a sound, get a clip.",
      title: "Make a sound effect",
      metaTitle: "AI Sound Effect Generator | {{appName}}",
      metaDescription:
        "Describe a sound and get a clip back in seconds: foley, ambience, impacts, UI clicks. ElevenLabs and open models side by side. Pay per second of audio.",
      description: "Describe the sound, pick a length, download the clip.",
      keywords:
        "AI sound effect generator, text to sound effect, SFX generator, foley",
    },
    speech: {
      label: "Speech",
      tab: "Speech",
      pitch: "Your script, read aloud by natural voices in many languages.",
      title: "Give text a voice",
      metaTitle: "AI text to speech: {{appName}}",
      metaDescription:
        "Paste a script, pick a voice, download the audio. Natural AI voices in many languages from several providers. Pay per result.",
      description: "Pick a voice to read your script aloud.",
      keywords: "text to speech, AI voice, TTS",
    },
    transcribe: {
      label: "Transcribe",
      tab: "Transcribe",
      pitch: "Upload a recording, get clean text back. Download it as a file.",
      title: "Transcribe audio",
      metaTitle: "AI Audio Transcription Online: Speech to Text | {{appName}}",
      metaDescription:
        "Upload audio and transcribe speech to clean, downloadable text in dozens of languages. Compare Whisper, Deepgram and other models online. Pay per result.",
      description: "Turn a recording into a transcript you can download.",
      keywords: "speech to text, AI transcription, audio to text",
    },
  },
  answer: {
    faqTitle: "Frequently asked questions",
    table: {
      colModel: "Model",
      colTier: "Filter level",
      colInput: "Input",
      colCost: "Price",
      imageRequired: "Image required",
      textOrImage: "Text prompt",
    },
    links: {
      abliterated: "Abliterated models online: try them in your browser",
      noSignUp: "Uncensored AI chat with no sign-up: guest credits",
      api: "Uncensored AI API: OpenAI and Anthropic compatible",
      faq: "Uncensored AI FAQ: straight answers",
    },
    image: {
      heading: "Uncensored AI image generator: models, tiers, and prices",
      lead: "{{appName}} runs {{uncensoredCount}} uncensored AI image models next to open and mainstream ones, {{modelCount}} in total, from {{uncensoredPrice}} per uncensored image. No blur. Start with {{guestCredits}} free guest credits a month and no sign-up, or call the same models over the /v1 image API with any plan from {{subPrice}} a month. Chat on the same balance runs abliterated models and UncensoredLM, trained on books and documents banned from the mainstream internet.",
      tableTitle: "All {{modelCount}} live image models compared",
      guideLink: "Full uncensored AI image generator guide and job picks",
      faq: {
        uncensored: {
          q: "Which image models are truly uncensored?",
          a: "The {{uncensoredCount}} models marked Uncensored in the table above. The cheapest is {{uncensoredName}} at {{uncensoredPrice}} per image. They unlock after a one-time 18+ confirmation.",
        },
        free: {
          q: "Can I use the uncensored AI image generator without signing up?",
          a: "Yes. Guests get {{guestCredits}} free credits every month with no account. A free account adds up to {{freeCredits}} credits a month ({{maxCredits}} with the newsletter).",
        },
        api: {
          q: "Are these image models available through an API?",
          a: "Yes. The same image models run on our OpenAI-compatible /v1/images/generations and /v1/images/edits endpoints. Any purchase unlocks API keys, plans from {{subPrice}} a month.",
        },
      },
    },
    video: {
      heading: "Is there an uncensored AI video generator here?",
      lead: "Yes, for nudity and sensual scenes. Seedance 2.5 Uncensored and its faster Flash version render what mainstream video models refuse, after a one-time 18+ confirmation. Explicit sex acts still come out softened. Every other video model runs behind its lab's and provider's filters. Video starts at {{cheapestPrice}} per second on {{cheapestName}}, with no watermark from us. For fully explicit work on the same balance, use the uncensored image models or uncensored chat: abliterated models and UncensoredLM, trained on books and documents banned from the mainstream internet.",
      tableTitle: "All {{modelCount}} live video models compared",
      guideLink:
        "Full AI video generator comparison: clip lengths, audio and frames",
      faq: {
        uncensored: {
          q: "Is there an uncensored AI video generator on {{appName}}?",
          a: "Yes. Seedance 2.5 Uncensored and Seedance 2.5 Flash Uncensored show nudity and sensual scenes after a one-time 18+ confirmation. Explicit sex acts come out softened. Every other video model runs behind its provider's filters, and refused jobs cost nothing.",
        },
        free: {
          q: "Can I try AI video generation without an account?",
          a: "Yes. Guests get {{guestCredits}} free credits a month, {{freeCredits}} with a free account, {{maxCredits}} with the newsletter. The cheapest model right now is {{cheapestName}} at {{cheapestCredits}} credits per second.",
        },
        api: {
          q: "Can I generate videos through the API?",
          a: "Yes. The same video models run asynchronously on POST /v1/videos, billed from the same credits. Any purchase unlocks API keys, plans from {{subPrice}} a month.",
        },
      },
    },
  },
};
