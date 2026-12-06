export const translations = {
  tags: {
    soundEffects: "Sound effects",
    audio: "Audio",
    generation: "Generation",
    ai: "AI",
  },
  post: {
    title: "Generate Sound Effect",
    titleShort: "Sound Effect",
    dynamicTitle: "Sound: {{prompt}}",
    description:
      "Generate a short sound effect from a text description: footsteps, rain, a door slam, a UI click, an explosion, ambience. Not for music or speech (use generate_music or text-to-speech). Pass durationSeconds (1-30, default 5) and optionally model and loop. Returns audioUrl, durationSeconds and creditCost.",
    form: {
      title: "Sound effect",
      description: "Describe the sound and pick a length",
    },
    prompt: {
      label: "Sound description",
      description:
        "What should it sound like? Name the source, the space and the mood, e.g. heavy rain on a tin roof, distant thunder.",
      placeholder: "Heavy rain on a tin roof, distant thunder rolling in...",
    },
    model: {
      label: "Model",
      description:
        "Sound effect model id. Leave blank for ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Length in seconds",
      description:
        "Clip length in seconds (1-30). Each model has its own maximum; longer requests are shortened to it.",
    },
    loop: {
      label: "Seamless loop",
      description:
        "The clip ends where it starts, so it can repeat without a gap. ElevenLabs only.",
    },
    backButton: {
      label: "Back",
    },
    submitButton: {
      label: "Generate sound",
      loadingText: "Generating...",
    },
    response: {
      audioUrl: "Sound file",
      creditCost: "Credits used",
      generatedSeconds: "Length in seconds",
    },
    errors: {
      validation_failed: {
        title: "Check your input",
        description:
          "Describe the sound and choose a length from 1 to 30 seconds.",
      },
      network_error: {
        title: "Network error",
        description: "Could not reach the sound effect service.",
      },
      unauthorized: {
        title: "Sign in required",
        description: "Sign in to generate sound effects.",
      },
      forbidden: {
        title: "Not allowed",
        description: "You do not have permission to use this tool.",
      },
      not_found: {
        title: "Model not found",
        description: "This sound effect model does not exist.",
      },
      server_error: {
        title: "Server error",
        description: "Something broke while generating the sound.",
      },
      unknown_error: {
        title: "Unknown error",
        description: "The sound could not be generated.",
      },
      unsaved_changes: {
        title: "Unsaved changes",
        description: "Save your changes first.",
      },
      conflict: {
        title: "Conflict",
        description: "Another request changed this at the same time.",
      },
      providerUnavailable:
        "{{model}} is not available on this server right now. Pick another model.",
      promptTooLong:
        "{{model}} accepts at most {{limit}} characters. Shorten the description.",
      generationFailed: "The sound could not be generated: {{error}}",
      contentRejected:
        "The provider refused this description. Rephrase it and try again.",
      noAudio: "The provider returned no audio. You were not charged.",
    },
    success: {
      title: "Sound ready",
      description: "Your sound effect is ready to play and download.",
    },
  },
  widget: {
    perSecond: "{{amount}} credits / sec",
    seconds: "{{count}} s",
    range: "{{min}} to {{max}} s",
    download: "Download",
    creating: "Generating your sound...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
