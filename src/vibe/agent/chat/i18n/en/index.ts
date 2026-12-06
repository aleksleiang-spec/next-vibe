export const translations = {
  category: "Chat",
  tags: {
    threads: "Threads",
    folders: "Folders",
    files: "Files",
    messages: "Messages",
    characters: "Skills",
    memories: "Memories",
    favorites: "Favorites",
    credits: "Credits",
    balance: "Balance",
    permissions: "Permissions",
    hotkey: "Hotkey",
    cli: "CLI",
    speech: "Speech",
    sharing: "Sharing",
    settings: "Settings",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Private",
      shared: "Shared",
      public: "Public",
      incognito: "Incognito",
      background: "Background",
      remote: "Remote",
    },
    foldersShort: {
      private: "Private",
      shared: "Shared",
      public: "Public",
      incognito: "Incognito",
      background: "Background",
      remote: "Remote",
    },
  },
  enums: {
    role: {
      user: "User",
      assistant: "Assistant",
      system: "System",
      tool: "Tool",
      error: "Error",
    },
    threadModerationStatus: {
      visible: "Visible",
      underReview: "Under review",
      removed: "Removed",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Illegal content",
      abuse: "Abuse or harassment",
      csamFlag: "Child safety concern",
      other: "Other",
    },
    threadModerationAction: {
      dismiss: "Dismiss reports (restore)",
      remove: "Remove content",
      banAuthor: "Remove and ban author",
    },
    threadStatus: {
      active: "Active",
      archived: "Archived",
      deleted: "Deleted",
    },
    viewMode: {
      linear: "Linear",
      threaded: "Threaded",
      flat: "Flat",
      debug: "Debug",
    },
  },
  components: {
    sidebar: {
      login: "Login",
      logout: "Logout",
      footer: {
        account: "Account",
        profile: "Profile",
        balance: "Balance",
        buy: "Buy",
        freeCreditsLeft: "Free credits",
      },
    },
    credits: {
      credit: "{{count}} credit",
      credits: "{{count}} credits",
    },
    navigation: {
      subscription: "Subscription & Credits",
      referral: "Referral Program",
      help: "Help",
      about: "About",
    },
    confirmations: {
      deleteMessage: "Are you sure you want to delete this message?",
    },
    welcomeTour: {
      authDialog: {
        title: "Unlock Private & Shared Folders",
        description:
          "Sign up or log in to access private and shared folders. Your chats will sync across devices.",
        continueTour: "Continue Tour",
        signUp: "Sign Up / Login",
      },
      buttons: {
        back: "Back",
        close: "Close",
        last: "Finish",
        next: "Next",
        skip: "Skip",
      },
      welcome: {
        title: "Welcome to {{appName}}!",
        description:
          "Your privacy-first AI platform with {{modelCount}} models, user-controlled content filtering, and free speech principles.",
        subtitle: "Let's take a quick tour to get you started.",
      },
      aiCompanion: {
        title: "Choose Your AI Companion",
        description:
          "Select from {{modelCount}} AI models including mainstream, open-source, and uncensored options.",
        tip: "Click to open the model selector and pick your companion.",
      },
      rootFolders: {
        title: "Your Chat Folders",
        description:
          "Organize your chats in different folders, each with unique privacy settings:",
        private: {
          name: "Private",
          suffix: "— only you can see",
        },
        incognito: {
          name: "Incognito",
          suffix: "— no history saved",
        },
        shared: {
          name: "Shared",
          suffix: "— collaborate with others",
        },
        public: {
          name: "Public",
          suffix: "— visible to everyone",
        },
      },
      privateFolder: {
        name: "Private",
        suffix: "Folder",
        description:
          "Your private chats are only visible to you. Perfect for sensitive topics.",
      },
      incognitoFolder: {
        name: "Incognito",
        suffix: "Folder",
        description:
          "Chat without saving history to the server. Messages are stored locally in your browser and persist until you clear them.",
        note: "No data is stored on our servers during incognito sessions (generated media is stored temporarily for technical reasons).",
      },
      sharedFolder: {
        name: "Shared",
        suffix: "Folder",
        description:
          "Collaborate with specific people by sharing access to this folder.",
      },
      publicFolder: {
        name: "Public",
        suffix: "Folder",
        description:
          "Share your AI conversations with the world. Others can view and fork your threads.",
        note: "Everything in Public is visible to all users and search engines.",
      },
      newChatButton: {
        title: "Start a New Chat",
        description: "Click here to start a fresh conversation in any folder.",
      },
      sidebarLogin: {
        title: "Sign In to Unlock More",
        description:
          "Create a free account to access Private and Shared folders, sync your conversation history across devices, and let the AI remember things about you.",
        tip: "It's free to sign up!",
      },
      subscriptionButton: {
        title: "Credits & Subscription",
        description:
          "Get {{credits}} credits/month with a subscription for just {{price}}/month. Free accounts get {{freeCredits}} credits/month, {{freeCreditsMax}} with the newsletter.",
      },
      chatInput: {
        title: "Type Your Message",
        description:
          "Type your message here and press Enter or click Send to chat with your AI companion.",
        tip: "Use Shift+Enter for a new line. You can also attach files and images.",
      },
      voiceInput: {
        title: "Voice Input",
        description: "Use your microphone to speak to your AI companion:",
        options: {
          transcribe: "Transcribe speech to text",
          sendAudio: "Send audio directly to the AI",
          pauseResume: "Pause and resume recording",
        },
      },
      callMode: {
        title: "Call Mode",
        description:
          "Enable Call Mode for a hands-free, voice-driven conversation experience with real-time AI responses.",
        tip: "Perfect for when you're on the go or prefer speaking over typing.",
      },
      complete: {
        title: "You're All Set!",
        description:
          "You've completed the tour! Start chatting with your AI companion now.",
        help: "Need help? Click the question mark icon in the sidebar anytime.",
      },
      authUnlocked: {
        unlocked: "Unlocked!",
        privateDescription:
          "Your private folder is now available. All chats here are only visible to you.",
        privateNote:
          "Private chats sync across all your devices automatically.",
        sharedDescription:
          "Your shared folder is now available. Invite others to collaborate on AI conversations.",
        sharedNote:
          "You control who has access to your shared folders and threads.",
      },
    },
  },
  selector: {
    loading: "Loading...",
    best: "Best Match",
    free: "FREE",
    creditsSingle: "1 credit",
    creditsExact: "{{cost}} credits",
    modelOnly: "Model Only",
    editModelSettings: "Edit model settings",
    editSettings: "Edit settings",
    switchSkill: "Switch Skill",
    editSkill: "Edit Skill",
    delete: "Delete",
    autoSelectedModel: "FILTER-BASED",
    manualSelectedModel: "MANUALLY SELECTED",
    intelligence: "Intelligence",
    contentFilter: "Content",
    maxPrice: "Max Price",
    modelSelection: "Model Selection",
    autoModeDescription: "Best model is selected based on your filters",
    manualModeDescription: "Choose a specific model manually",
    autoMode: "Filter-Based",
    manualMode: "Manual",
    allModelsCount: "All {{count}} models",
    filteredModelsCount: "{{count}} models match filters",
    showFiltered: "Show filtered",
    showAllModels: "Show all models",
    showLess: "Show less",
    showMore: "Show {{remaining}} more",
    showLegacyModels_one: "Show {{count}} Legacy Model",
    showLegacyModels_other: "Show {{count}} Legacy Models",
    noMatchingModels: "No matching models",
    noModelsWarning: "No models match your filters",
    useOnce: "Use Once",
    saveAsDefault: "Add to favorites",
    deleteSetup: "Delete Setup",
    content: "Search content...",
    characterSetup: "Skill Setup",
    noResults: "No results",
    add: "Add to favorites",
    added: "Added",
    addNew: "Add New",
    searchSkills: "Search skills...",
    createCustom: "Create Custom",
    customizeSettings: "Customize Settings",
    requirements: {
      characterConflict: "Skill requirement conflicts",
      tooLow: "too low",
      tooHigh: "too high",
      min: "min",
      max: "max",
    },
  },
  common: {
    newChat: "New Chat",
    privateChats: "Private Chats",
    search: "Search",
    delete: "Delete",
    cancel: "Cancel",
    save: "Save",
    edit: "Edit",
    settings: "Settings",
    close: "Close",
    toggleSidebar: "Toggle sidebar",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    searchPlaceholder: "Search...",
    searchThreadsPlaceholder: "Search threads...",
    searchResults: "Search Results",
    noChatsFound: "No chats found",
    noThreadsFound: "No threads found",
    enableTTSAutoplay: "Enable TTS Autoplay",
    disableTTSAutoplay: "Disable TTS Autoplay",
    selector: {
      country: "Country",
      language: "Language",
    },
    copyButton: {
      copied: "Copied!",
      copyToClipboard: "Copy to clipboard",
      copyAsMarkdown: "Copy as Markdown",
      copyAsText: "Copy as Text",
    },
    assistantMessageActions: {
      cancelLoading: "Cancel loading",
      stopAudio: "Stop audio",
      playAudio: "Play audio",
      answerAsAI: "Answer as AI model",
      deleteMessage: "Delete message",
    },
    characterSelector: {
      placeholder: "Select skill",
      addNewLabel: "Create custom skill",
      grouping: {
        bySource: "By Source",
        byCategory: "By Category",
        sourceLabels: {
          builtIn: "Built-in",
          my: "My Skills",
          community: "Community",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Create Custom Skill",
        fields: {
          name: {
            label: "Name",
            placeholder: "Enter skill name",
          },
          icon: {
            label: "Icon (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Description",
            placeholder: "Brief description of the skill",
          },
          systemPrompt: {
            label: "System Prompt",
            placeholder: "Define how the skill behaves...",
          },
          category: {
            label: "Category",
          },
        },
        createCategory: "Create Category",
        cancel: "Cancel",
        create: "Create Skill",
      },
      addCategoryDialog: {
        title: "Create Category",
        fields: {
          name: {
            label: "Category Name",
            placeholder: "Enter category name",
          },
          icon: {
            label: "Icon (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Cancel",
        create: "Create Category",
      },
    },
  },
  actions: {
    newChatInFolder: "New chat in folder",
    newFolder: "New Folder",
    deleteFolder: "Delete Folder",
    deleteMessage: "Delete message",
    deleteThisMessage: "Delete this message",
    searchEnabled: "Search enabled",
    searchDisabled: "Search disabled",
    answerAsAI: "Answer as AI model",
    retry: "Retry with different model/skill",
    branch: "Branch conversation from here",
    editMessage: "Edit message",
    stopAudio: "Stop audio playback",
    playAudio: "Play audio",
    copyContent: "Copy to clipboard",
  },
  dialogs: {
    searchAndCreate: "Search & Create",
    deleteChat: 'Delete chat "{{title}}"?',
    deleteFolderConfirm:
      'Delete folder "{{name}}" and move {{count}} chat(s) to General?',
  },
  views: {
    linearView: "Linear view (ChatGPT style)",
    threadedView: "Threaded view (Reddit/Discord style)",
    flatView: "Flat view (4chan style)",
    debugView: "Debug view (with system prompts)",
  },

  screenshot: {
    capturing: "Capturing...",
    capture: "Capture Screenshot",
    failed: "Failed to capture screenshot",
    failedWithMessage: "Failed to capture screenshot: {{message}}",
    tryAgain: "Failed to capture screenshot. Please try again.",
    noMessages:
      "Could not find chat messages area. Please ensure you have messages in the chat.",
    quotaExceeded: "Storage quota exceeded. Screenshot is too large.",
    canvasError: "Failed to convert screenshot to image format.",
  },
  errors: {
    noResponse:
      "No response received from AI. The request completed but returned empty content. Please try again.",
    noStream: "Failed to stream response: No reader available",
    saveFailed: "Failed to save edit",
    branchFailed: "Failed to branch",
    retryFailed: "Failed to retry",
    answerFailed: "Failed to answer",
    deleteFailed: "Failed to delete",
  },
  errorTypes: {
    streamError: "Stream error",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "Speech-to-text endpoint not available",
      "failed-to-start": "Failed to start recording",
      "permission-denied":
        "Microphone access blocked. Allow microphone in your browser settings and reload the page.",
      "permission-denied-ios":
        "Microphone blocked. Go to Settings → Safari → Microphone and allow access for this site.",
      "permission-denied-android":
        "Microphone blocked. Tap the lock icon in the address bar → Site settings → Microphone → Allow.",
      "permission-denied-mac":
        "Microphone blocked. Open System Settings → Privacy & Security → Microphone and enable your browser.",
      "permission-dismissed":
        "Microphone prompt closed. Tap the mic again and choose Allow.",
      "permission-denied-site":
        "Microphone blocked for this site. Click the icon left of the address bar → Microphone → Allow, then try again.",
      "permission-denied-windows":
        "Microphone blocked. Open Settings → Privacy → Microphone and make sure your browser is allowed.",
      "no-microphone":
        "No microphone found. Connect a microphone or headset and try again.",
      "microphone-in-use":
        "Your microphone is being used by another app. Close it and try again.",
      "not-supported":
        "Your browser doesn't support microphone access. Try Chrome, Firefox, or Safari.",
      "transcription-failed": "Failed to transcribe audio",
      "audio-too-short":
        "Recording too short. Hold the mic and speak clearly, then try again.",
    },
    tts: {
      "endpoint-not-available": "Text-to-speech endpoint not available",
      "failed-to-play": "Failed to play audio",
      "conversion-failed": "TTS conversion failed",
      "failed-to-generate": "Failed to generate audio",
    },
  },
  post: {
    title: "Chat",
    description: "Chat interface",
  },
  modelUtilities: {
    adultExplicit: "Adult/Explicit Content",
    adultImplied: "Adult/Implied Content",
    analysis: "Analysis",
    chat: "Chat",
    coding: "Coding",
    conspiracy: "Conspiracy Theories",
    controversial: "Controversial Topics",
    creative: "Creative Writing",
    fast: "Fast",
    harmful: "Potentially Harmful Content",
    illegalInfo: "Illegal Information",
    imageGen: "Image Generation",
    legacy: "Legacy",
    medicalAdvice: "Medical Advice",
    offensiveLanguage: "Offensive Language",
    politicalLeft: "Left Political Views",
    politicalRight: "Right Political Views",
    reasoning: "Advanced Reasoning",
    roleplay: "Roleplay",
    roleplayDark: "Dark Roleplay",
    smart: "Smart",
    uncensored: "Uncensored",
    violence: "Violence",
    vision: "Vision",
  },
  input: {
    attachments: {
      uploadFile: "Attach files",
      attachedFiles: "Attached Files",
      addMore: "Add More",
    },
  },
};
