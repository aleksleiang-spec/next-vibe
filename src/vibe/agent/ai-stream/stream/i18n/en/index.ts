// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../../models/i18n/en";

export const translations = {
  guestTerms: {
    before: "By sending a message, you agree to the",
    link: "Terms of Service",
    after: ".",
  },
  category: "Agent",
  tags: {
    streaming: "Streaming",
    chat: "Chat",
    ai: "AI",
  },

  run: {
    task: {
      name: "AI Heartbeat",
      description:
        "Background AI agent that checks system health, works through tasks, and contacts the human when needed",
    },
    post: {
      title: "Run AI Agent",
      titleShort: "Run Agent",
      dynamicTitle: "AI Run{{suffix}}: {{prompt}}",
      description:
        "Delegate a task to a specialist AI agent and return its response. To create or edit AI skills/personas, always delegate to skill='skill-creator' - never attempt it yourself. Pass skill + prompt; the agent handles everything else. Credits consumed based on model.",
      container: {
        title: "AI Agent Run",
        description: "Configure pre-calls and prompt for headless AI execution",
      },
      fields: {
        favoriteId: {
          label: "Favorite ID",
          description:
            "Slug of a saved favorite (e.g. 'thea-cheap'). Not a skill slug — use skill field for that. Loads skill, model, and tool config in one shot. Priority when multiple set: model > favoriteId > skill.",
          placeholder: "thea-cheap",
        },
        model: {
          label: "Model (CLI only)",
          description:
            "Override the LLM directly. CLI only — other platforms use favoriteId or skill instead. Fast: claude-haiku-4.5, gemini-2.5-flash. Balanced: claude-sonnet-4.6, gpt-5. Powerful: claude-opus-4.7. Free: qwen3_235b-free.",
        },
        skill: {
          label: "Skill",
          description:
            "Skill slug (e.g. 'thea', 'thea__cheap-smart'). Not a favorite slug — use favoriteId for that. Defines the AI persona and system prompt. Use 'skill-creator' to create/edit skills.",
          placeholder: "default",
        },
        prompt: {
          label: "Prompt",
          description:
            "The main instruction or question for the AI. Be specific - the AI will use preCalls results as context if provided.",
          placeholder: "Enter your prompt...",
        },
        instructions: {
          label: "Extra System Instructions",
          description:
            "Optional extra instructions appended to the system prompt. Use to constrain format, tone, or output length (e.g. 'Be concise. JSON only.').",
          placeholder: "Be concise. One paragraph max.",
        },
        preCalls: {
          label: "Pre-Calls",
          description:
            "Tool calls to execute before the prompt. Results are injected as context. Use tool-help to discover available tools and their args.",
          routeId: {
            label: "Tool ID",
            description:
              "Alias or full tool name to call (e.g. 'web-search', 'agent_skills_GET'). Use tool-help to discover tools.",
            placeholder: "web-search",
          },
          args: {
            label: "Arguments",
            description:
              'Flat key-value args for the tool - merge urlPathParams and body fields into one object (e.g. {"query": "latest news", "maxResults": 5}).',
          },
        },
        availableTools: {
          label: "Allowed to Execute",
          description:
            "Tools allowed to execute for this run. [] = text only: no tools, the model just writes (use it for drafting). Array = restrict execution to these tools (plus any pinned tools). Omit or null to use the skill or favorite's tools.",
          toolId: {
            label: "Tool ID",
            description:
              "Tool alias or full name (e.g. 'execute-tool', 'tool-help', 'web-search')",
          },
          requiresConfirmation: {
            label: "Requires Confirmation",
            description: "Pause for user confirmation before running this tool",
          },
        },
        pinnedTools: {
          label: "In Context (model sees these)",
          description:
            "Tools always loaded into model context. Array = load these exact tools into context (always callable). Omit or null to use the skill or favorite's defaults, or the listed availableTools when restricted.",
          toolId: {
            label: "Tool ID",
            description: "Tool alias or full name to load into context",
          },
          requiresConfirmation: {
            label: "Requires Confirmation",
            description:
              "Whether this tool requires user confirmation before execution",
          },
        },
        maxTurns: {
          label: "Max Turns",
          description:
            "Maximum model steps for this run. Leave blank to use the limit in Chat Settings.",
        },
        appendThreadId: {
          label: "Thread ID (continue)",
          description:
            "UUID of an existing thread to continue. The new message is appended to that conversation. Omit to start a fresh thread.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        rootFolderId: {
          label: "Storage Folder",
          description:
            "Where to store the thread. Background = all automated runs (Dreamer, Autopilot, scheduled tasks). Private = your folder. Shared = team. Incognito = no storage.",
          placeholder: "background",
          options: {
            background: "Background",
            private: "Private",
            shared: "Shared",
            public: "Public",
            incognito: "Incognito (no storage)",
          },
        },
        subFolderId: {
          label: "Sub-folder ID",
          description:
            "Optional UUID of a sub-folder within the root folder. For manual organisation only - do NOT pass this when calling ai-run programmatically or from AI tools. Leave empty in all automated/agent contexts.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        excludeMemories: {
          label: "Exclude Memories",
          description:
            "Skip injecting stored memories into context. Use for public bots or isolated tasks. Default: false.",
        },
      },
      response: {
        text: "The AI's response text (think-tags stripped). Null if the model produced no output.",
        promptTokens: "Prompt tokens consumed (input cost)",
        completionTokens: "Completion tokens generated (output cost)",
        creditCost: "Credits charged for this run. Null for incognito runs.",
        threadId:
          "Thread UUID where the run was stored. Null if rootFolderId was 'incognito'. Use this to continue the conversation via appendThreadId.",
        lastAiMessageId:
          "UUID of the final assistant message. Useful for branching or referencing the response.",
        threadTitle: "Auto-generated title for this thread",
        threadCreatedAt: "Thread creation timestamp (ISO 8601)",
        preCallResults: {
          title: "Pre-call Results",
          routeId: "Tool that was called",
          succeeded: "Whether the call succeeded",
          errorMessage: "Error message if the call failed",
        },
      },
      errors: {
        validation: {
          title: "Validation Error",
          description: "Invalid parameters provided",
        },
        unauthorized: {
          title: "Unauthorized",
          description: "Authentication required",
        },
        forbidden: {
          title: "Forbidden",
          description: "Access denied",
        },
        notFound: {
          title: "Not Found",
          description: "Route or resource not found",
        },
        internal: {
          title: "Server Error",
          description: "Internal server error during AI run",
        },
        network: {
          title: "Network Error",
          description: "Network error during AI run",
        },
        unknown: {
          title: "Unknown Error",
          description: "An unexpected error occurred",
        },
        unsaved: {
          title: "Unsaved Changes",
          description: "Unsaved changes conflict",
        },
        conflict: {
          title: "Conflict",
          description: "Data conflict occurred",
        },
      },
      requireFavOrSkill:
        "Provide at least one of: favoriteId, skill, or model (CLI only). Cannot run without a resolvable model and skill.",
      skillNotFound:
        "Skill '{{skill}}' not found. If this is a favorite slug (e.g. 'thea-cheap'), use --favoriteId instead of --skill.",
      success: {
        title: "AI Run Complete",
        description: "The AI agent completed successfully",
      },
      backButton: {
        label: "Back",
      },
    },
  },
  route: {
    debug: {
      userObject: "AI Stream Route: User object",
      extracted: "AI Stream Route: Extracted values",
    },
    errors: {
      invalidJson: "Invalid JSON in request body",
      invalidRequestData: "Invalid request data ({{issue}})",
      nativeAgentLocalOnly:
        "{{model}} runs only on this machine, in a regular chat. It is not available in incognito or over a remote connection.",
      nativeAgentQuotaExhausted:
        "{{model}} runs on your own subscription, and its limit is used up until {{resetsAt}}. Pick another model or wait for the reset.",
      modelAdminOnly:
        "{{model}} is not available on your account. Pick another model.",
      threadPostForbidden:
        "No posting rights in this thread. Start a new chat to keep going.",
      fileTypeNotAllowed: "File type not allowed: {{fileType}}",
      uncensoredApiKeyMissing: "Uncensored.ai API key not configured",
      openrouterApiKeyMissing: "OpenRouter API key not configured",
      streamCreationFailed:
        "Failed to connect to the AI service. Please try again.",
      unknownError: "An error occurred",
      creditValidationFailed: "Failed to validate credit balance",
      noIdentifier: "No user or lead identifier provided",
      insufficientCredits:
        "Not enough credits: this request costs {{cost}}, your balance is {{balance}}. Top up or pick a cheaper model.",
      noResponseBody: "No response body received from stream",
      authenticationRequired:
        "Please log in to use persistent folders. Use incognito mode for anonymous chats.",
    },
  },
  post: {
    title: "AI Stream Chat",
    titleShort: "AI Chat",
    description:
      "Stream AI-powered chat responses using any chat model (Claude, GPT, Gemini, Llama, and more). Supports text, voice, file attachments, and agentic tool use.",
    form: {
      title: "AI Chat Configuration",
      description: "Configure AI chat parameters and messages",
    },
    operation: {
      label: "Operation",
      description: "Type of message operation to perform",
      options: {
        send: "Send Message",
        retry: "Retry Message",
        edit: "Edit Message",
        answerAsAi: "Answer as AI",
      },
    },
    rootFolderId: {
      label: "Root Folder",
      description: "Root folder context for the message",
      options: {
        private: "Private",
        shared: "Shared",
        public: "Public",
        incognito: "Incognito (no storage)",
        background: "Background",
      },
    },
    subFolderId: {
      label: "Subfolder",
      description: "Optional subfolder within the root folder",
    },
    threadId: {
      label: "Thread ID",
      description:
        "UUID of the thread to send this message to. Must be a valid UUID - create a thread first if you don't have one.",
    },
    userMessageId: {
      label: "User Message ID",
      description: "Client-generated user message ID",
    },
    parentMessageId: {
      label: "Parent Message ID",
      description: "Parent message ID for branching/threading",
    },
    leafMessageId: {
      label: "Leaf Message ID",
      description:
        "Current branch leaf message ID - tracks active branch without relying on URL",
    },
    incognitoThreadTitle: {
      label: "Incognito Thread Title",
      description:
        "Current title of the incognito thread - sent by the client because incognito threads have no server row",
    },
    incognitoThreadDescription: {
      label: "Incognito Thread Description",
      description: "Current description of the incognito thread",
    },
    messageHistory: {
      label: "Message History",
      description: "Optional message history for incognito mode",
      item: {
        title: "Message",
        description: "Chat message in history",
        role: {
          label: "Role",
        },
        content: {
          label: "Content",
        },
        metadata: {
          toolCall: {
            toolName: {
              label: "Tool Name",
            },
            args: {
              label: "Tool Arguments",
            },
            result: {
              label: "Tool Result",
            },
            error: {
              label: "Tool Error",
            },
            executionTime: {
              label: "Execution Time (ms)",
            },
            creditsUsed: {
              label: "Credits Used",
            },
          },
        },
      },
    },
    content: {
      label: "Message Content",
      description: "Content of the message to send",
      placeholder: "Enter your message...",
    },
    role: {
      label: "Role",
      description: "Role of the message sender",
      options: {
        user: "User",
        assistant: "Assistant",
        system: "System",
        tool: "Tool",
        error: "Error",
      },
    },
    model: {
      label: "Model",
      description: "AI model to use for generation",
    },
    skill: {
      label: "Skill",
      description:
        'Skill id or slug from the skills list (optionally slug__variant). Omit or use "default" for none. Unknown ids fall back to the default.',
    },
    systemPrompt: {
      label: "System Prompt",
      description: "Optional system instructions",
      placeholder: "Enter system prompt...",
      now: "now",
      minutesAgo: "{{minutes}}m ago",
      hoursAgo: "{{hours}}h ago",
      daysAgo: "{{days}}d ago",
    },
    enableSearch: {
      label: "Enable Web Search",
      description: "Allow AI to search the web for current information",
    },
    timezone: {
      label: "Timezone",
      description: "User timezone for cache-stable timestamps",
    },
    imageSize: {
      label: "Image Size",
      description:
        "Size of the generated image (e.g. square, landscape, portrait)",
    },
    imageQuality: {
      label: "Image Quality",
      description: "Quality setting for the generated image (standard or hd)",
    },
    musicDuration: {
      label: "Music Duration",
      description: "Duration of the generated audio clip",
    },
    favoriteConfig: {
      label: "Favorite Config",
      description:
        "Active favorite's full configuration - model selections, tool config, context settings. null = no favorite active, use skill/system defaults.",
    },
    enabledToolIds: {
      label: "Enabled Tool IDs",
      description: "List of AI tool IDs to enable for this conversation",
    },
    toolConfirmation: {
      label: "Tool Confirmation",
      description: "Tool confirmation response from user",
      success: "Tool confirmation processed successfully",
      messageId: {
        label: "Message ID",
        description: "ID of the message containing the tool call",
      },
      confirmed: {
        label: "Confirmed",
        description: "Whether the user confirmed the tool execution",
      },
      updatedArgs: {
        label: "Updated Arguments",
        description: "Optional updated arguments for the tool call",
      },
      errors: {
        messageNotFound: "Tool message not found",
        toolCallMissing: "ToolCall metadata missing",
        toolNotFound: "Tool not found",
      },
    },
    resumeToken: {
      label: "Resume Token",
      description: "Token for resuming interrupted streams",
    },
    voiceMode: {
      language: "Spoken language",
      label: "Voice Mode",
      description: "Configuration for voice-based interaction",
      enabled: {
        label: "Enable Voice Mode",
        description: "Enable voice-based interaction with text-to-speech",
      },
      voice: {
        label: "Voice",
        description:
          'Select voice type for text-to-speech. Pass "voices.MALE" for a male voice or "voices.FEMALE" (default) for a female voice.',
        male: "Male Voice",
        female: "Female Voice",
      },
    },
    audioInput: {
      language: "Transcription language",
      title: "Audio Input",
      description: "Upload audio file for voice-to-voice mode",
      file: {
        label: "Audio File",
        description: "Audio file to transcribe and process",
      },
    },
    attachments: {
      label: "File Attachments",
      description: "Files attached to the message (images, documents, etc.)",
    },
    executionContext: {
      label: "Execution Context",
      description:
        "How this stream is executed: local, remote relay, or inference-provider. Normal chat requests use local (default).",
    },
    response: {
      title: "Stream Response",
      description: "AI-generated streaming response",
      success: "Stream completed successfully",
      messageId: "Message ID",
      threadId: "Thread ID",
      totalTokens: "Total tokens used",
      finishReason: "Completion reason",
      lastAiMessageContent: "Final AI message content",
      lastGeneratedMediaUrl: "Generated media URL",
      totalCreditsDeducted: "Credits deducted",
    },
    errors: {
      unauthorized: {
        title: "Unauthorized",
        description: "Authentication required for AI streaming",
      },
      validation: {
        title: "Validation Error",
        description: "Invalid request parameters provided",
      },
      server: {
        title: "Server Error",
        description: "Internal server error occurred",
      },
      unknown: {
        title: "Unknown Error",
        description: "An unknown error occurred",
      },
      network: {
        title: "Network Error",
        description: "Network error occurred while streaming",
      },
      serviceUnavailable: {
        title: "Remote instance unavailable",
        description:
          "The connected instance this thread depends on could not be reached",
      },
      forbidden: {
        title: "Forbidden",
        description: "Access to AI streaming is forbidden",
      },
      notFound: {
        title: "Not Found",
        description: "AI streaming endpoint not found",
      },
      unsavedChanges: {
        title: "Unsaved Changes",
        description: "There are unsaved changes that need to be saved first",
      },
      conflict: {
        title: "Conflict",
        description: "Data conflict occurred during streaming",
      },
    },
    success: {
      title: "Success",
      description: "AI stream generated successfully",
    },
  },
  enums: {
    role: {
      user: "User",
      assistant: "Assistant",
      system: "System",
    },
  },
  streamingErrors: {
    aiStream: {
      error: {
        apiKey: {
          missing: "OpenAI API key is missing",
          invalid: "OpenAI API key is invalid",
        },
        configuration: "AI streaming configuration error",
        processing: "Error processing AI stream",
      },
    },
  },
  debugView: {
    systemPromptTitle: "System Prompt",
    copied: "Copied!",
  },
  errorTypes: {
    streamError: "Stream Error",
  },
  errorThread: {
    title: "Error",
  },
  error: {
    title: "Stream Error",
  },
  info: {
    streamInterrupted:
      "Generation was stopped. Partial response has been saved.",
    repetitionLoop:
      "Stopped: the model got stuck repeating itself. The answer up to the loop is saved.",
    billingFailed:
      "Stopped: we couldn't charge credits for this reply. Nothing was lost - send your message again in a moment.",
    budgetExceeded:
      "Stopped: this background task reached its credit cap. Raise the cap in Task Budget Caps to let it continue.",
    taskWatchdog:
      "Stopped: the task watchdog ended this run because it exceeded its time, turn or tool-call limit.",
    turnOutputLimit:
      "The model reached its response limit. Continue to pick up where it stopped.",
    turnStepLimit:
      "The AI paused after {{steps}} steps. Type “continue” to pick up where it left off.",
    raiseTurnStepLimit: "Raise the step limit in Chat Settings",
    turnCreditLimit:
      "The AI paused after spending {{used}} credits on this answer (limit: {{limit}}). Type “continue” to pick up where it left off.",
    raiseTurnCreditLimit: "Change the credit limit in Chat Settings",
    repeatedToolCall:
      "The AI paused: it ran “{{tool}}” {{count}} times with the same input and got the same result. Type “continue” to let it try another way, or tell it what to do.",
  },
  errors: {
    toolExecutionError: "A tool failed to execute properly. Please try again.",
    toolExecutionErrorDetail: "Tool error: {{error}}",
    toolExecutionFailed: "Tool execution failed. Please try again.",
    toolDisabledByUser:
      "This tool has been disabled by the user. Do not attempt to call it again.",
    userDeclinedTool: "Tool execution was cancelled.",
    streamError: "The AI response failed to complete. Please try again.",
    pendingToolCall:
      "A tool is still running in the background. Please wait for it to complete before continuing.",
    streamProcessingError:
      "Failed to process the AI response. Please try again.",
    timeout: "The AI stopped responding. Try again.",
    providerFirstTokenTimeout:
      "{{model}} is taking too long to respond right now. Try again or pick another model.",
    providerStallTimeout:
      "{{model}} stopped responding. Try again or pick another model.",
    providerStallTimeoutPartial:
      "{{model}} stopped mid-answer. The partial answer is saved: continue it, try again or pick another model.",
    noResponse: "The AI did not generate a response. Please try again.",
    creditBudgetReached:
      "Out of credits. The reply stopped where your balance ran out. Top up to keep going.",
    emptyAnswer:
      "The model ended without writing an answer. You paid only what the provider charged, no platform fee. Try again or pick another model.",
    outputLimitBeforeAnswer:
      "The model reached its output limit before writing an answer. There is no platform fee on the model’s usage. Try a shorter prompt or choose another model.",
    outputLimitBeforeAnswerBilled:
      "The model used its output limit before writing an answer. This turn used credits. Try a shorter prompt or switch models.",
    emptyAnswerFree:
      "The model ended without writing an answer. You were not charged. Try again or pick another model.",
    outputLimitBeforeAnswerFree:
      "The model hit its output limit before writing an answer. You were not charged. Try a shorter prompt or pick another model.",
    contentFiltered:
      "This response was blocked by the provider's content filter. Try a different model.",
    contextTooLong:
      "Too long for this model's context window. Shorten your message, start a new chat, or pick a model with a larger context window.",
    providerRequestTooLarge:
      "The request is too large for this provider. Shorten the conversation, remove large attachments, or switch models.",
    providerInvalidImage:
      "This model could not read an image in this chat. Re-upload the image as a JPEG or PNG, or start a new chat.",
    imageTooLarge:
      "This image exceeds the model’s size limit. Send a smaller image and try again.",
    malformedToolCall:
      "The model sent a broken tool call, so it was not run. Press Continue and it will try again.",
    providerBusy:
      "This model is overloaded right now. Retry in a few seconds or pick another model.",
    modelRetired:
      "{{model}} has been retired. Choose another model to continue.",
    modelUnavailable:
      "The selected AI model is currently unavailable. Please try a different model.",
    providerCreditsUnavailable:
      "This model's provider has run out of API credits. Choose another model to continue.",
    rateLimitExceeded: "Too many requests. Please wait a moment and try again.",
    insufficientCredits: "Not enough credits to complete this request.",
    balanceStoppedBeforeAnswer:
      "Credits ran out before the answer. Writing it needs {{cost}} credits, you have {{balance}}. Top up or pick a cheaper model, then send again.",
    connectionFailed:
      "Failed to connect to the AI service. Please check your connection and try again.",
    upstreamConnectionClosed:
      "The connection to the AI provider dropped mid-response. Try again or choose another model.",
    invalidRequest: "Invalid request. Please check your input and try again.",
    compactingStreamError:
      "Context limit reached - your conversation is too long for automatic compacting. Try branching from an earlier message, switching to a model with a larger context window, or adjusting the context window in your favorite settings.",
    compactingStreamErrorExpensive:
      "Context limit reached ({{tokens}} tokens). Expanding the context window is possible but may be expensive. Try branching from an earlier message or switching models first.",
    compactingException:
      "Failed to compact conversation history. Try branching from an earlier point in the conversation or switching to a different model.",
    compactingRebuildFailed:
      "Failed to rebuild conversation after compacting. Try branching from an earlier message.",
    unexpectedError:
      "An unexpected error occurred: {{error}}. Please try again.",
  },
  modelRetiredNotice:
    "{{model}} has been retired. Its replacement is {{successor}}. Your chat history is still here.",
  headless: {
    errors: {
      // Thrown when runHeadlessAiStream() is called without a resolvable model+skill.
      // Either pass model+skill directly, or pass favoriteId pointing to a favorite
      // that has a MANUAL or FILTERS modelSelection (not SKILL_BASED with no skill).
      missingModelOrSkill:
        "model or skill required - pass one directly or provide a favoriteId with a resolvable model selection",
      favoriteNotFound: "Favorite not found or does not belong to this user",
      ambiguousModel:
        "Provide EITHER an explicit model or a favorite/skill - not both",
    },
  },
  providers: {
    uncensoredHandler: {
      errors: {
        apiError: "Uncensored.ai API error ({{status}}): {{errorText}}",
      },
    },
  },
  onboarding: {
    signin: {
      title: "Keep your setup",
      subtitle: "Sign in once. Everything you build here follows you.",
      benefits: {
        sync: {
          title: "Synced across devices",
          body: "Your companion, specialists, and chats on every device you use.",
        },
        keep: {
          title: "Never lose your work",
          body: "Guest setup lives only in this browser. Sign in and it stays.",
        },
        private: {
          title: "Private by default",
          body: "You control your data and your filtering level. Always.",
        },
      },
      cta: "Sign in or create account",
      continueAsGuest: "Continue as guest",
      note: "You can sign in later from the menu anytime.",
    },
    setup: {
      title: "Set up your AI",
      subtitle:
        "Pick who you talk to. Add specialists if you want. Change anything later.",
      arrivalTitle: "Start with {{skill}}",
      arrivalSubtitle:
        "{{skill}} answers this chat. Your companion handles everything else.",
      arrivalLabel: "Your skill",
      arrivalBadge: "Included",
      companionLabel: "Your companion",
      specialistsLabel: "Add specialists",
      optional: "optional",
      start: "Start chatting",
      saving: "Setting up...",
      failed: "Couldn't save your setup. Check your connection and try again.",
      retry: "Try again",
      noProviderAvailable:
        "No AI provider configured. Add OPENROUTER_API_KEY or enable Claude Code (CLAUDE_CODE_ENABLED=true) to continue.",
    },
    usecases: {
      coding: "Coding & Tech",
      research: "Research & Analysis",
      writing: "Writing & Editing",
      business: "Business & Strategy",
      creative: "Creative & Stories",
      learning: "Learning & Study",
      health: "Health & Career",
      controversial: "Free Thinking",
      roleplay: "Roleplay & Characters",
    },
  },
  mediaCompatibility: {
    attachmentBridge:
      "{{model}} can work with a text description of these attachments. Switch models to use the original files.",
    attachmentUnsupported: "{{model}} can’t open these attachments.",
    imageTool:
      "{{model}} can create images through the image tool. You can also switch to an image model.",
    imageUnsupported:
      "{{model}} can’t create images here. Use an image model to keep going.",
    switchModel: "Switch to {{model}}",
    openImageGenerator: "Open the image generator",
    providerMediaUnsupported:
      "The provider couldn’t send the attachments to this model. Switch models to try again.",
  },
  input: {
    placeholder: "Send a message...",
    imagePlaceholder: "Describe an image to generate...",
    audioPlaceholder: "Describe audio or music to generate...",
    noPermission: "You don't have permission to post here",
    signInToPost: {
      title: "Free account to post",
      description:
        "Anyone can read the public threads. Starting one or replying takes a free account, and you land right back here.",
    },
    noCredits: {
      title: "No credits left",
      addCredits: "Add credits",
      description: "Your balance is empty. Top up to keep chatting.",
    },
    creditsLoadFailed: {
      title: "Couldn't load your balance.",
      retry: "Retry",
    },
    insufficientCredits: {
      title: "Not enough credits (need {{cost}}, have {{balance}})",
      description: "Top up or pick a cheaper model.",
    },
    noModel: {
      title: "No model selected",
      description:
        "Pick a model first. None listed? Check your provider API keys.",
    },
    keyboardShortcuts: {
      enter: "Enter",
      toSend: "to send",
      shiftEnter: "Shift+Enter",
      forNewLine: "for new line",
      ctrlV: "Ctrl+V",
      orPasteFiles: "or paste files",
    },
    speechInput: {
      transcribing: "Transcribing...",
    },
    attachments: {
      uploadFile: "Attach files",
      attachedFiles: "Attached Files",
      addMore: "Add More",
      unreadable:
        "Your browser couldn't read an attachment. Remove it and select the file again.",
    },
  },
  outOfCredits: {
    dismiss: "Dismiss",
    dailyLimit: {
      title: "Free limit for today reached",
      requestTitle: "This message exceeds today's free limit",
      whyRequest:
        "This message needs about {{required}} credits. You can use {{remaining}} free credits right now.",
      whyCaller: "Free credits have a daily limit per device and network.",
      whyPool:
        "Free credits share one daily limit across all visitors, and today's is used up.",
      whyNewcomers:
        "Today's free pool is almost used up. What is left goes to first-time visitors.",
      kept: "Your {{balance}} free credits stay yours and work again at {{time}} ({{relative}}).",
      keptNoBalance:
        "Your free credits stay yours and work again at {{time}} ({{relative}}).",
      lighterFits: "Today's limit still has room for {{model}}.",
      pickLighter: "Pick a lighter model",
      guestPlan:
        "Can't wait? Plans need a free account. Paid credits work right away.",
    },
    inFlight: {
      title: "A reply is still running",
      description:
        "Your free credits are covering it. Let it finish, then send again.",
    },
    guest: {
      title: "Out of free credits",
      description:
        "Free account: {{signedIn}} credits every month, {{max}} with the newsletter. You land right back in this chat.",
      privacy:
        "Email only for login. No phone, no card, no third-party trackers.",
      signUp: "Sign up free",
      haveAccount: "Have an account?",
      logIn: "Log in",
    },
    member: {
      title: "You're out of credits",
      shortTitle: "Not enough credits for this message",
      shortDescription:
        "You have {{balance}} credits. Long chats cost more per message: start a new chat or pick a cheaper model. Or top up:",
      description:
        "Free credits refill on {{date}}. Or pick a plan and keep going now:",
      subscriberDescription:
        "Plan credits renew on {{date}}. Need more before then? Top up or move up a plan:",
      orTopUp: "Or skip the wait:",
      newsletter: {
        title: "+{{bonus}} free credits every month",
        consent:
          "Join the newsletter with {{email}}: product news and new models, unsubscribe anytime. We'll email a confirm link first.",
        claim: "Join for +{{bonus}}/month",
        claiming: "Sending...",
        pending:
          "Check {{email}} and click the confirm link to unlock +{{bonus}} credits/month.",
      },
    },
  },
  imageGen: {
    sizeSquare: "Square (1024×1024)",
    sizeLandscape: "Landscape (1792×1024)",
    sizePortrait: "Portrait (1024×1792)",
    qualityStandard: "Standard",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "Short (~8s)",
    durationMedium: "Medium (~15s)",
    durationLong: "Long (~30s)",
  },
  voiceMode: {
    unconfiguredTitle: "Voice Not Configured",
    unconfiguredDescription: "Text-to-speech is not available for this skill.",
    callMode: "Call mode",
    callModeDescription: "AI will respond with voice",
    tapToRecord: "Tap to record",
    recording: {
      paused: "Paused",
      resume: "Resume",
      pause: "Pause",
    },
    callOverlay: {
      listening: "Listening...",
    },
    actions: {
      cancel: "Cancel",
      toInput: "To Input",
      sendVoice: "Send Voice",
      retry: "Retry",
      download: "Download Audio",
      downloadHint:
        "Download the file and attach it to your next message instead.",
    },
  },
  actions: {
    cancellingGeneration: "Cancelling...",
    stopGeneration: "Stop",
    sendMessage: "Send",
    openThread: "Open thread",
  },
  toolsButton: {
    title: "AI Tools",
    tools: "Tools",
  },
  config: {
    folders: {
      private: "Private",
      shared: "Shared",
      public: "Public",
      background: "Background",
      incognito: "Incognito",
      remote: "Remote",
    },
  },
  models: { names: modelTranslations.names },
};
