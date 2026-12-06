export const translations = {
  tags: {
    voices: "Voices",
    voiceClone: "Voice cloning",
  },

  list: {
    title: "My Voices",
    titleShort: "My voices",
    description:
      "Your cloned voices. Each one speaks any text in the voice from its reference clip. Use the voice id as customVoiceId in text-to-speech.",
    response: {
      consent: "Consent",
      voices: "Voices",
      readAloudVoiceId: "Voice for reading chat replies",
      creditsPer1000Characters: "Credits per 1,000 characters",
    },
    success: {
      title: "Voices loaded",
      description: "Your saved voices",
    },
  },

  upload: {
    title: "Clone Voice",
    titleShort: "Clone voice",
    description:
      "Save a voice from a 5 to 90 second audio clip. A human must confirm the consent once; an AI cannot do this for them.",
    fields: {
      name: {
        label: "Voice name",
        description: "How this voice shows up in your voice lists.",
        placeholder: "My narrator voice",
      },
      fileUpload: {
        title: "Reference clip",
        description: "MP3, WAV, M4A, OGG, WebM or FLAC, up to 10 MB.",
      },
      files: {
        label: "Audio clip",
        description:
          "One person speaking clearly, no music, 10 to 30 seconds works best.",
      },
      sampleSeconds: {
        label: "Clip length (seconds)",
        description: "Measured in your browser before upload.",
      },
      transcript: {
        label: "What is said in the clip (optional)",
        description: "The exact words. Makes the clone sound closer.",
        placeholder: "Type the words spoken in the clip",
      },
      consent: {
        label: "I confirm the voice consent",
        description:
          "Required before your first upload: you own this voice or have the speaker's explicit permission.",
      },
    },
    response: {
      id: "Voice id",
      name: "Voice name",
    },
    success: {
      title: "Voice saved",
      description: "Pick it in the speech studio or for reading chat replies.",
    },
  },

  update: {
    title: "Edit Voice",
    titleShort: "Edit voice",
    description:
      "Rename one of your voices or choose it for reading chat replies aloud.",
    fields: {
      id: {
        label: "Voice id",
        description: "The voice to change.",
      },
      name: {
        label: "Voice name",
        description: "New name for the voice.",
      },
      readAloud: {
        label: "Read chat replies in this voice",
        description: "Only one voice can read your chat replies.",
      },
    },
    response: {
      message: "Result",
    },
    success: {
      title: "Voice updated",
      description: "Your change is saved.",
    },
    saved: "Voice updated.",
  },

  remove: {
    title: "Delete Voice",
    titleShort: "Delete voice",
    description:
      "Deletes the voice and its reference clip for good. Audio you already made stays.",
    fields: {
      id: {
        label: "Voice id",
        description: "The voice to delete.",
      },
    },
    response: {
      message: "Result",
    },
    success: {
      title: "Voice deleted",
      description: "The voice and its clip are gone.",
    },
    deleted: "Voice deleted.",
  },

  block: {
    title: "Block Voice",
    titleShort: "Block voice",
    description:
      "Admin only. A blocked voice cannot speak anymore; its owner sees why.",
    fields: {
      id: {
        label: "Voice id",
        description: "The voice to block or unblock.",
      },
      blocked: {
        label: "Blocked",
        description: "On blocks the voice, off lifts the block.",
      },
      reason: {
        label: "Reason",
        description: "Shown to the voice owner.",
        placeholder: "Reported as impersonation",
      },
    },
    response: {
      message: "Result",
    },
    success: {
      title: "Voice block saved",
      description: "The block status is updated.",
    },
    blockedDone: "Voice blocked.",
    unblockedDone: "Block lifted.",
  },

  consent: {
    title: "Before your first voice",
    text: "I own this voice, or the person it belongs to gave me explicit permission to clone it. I will not use it to impersonate, deceive or harass anyone. unbottled.ai saves this confirmation with the time, my account and IP address, and may block voices used for misuse.",
    accept: "I confirm",
  },

  errors: {
    validation: {
      title: "Check your input",
      description: "Some fields are missing or invalid.",
    },
    unauthorized: {
      title: "Sign in to use your voices",
      description: "Voice cloning needs an account.",
    },
    forbidden: {
      title: "Not allowed",
      description: "You cannot change this voice.",
    },
    notFound: {
      title: "Voice not found",
      description: "It was deleted or belongs to someone else.",
    },
    server: {
      title: "Something broke on our side",
      description: "Try again in a moment.",
    },
    unknown: {
      title: "Unexpected error",
      description: "Try again in a moment.",
    },
    network: {
      title: "No connection",
      description: "Check your connection and try again.",
    },
    conflict: {
      title: "Already exists",
      description: "This change conflicts with your saved voices.",
    },
    unsavedChanges: {
      title: "Unsaved changes",
      description: "Save or discard your changes first.",
    },
    consentRequired:
      "Confirm the voice consent first: you own this voice or have the speaker's permission.",
    fileMissing: "Choose an audio clip.",
    fileTooLarge: "The clip is larger than 10 MB.",
    fileTooSmall: "The clip is too small to hold a voice.",
    unsupportedType:
      "This file type is not supported. Use MP3, WAV, M4A, OGG, WebM or FLAC.",
    tooShort: "The clip is shorter than {{seconds}} seconds.",
    tooLong: "The clip is longer than {{seconds}} seconds.",
    limitReached: "You have {{max}} voices, the maximum. Delete one first.",
    uploadFailed: "The clip could not be saved. Try again.",
    blocked: "This voice is blocked: {{reason}}",
    blockedNoReason: "This voice was blocked for misuse.",
    sampleMissing:
      "The reference clip of this voice is missing. Upload it again.",
  },

  widget: {
    loading: "Loading your voices",
    loadFailed: "Your voices could not be loaded.",
    retry: "Try again",
    back: "Back",
    signIn: "Sign in to clone a voice",
    signInHint:
      "Voice cloning needs an account, so every voice has a confirmed owner.",
    emptyTitle: "No voices yet",
    emptyHint:
      "Upload 10 to 30 seconds of one person speaking. Then any text can be read in that voice.",
    addVoice: "Add a voice",
    measuring: "Measuring the clip",
    duration: "{{seconds}} s",
    durationUnknown: "Length could not be read. Use MP3 or WAV.",
    save: "Save voice",
    saving: "Saving",
    cancel: "Cancel",
    price: "{{credits}} credits per 1,000 characters",
    seconds: "{{seconds}} s clip",
    created: "Added {{date}}",
    blockedBadge: "Blocked",
    readAloudBadge: "Reads chat replies",
    useForReadAloud: "Read chat replies",
    stopReadAloud: "Stop reading replies",
    delete: "Delete",
    deleteTitle: "Delete {{name}}?",
    deleteDescription:
      "The voice and its reference clip are deleted for good. Audio you already made stays.",
    deleteConfirm: "Delete voice",
    voiceId: "Voice id: {{id}}",
    count: "{{count}} of {{max}} voices",
    consentAccepted: "Consent confirmed on {{date}}",
  },

  picker: {
    label: "Your voices",
    none: "No cloned voice",
    manage: "Manage my voices",
    hide: "Hide my voices",
    hint: "Clone a voice from a short clip, then pick it here.",
  },
};
