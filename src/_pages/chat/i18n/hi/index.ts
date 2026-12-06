import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  components: {
    sidebar: {
      login: "लॉग इन",
      logout: "लॉग आउट",
    },
  },
  common: {
    newChat: "नया थ्रेड",
    newPrivateChat: "प्राइवेट थ्रेड",
    newSharedChat: "शेयर्ड थ्रेड",
    newPublicChat: "पब्लिक थ्रेड",
    newIncognitoChat: "इनकॉग्निटो थ्रेड",
    newPrivateFolder: "नया प्राइवेट फ़ोल्डर",
    newSharedFolder: "नया शेयर्ड फ़ोल्डर",
    newPublicFolder: "नया पब्लिक फ़ोल्डर",
    newIncognitoFolder: "नया इनकॉग्निटो फ़ोल्डर",
    createNewPrivateFolder: "नया प्राइवेट फ़ोल्डर बनाएँ",
    createNewSharedFolder: "नया शेयर्ड फ़ोल्डर बनाएँ",
    createNewPublicFolder: "नया पब्लिक फ़ोल्डर बनाएँ",
    createNewIncognitoFolder: "नया इनकॉग्निटो फ़ोल्डर बनाएँ",
    privateChats: "प्राइवेट थ्रेड",
    sharedChats: "शेयर्ड थ्रेड",
    publicChats: "पब्लिक 1A थ्रेड",
    incognitoChats: "इनकॉग्निटो थ्रेड",
    cronChats: "बैकग्राउंड थ्रेड",
    backgroundChats: "बैकग्राउंड",
    remoteChats: "रिमोट",
    search: "सर्च",
    delete: "हटाएँ",
    cancel: "रद्द करें",
    save: "सेव करें",
    send: "भेजें",
    sending: "भेजा जा रहा है...",
    edit: "एडिट करें",
    settings: "सेटिंग्स",
    toggleSidebar: "साइडबार खोलें/बंद करें",
    lightMode: "लाइट मोड",
    darkMode: "डार्क मोड",
    searchPlaceholder: "सर्च करें...",
    searchThreadsPlaceholder: "थ्रेड सर्च करें...",
    searchResults: "सर्च नतीजे ({{count}})",
    noChatsFound: "कोई चैट नहीं मिली",
    noThreadsFound: "कोई थ्रेड नहीं मिला",
    enableTTSAutoplay: "TTS ऑटोप्ले चालू करें",
    disableTTSAutoplay: "TTS ऑटोप्ले बंद करें",
    closeSidebar: "साइडबार बंद करें",
    close: "बंद करें",
    showMore: "और दिखाएँ",
    showLess: "कम दिखाएँ",
    viewFullThread: "पूरा थ्रेड देखें",
    viewAllThreads: "सभी थ्रेड देखें",
    backToChat: "चैट पर वापस",
    language: "भाषा",
    loginRequired:
      "सेव रहने वाले फ़ोल्डर के लिए लॉग इन करें। बिना पहचान के चैट के लिए इनकॉग्निटो मोड इस्तेमाल करें।",

    // Copy Button
    copyButton: {
      copyToClipboard: "क्लिपबोर्ड पर कॉपी करें",
      copied: "कॉपी हो गया!",
      copyAsMarkdown: "Markdown के रूप में कॉपी करें",
      copyAsText: "टेक्स्ट के रूप में कॉपी करें",
    },

    // Assistant Message Actions
    assistantMessageActions: {
      stopAudio: "ऑडियो रोकें",
      playAudio: "ऑडियो चलाएँ (+{{cost}} क्रेडिट)",
      cancelLoading: "लोडिंग रद्द करें",
      answerAsAI: "AI मॉडल से जवाब दिलवाएँ",
      deleteMessage: "मैसेज हटाएँ",
      actualCostUsed: "इस मैसेज पर असल में लगे क्रेडिट",
      tokensUsed: "कुल इस्तेमाल हुए टोकन",
      credits: "क्रेडिट",
      tokens: "टोकन",
    },

    // User Message Actions
    userMessageActions: {
      branch: "यहाँ से बातचीत की नई ब्रांच बनाएँ",
      retry: "दूसरे मॉडल/स्किल से फिर कोशिश करें",
      deleteMessage: "मैसेज हटाएँ",
    },

    // View Mode Toggle
    viewModeToggle: {
      linearView: "लीनियर व्यू (ChatGPT स्टाइल)",
      threadedView: "थ्रेडेड व्यू (Reddit/Discord स्टाइल)",
      flatView: "फ़्लैट व्यू (4chan स्टाइल)",
      debugView: "डीबग व्यू (सिस्टम प्रॉम्प्ट के साथ)",
    },

    // Search Modal
    searchModal: {
      searchAndCreate: "सर्च करें और बनाएँ",
      newChat: "नई चैट",
      searchThreadsPlaceholder: "थ्रेड सर्च करें...",
      noThreadsFound: "कोई थ्रेड नहीं मिला",
    },

    // Selector
    selector: {
      country: "देश",
      language: "भाषा",
    },
  },

  aiTools: {
    modal: {
      title: "AI टूल",
      description:
        "आम तौर पर आपको टूल संभालने की ज़रूरत नहीं होती। हेल्प चालू हो तो AI ज़रूरत पड़ने पर कोई भी टूल कॉल कर सकता है। टूल यहाँ तभी पिन करें जब आप उन्हें हमेशा कॉन्टेक्स्ट में रखना चाहें।",
      searchPlaceholder: "टूल सर्च करें...",
      loading: "टूल लोड हो रहे हैं...",
      noToolsFound: "आपकी सर्च से कोई टूल मेल नहीं खाता",
      noToolsAvailable: "कोई AI टूल उपलब्ध नहीं",
      expandAll: "सब खोलें",
      collapseAll: "सब समेटें",
      selectAll: "सब चुनें",
      deselectAll: "कोई नहीं चुनें",
      enableAll: "सब चालू करें",
      resetToDefault: "डिफ़ॉल्ट पर लौटें",
      stats: "{{total}} में से {{enabled}} टूल पिन हैं",
      aliases: "उपनाम",
      requireConfirmation: "इस्तेमाल से पहले पुष्टि माँगें",
      activeLabel: "पिन",
      enabledLabel: "अनुमति",
      totalLabel: "कुल",
      activeTooltip:
        "पिन किए गए टूल हमेशा कॉन्टेक्स्ट में रहते हैं। AI इन्हें हर टर्न में देखता है",
      enabledTooltip: "हेल्प चालू हो तो अनुमति वाले टूल ज़रूरत पड़ने पर कॉल किए जा सकते हैं",
      legendActive: "हमेशा कॉन्टेक्स्ट में (पिन)",
      legendConfirm: "चलाने से पहले पूछता है",
      activeOn: "पिन: हमेशा कॉन्टेक्स्ट में। अनपिन करने के लिए क्लिक करें",
      activeOff:
        "पिन नहीं: AI फिर भी ज़रूरत पर कॉल कर सकता है। पिन करने के लिए क्लिक करें",
      confirmOn: "पुष्टि माँगता है। बंद करने के लिए क्लिक करें",
      confirmOff: "अपने आप चलता है। पुष्टि ज़रूरी करने के लिए क्लिक करें",
    },
  },

  confirmations: {
    deleteMessage: "क्या आप सच में यह मैसेज हटाना चाहते हैं?",
  },

  iconSelector: {
    tabs: {
      library: "आइकन लाइब्रेरी",
      emoji: "Unicode/इमोजी",
    },
    emojiTab: {
      label: "इमोजी या unicode कैरेक्टर डालें",
      placeholder: "🤖 या कोई भी टेक्स्ट",
      apply: "लागू करें",
      currentIcon: "मौजूदा आइकन:",
      commonEmojis: "आम इमोजी:",
    },
  },

  createSkill: {
    title: "अपनी स्किल बनाएँ",
    description: "अपनी पसंद की पर्सनैलिटी, जानकारी और बर्ताव वाली AI स्किल खुद बनाएँ।",
    icon: "आइकन",
    name: "नाम",
    namePlaceholder: "जैसे Code Reviewer",
    descriptionLabel: "विवरण",
    descriptionPlaceholder: "यह स्किल क्या करती है, छोटे में बताएँ",
    category: "कैटेगरी",
    selectCategory: "कैटेगरी चुनें",
    systemPrompt: "सिस्टम प्रॉम्प्ट",
    systemPromptPlaceholder:
      "बताएँ कि यह स्किल कैसे बर्ताव करे। इसकी पर्सनैलिटी, जानकारी और जवाब देने का तरीका साफ़ लिखें।",
    voice: "वॉइस",
    voicePlaceholder: "टेक्स्ट-टू-स्पीच के लिए वॉइस चुनें",
    create: "स्किल बनाएँ",
    creating: "बन रही है...",
    charCount: "{{current}} / {{max}}",
    errors: {
      nameRequired: "नाम डालें",
      descriptionRequired: "विवरण डालें",
      systemPromptRequired: "सिस्टम प्रॉम्प्ट डालें",
      createFailed: "स्किल नहीं बन पाई। फिर से कोशिश करें।",
    },
  },

  voice: {
    male: "पुरुष",
    female: "महिला",
  },

  editSkill: {
    title: "अपनी स्किल के रूप में एडिट करें",
    description: "इस स्किल के आधार पर अपनी स्किल बनाएँ। आप कोई भी सेटिंग बदल सकते हैं।",
    loginRequired:
      "अपनी स्किल बनाने और एडिट करने के लिए लॉग इन करें। आपकी स्किल आपके अकाउंट में सेव होती हैं।",
    name: "नाम",
    namePlaceholder: "आपकी स्किल का नाम",
    descriptionLabel: "विवरण",
    descriptionPlaceholder: "यह स्किल क्या करती है?",
    category: "कैटेगरी",
    icon: "आइकन",
    voice: "वॉइस",
    voicePlaceholder: "वॉइस चुनें",
    preferredModel: "पसंदीदा मॉडल",
    preferredModelPlaceholder: "पसंदीदा मॉडल (वैकल्पिक)",
    systemPrompt: "सिस्टम प्रॉम्प्ट",
    systemPromptPlaceholder: "स्किल का बर्ताव तय करें...",
    save: "अपनी स्किल के रूप में सेव करें",
    saveAsCopy: "कॉपी के रूप में सेव करें",
    saving: "बन रही है...",
    cancel: "रद्द करें",
    login: "एडिट के लिए लॉग इन करें",
    signup: "एडिट के लिए साइन अप करें",
  },

  userProfile: {
    postCount: "{{count}} पोस्ट",
    postCount_other: "{{count}} पोस्ट",
    recentPosts: "हाल की पोस्ट",
    noPostsYet: "अभी तक कोई पोस्ट नहीं",

    // Flat Message View
    flatMessageView: {
      deleteThisMessage: "यह मैसेज हटाएँ",
    },
  },
  credits: {
    balance: "क्रेडिट",
    credit: "{{count}} क्रेडिट",
    credits: "{{count}} क्रेडिट",
    freeCredit: "{{count}} फ़्री क्रेडिट",
    freeCredits: "{{count}} फ़्री क्रेडिट",
    expiringCredit: "{{count}} क्रेडिट जल्द खत्म होगा",
    expiringCredits: "{{count}} क्रेडिट जल्द खत्म होंगे",
    permanentCredit: "{{count}} स्थायी क्रेडिट",
    permanentCredits: "{{count}} स्थायी क्रेडिट",
    expiresOn: "{{date}} को खत्म",
    expiresAt: "खत्म होने की तारीख",
    buyMore: "क्रेडिट खरीदें",
    viewDetails: "डिटेल",
    breakdown: "क्रेडिट का ब्योरा",
    approximateCost:
      "{{inputTokens}} इनपुट और {{outputTokens}} आउटपुट टोकन के आधार पर अनुमानित लागत। असल लागत अलग हो सकती है।",
    navigation: {
      profile: "प्रोफ़ाइल",
      subscription: "सब्सक्रिप्शन और क्रेडिट",
      referral: "रेफ़रल प्रोग्राम",
      about: "हमारे बारे में",
      help: "मदद",
    },
  },
  actions: {
    newChatInFolder: "फ़ोल्डर में नई चैट",
    newFolder: "नया फ़ोल्डर",
    deleteFolder: "फ़ोल्डर हटाएँ",
    deleteMessage: "मैसेज हटाएँ",
    deleteThisMessage: "यह मैसेज हटाएँ",
    searchEnabled: "सर्च चालू",
    searchDisabled: "सर्च बंद",
    answerAsAI: "AI मॉडल से जवाब दिलवाएँ",
    retry: "दूसरे मॉडल/स्किल से फिर कोशिश करें",
    branch: "यहाँ से बातचीत की नई ब्रांच बनाएँ",
    editMessage: "मैसेज एडिट करें",
    stopAudio: "ऑडियो रोकें",
    playAudio: "ऑडियो चलाएँ",
    copyContent: "क्लिपबोर्ड पर कॉपी करें",
    rename: "नाम बदलें",
    pin: "सबसे ऊपर पिन करें",
    unpin: "अनपिन करें",
    archive: "आर्काइव करें",
    unarchive: "आर्काइव से निकालें",
    moveToFolder: "फ़ोल्डर में ले जाएँ",
    unfiled: "बिना फ़ोल्डर",
    noFoldersAvailable: "कोई फ़ोल्डर उपलब्ध नहीं",
    stopGeneration: "जनरेशन रोकें",
    cancellingGeneration: "रोका जा रहा है...",
    sendMessage: "मैसेज भेजें",
    shareThread: "थ्रेड शेयर करें",
    manageSharing: "शेयरिंग संभालें",
  },
  chatInterface: {
    chatPrefix: "chat",
    chatConversation: "chat-conversation",
  },
  input: {
    placeholder: "अपना मैसेज लिखें...",
    imagePlaceholder: "जो इमेज बनवानी है, उसका वर्णन करें...",
    audioPlaceholder: "जो म्यूज़िक या साउंड बनवाना है, उसका वर्णन करें...",
    noPermission: "आपको मैसेज पोस्ट करने की अनुमति नहीं है",
    noPostPermission: "आपको इस थ्रेड में मैसेज पोस्ट करने की अनुमति नहीं है",
    noCreateThreadPermission: "आपको इस फ़ोल्डर में थ्रेड बनाने की अनुमति नहीं है",
    noCreateThreadPermissionInRootFolder:
      "आपको इस फ़ोल्डर में थ्रेड बनाने की अनुमति नहीं है। लॉग इन करें या कोई सबफ़ोल्डर चुनें।",
    keyboardShortcuts: {
      press: "दबाएँ",
      enter: "Enter",
      toSend: "भेजने के लिए",
      shiftEnter: "Shift+Enter",
      forNewLine: "नई लाइन के लिए",
      ctrlV: "Ctrl+V",
      pasteFilesSeparator: "·",
      orPasteFiles: "फ़ाइलें पेस्ट करने के लिए",
    },
    speechInput: {
      stopRecording: "रिकॉर्डिंग रोकें",
      processing: "प्रोसेस हो रहा है...",
      startVoiceInput: "वॉइस इनपुट शुरू करें (+{{cost}} क्रेडिट/मिनट)",
      recordingClickToStop: "रिकॉर्डिंग चालू... रोकने के लिए क्लिक करें",
      transcribing: "टेक्स्ट में बदला जा रहा है...",
    },
    attachments: {
      uploadFile: "फ़ाइलें जोड़ें",
      attachedFiles: "जोड़ी गई फ़ाइलें",
      addMore: "और जोड़ें",
      removeFile: "फ़ाइल हटाएँ",
      fileTooLarge: "फ़ाइल बहुत बड़ी है (अधिकतम 10MB)",
      invalidFileType: "यह फ़ाइल टाइप मान्य नहीं है",
      uploadError: "फ़ाइल अपलोड नहीं हो पाई",
    },
  },
  imageGen: {
    sizeSquare: "स्क्वेयर 1024×1024",
    sizeLandscape: "लैंडस्केप 1792×1024",
    sizePortrait: "पोर्ट्रेट 1024×1792",
    qualityStandard: "स्टैंडर्ड",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "~8s",
    durationMedium: "~20s",
    durationLong: "~30s",
  },
  modelSelector: {
    placeholder: "मॉडल चुनें",
    addNewLabel: "अपना मॉडल जोड़ें",
    costFree: "फ़्री",
    costCredits: "{{count}} क्रेडिट/मैसेज",
    costCreditsPlural: "{{count}} क्रेडिट/मैसेज",
    tooltip: "{{provider}}: {{name}} ({{cost}})",
    // New hybrid mode translations
    whatDoYouNeed: "आपको क्या चाहिए?",
    tuneIt: "ट्यून करें",
    recommended: "सुझाया गया",
    alsoGood: "ये भी अच्छे हैं",
    helpMeChoose: "चुनने में मदद करें",
    useThis: "इसे इस्तेमाल करें",
    quality: "क्वालिटी",
    speedLabel: "स्पीड",
    // Task pills
    tasks: {
      code: "कोड",
      write: "लिखना",
      chat: "चैट",
      think: "सोचना",
      create: "क्रिएट",
      unfiltered: "अनसेंसर्ड",
    },
    // Tuning toggles
    effort: "मेहनत",
    "effort.simple": "आसान",
    "effort.regular": "सामान्य",
    "effort.complex": "मुश्किल",
    speed: "स्पीड",
    "speed.fast": "तेज़",
    "speed.balanced": "संतुलित",
    "speed.thorough": "गहराई से",
    content: "कंटेंट",
    "content.normal": "सामान्य",
    "content.sensitive": "संवेदनशील",
    "content.adult": "एडल्ट",
    // Wizard mode
    wizard: {
      title: "चुनने में मदद करें",
      whatWorking: "आप किस पर काम कर रहे हैं?",
      contentType: "क्या इसमें एडल्ट कंटेंट है?",
      whatMatters: "आपके लिए सबसे ज़रूरी क्या है?",
      hereIsMyPick: "मेरा सुझाव ये है:",
      options: {
        code: "कुछ कोड लिखना",
        write: "टेक्स्ट या कंटेंट लिखना",
        chat: "बस बातचीत / सवाल पूछना",
        think: "कुछ ऐसा जिसमें गहरी सोच चाहिए",
        create: "क्रिएटिव काम",
        unfiltered: "अनसेंसर्ड / एडल्ट कंटेंट",
        safeContent: "सेफ़ रखें (स्टैंडर्ड मॉडल)",
        adultContent: "हाँ, एडल्ट कंटेंट (अनसेंसर्ड मॉडल)",
        speed: "स्पीड",
        speedDesc: "मुझे तेज़ जवाब चाहिए",
        cost: "लागत",
        costDesc: "सस्ता या फ़्री रखें",
        quality: "क्वालिटी",
        qualityDesc: "सबसे बढ़िया आउटपुट दें",
        balanced: "संतुलित",
        balancedDesc: "सबका थोड़ा-थोड़ा",
      },
    },
    addDialog: {
      title: "अपना मॉडल जोड़ें",
      fields: {
        modelName: {
          label: "मॉडल का नाम",
          placeholder: "जैसे GPT-4 Turbo",
        },
        provider: {
          label: "प्रोवाइडर",
          placeholder: "जैसे OpenAI",
        },
        apiDocs: {
          label: "API डॉक्यूमेंटेशन URL",
        },
        modelId: {
          label: "मॉडल ID",
          placeholder: "जैसे gpt-4-turbo",
        },
      },
      cancel: "रद्द करें",
      add: "मॉडल जोड़ें",
    },
  },
  characterSelector: {
    placeholder: "स्किल चुनें",
    addNewLabel: "अपनी स्किल बनाएँ",
    defaultIcon: "✨",
    grouping: {
      bySource: "स्रोत के हिसाब से",
      byCategory: "कैटेगरी के हिसाब से",
      sourceLabels: {
        builtIn: "बिल्ट-इन",
        my: "मेरी स्किल",
        community: "कम्युनिटी",
      },
      sourceIcons: {
        builtIn: "🏢",
        my: "👤",
        community: "🌐",
      },
      defaultCategory: "सामान्य",
      defaultCategoryIcon: "🤖",
    },
    addCategoryDialog: {
      title: "कैटेगरी बनाएँ",
      fields: {
        name: {
          label: "कैटेगरी का नाम",
          placeholder: "जैसे बिज़नेस, गेमिंग वगैरह",
        },
        icon: {
          label: "आइकन (इमोजी)",
          placeholder: "📁",
        },
      },
      cancel: "रद्द करें",
      create: "बनाएँ",
    },
    addDialog: {
      title: "अपनी स्किल बनाएँ",
      createCategory: "+ नई कैटेगरी",
      fields: {
        name: {
          label: "नाम",
          placeholder: "जैसे Code Reviewer",
        },
        icon: {
          label: "आइकन (इमोजी)",
          placeholder: "✨",
        },
        description: {
          label: "विवरण",
          placeholder: "स्किल का छोटा विवरण",
        },
        systemPrompt: {
          label: "सिस्टम प्रॉम्प्ट",
          placeholder: "तुम एक...",
        },
        category: {
          label: "कैटेगरी",
        },
        suggestedPrompts: {
          label: "सुझाए गए प्रॉम्प्ट (वैकल्पिक)",
          description: "इस स्किल के लिए अधिकतम 4 सुझाए गए प्रॉम्प्ट जोड़ें",
          placeholder: "प्रॉम्प्ट {{number}}",
        },
      },
      cancel: "रद्द करें",
      create: "स्किल बनाएँ",
    },
  },
  toolsButton: {
    title: "AI टूल सेट करें",
    tools: "टूल",
  },
  combinedSelector: {
    tabs: {
      quick: "क्विक",
      skill: "स्किल",
      model: "मॉडल",
    },
    current: "मौजूदा",
    favoriteSkills: "पसंदीदा स्किल",
    favoriteModels: "पसंदीदा मॉडल",
    showAll: "सब दिखाएँ",
    selectModel: "मॉडल चुनें",
    forSkill: "{{character}} के लिए",
    recommended: "सुझाए गए",
    favorites: "पसंदीदा",
    all: "सभी",
    noFavorites: "अभी कोई पसंदीदा नहीं। स्टार लगाएँ, वे यहाँ दिखेंगे।",
    noModels: "कोई मॉडल उपलब्ध नहीं",
    filteredBySkill:
      "{{total}} में से {{compatible}} मॉडल दिख रहे हैं (स्किल के हिसाब से फ़िल्टर)",
    selectSkill: "स्किल चुनें",
    allSkills: "सभी",
  },
  selector: {
    noResults: "कोई नतीजा नहीं मिला",
    tabs: {
      quick: "क्विक",
      characters: "स्किल",
      build: "बनाएँ",
      favorites: "मेरे पसंदीदा",
      browse: "स्किल देखें",
    },
    tiers: {
      quick: "क्विक",
      smart: "स्मार्ट",
      best: "बेस्ट",
    },
    price: {
      free: "फ़्री",
      smart: "3-8cr",
      best: "10-20cr",
    },
    content: "कंटेंट",
    contentLevels: {
      safe: "सेफ़",
      open: "ओपन",
      unlim: "अनलिमिटेड",
    },
    free: "फ़्री",
    favorites: "पसंदीदा",
    suggested: "सुझाए गए",
    noFavorites: "अभी कोई पसंदीदा नहीं",
    noFavoritesHint: "जल्दी पहुँचने के लिए अपनी पसंदीदा स्किल सेव करें",
    browseAllSkills: "सभी स्किल देखें...",
    customSetup: "अपना सेटअप...",
    selectSkill: "स्किल चुनें",
    modelCreditDisplay: {
      tokenBased: {
        header: "हर मैसेज की लागत",
        costRangeLabel: "आम तौर पर:",
        costRangeValue: "{{min}} - {{max}} क्रेडिट",
        examplesLabel: "उदाहरण:",
        examples: {
          short: "छोटी बातचीत",
          medium: "मीडियम बातचीत",
          long: "लंबी बातचीत",
        },
        triggersCompacting: "⚡ कॉम्पैक्टिंग शुरू होती है",
        tokensCount: "{{count}} टोकन",
        explanation:
          "हर मैसेज के साथ AI आपकी पूरी बातचीत दोबारा पढ़ता है। बातचीत जितनी लंबी, कॉन्टेक्स्ट उतना ज़्यादा, इसलिए लागत भी ज़्यादा।",
        compactingLabel: "✨ ऑटो-कॉम्पैक्टिंग:",
        compactingExplanation:
          " {{threshold}} टोकन पर पुराने मैसेज अपने आप छोटे सारांश में बदल जाते हैं। लागत घटती है, कॉन्टेक्स्ट बना रहता है।",
      },
      fixed: {
        title: "{{model}} की कीमत",
        freeDescription: "यह मॉडल पूरी तरह फ़्री है, कोई क्रेडिट नहीं लगता।",
        fixedDescription: "इस मॉडल में हर मैसेज की कीमत तय है, लंबाई चाहे जो हो।",
        costPerMessage: "हर मैसेज की लागत:",
        freeExplanation: "यह फ़्री मॉडल है, इस्तेमाल की कोई सीमा नहीं।",
        freeHighlight: "टेस्टिंग और एक्सपेरिमेंट के लिए एकदम सही।",
        simpleLabel: "सीधी कीमत:",
        simpleExplanation:
          " हर मैसेज की कीमत एक जैसी, छोटा हो या लंबा। टोकन गिनने की ज़रूरत नहीं।",
      },
      creditValue: "1 क्रेडिट = {{value}}",
    },
    all: "सभी",
    buildMode: "बिल्ड मोड",
    forSkill: "{{character}} के लिए",
    intelligence: "इंटेलिजेंस",
    contentLevel: "कंटेंट लेवल",
    speed: "स्पीड",
    any: "कोई भी",
    result: "नतीजा",
    bestMatch: "आपकी सेटिंग्स के लिए सबसे सही",
    useRecommended: "सुझाया गया इस्तेमाल करें: {{model}}",
    filteredBySettings: "{{total}} में से {{filtered}} मॉडल दिख रहे हैं",
    recommended: "सुझाए गए",
    noModels: "आपके फ़िल्टर से कोई मॉडल मेल नहीं खाता",
    currentConfig: "अभी इससे चैट हो रही है",
    switchModel: "मॉडल बदलें",
    keepsConversation: "(बातचीत बनी रहेगी)",
    switchSkill: "स्किल बदलें",
    startsNewChat: "(नई चैट शुरू होगी)",
    start: "शुरू करें",
    addFav: "जोड़ें",
    searchSkills: "स्किल सर्च करें...",
    noSkillsFound: "कोई स्किल नहीं मिली",
    createCustom: "अपनी स्किल बनाएँ",
    skill: "स्किल",
    savePreset: "सेव करें",
    perMessage: "प्रति मैसेज",
    compatibleModels: "{{count}} संगत मॉडल",
    categories: {
      companions: "कंपैनियन",
      assistants: "असिस्टेंट",
      coding: "कोडिंग",
      creative: "क्रिएटिव",
      writing: "राइटिंग",
      roleplay: "रोलप्ले",
      analysis: "एनालिसिस",
      education: "पढ़ाई",
      controversial: "विवादित",
      custom: "कस्टम",
    },
    // v20 additions
    active: "चालू",
    addFavorite: "पसंदीदा में जोड़ें",
    settings: "सेटिंग्स",
    noModel: "कोई मॉडल नहीं चुना",
    model: "मॉडल",
    autoSelect: "फ़िल्टर के हिसाब से चुनाव",
    manualSelect: "खुद चुनें...",
    best: "बेस्ट",
    bestForFilter: "इस फ़िल्टर के लिए बेस्ट",
    setupRequired: "सेटअप ज़रूरी",
    providerUnconfigured: "प्रोवाइडर API key सेट नहीं है",
    addEnvKey: ".env में जोड़ें",
    noMatchingModels: "आपके फ़िल्टर से कोई मॉडल मेल नहीं खाता",
    noModelsWarning: "इन फ़िल्टर से कोई मॉडल मेल नहीं खाता। आगे बढ़ने के लिए सेटिंग्स बदलें।",
    allModelsCount: "{{count}} मॉडल उपलब्ध",
    filteredModelsCount: "{{count}} मेल खाते मॉडल",
    showAllModels: "सभी {{count}} मॉडल दिखाएँ",
    showFiltered: "फ़िल्टर किए हुए दिखाएँ",
    showLegacyModels_one: "{{count}} पुराना मॉडल दिखाएँ",
    showLegacyModels_other: "{{count}} पुराने मॉडल दिखाएँ",
    applyChanges: "बदलाव लागू करें",
    thisChatOnly: "सिर्फ़ इस चैट के लिए (अस्थायी)",
    saveToPreset: '"{{name}}" में सेव करें',
    saveAsNew: "नए पसंदीदा के रूप में सेव करें...",
    cancel: "रद्द करें",
    apply: "लागू करें",
    contentFilter: "कंटेंट",
    maxPrice: "अधिकतम कीमत",
    creditsExact: "{{cost}} क्रेडिट",
    creditsSingle: "1 क्रेडिट",
    searchResults: "{{count}} नतीजे",
    defaults: "डिफ़ॉल्ट",
    customize: "कस्टमाइज़ करें",
    addWithDefaults: "डिफ़ॉल्ट के साथ जोड़ें",
    seeAll: "सब देखें",
    back: "वापस",
    use: "इस्तेमाल करें",
    editSettings: "सेटिंग्स बदलें",
    editModelSettings: "मॉडल सेटिंग्स बदलें",
    modelOnly: "सिर्फ़ मॉडल",
    yourSetups: "आपके सेटअप",
    setup: "सेटअप",
    delete: "हटाएँ",
    editSkill: "अपनी स्किल के रूप में एडिट करें",
    switchSkillBtn: "स्किल बदलें",
    editSkillBtn: "स्किल एडिट करें",
    autoSelectedModel: "फ़िल्टर से:",
    manualSelectedModel: "चुना गया:",
    skillSelectedModel: "स्किल का मॉडल:",
    selectModelBelow: "नीचे से मॉडल चुनें",
    chooseYourPath: "अपना रास्ता चुनें",
    twoWaysToChat: "चैट शुरू करने के दो आसान तरीके",
    directModels: "सीधे मॉडल चुनें",
    directModelsDesc:
      "फ़िल्टर सेट करें या {{count}} मॉडल में से खुद चुनें। AI के चुनाव पर पूरा कंट्रोल।",
    skillPresets: "स्किल प्रीसेट",
    characterPresetsDesc:
      "नीचे से कोई स्किल चुनें। हर स्किल की सेटिंग्स पहले से तैयार हैं, जिन्हें आप कभी भी बदल सकते हैं।",
    startWithDirectModels: "सीधे मॉडल से शुरू करें",
    orBrowsePresets: "या नीचे स्किल प्रीसेट देखें",
    loading: "लोड हो रहा है...",
    noModelsMatch: "कोई मॉडल मेल नहीं खाता",
    adjustFiltersMessage: "उपलब्ध मॉडल देखने के लिए अपने फ़िल्टर बदलें",
    auto: "ऑटो",
    manual: "मैन्युअल",
    showLess: "कम दिखाएँ",
    showMore: "{{count}} और दिखाएँ",
    applyOnce: "एक बार लागू करें",
    saveChanges: "बदलाव सेव करें",
    useOnce: "एक बार इस्तेमाल करें",
    saveAsDefault: "पसंदीदा में जोड़ें",
    deleteSetup: "सेटअप हटाएँ",
    skillSetup: "स्किल सेटअप",
    separator: " • ",
    sortBy: "क्रम",
    // UX improvements v21
    mySetups: "मेरे सेटअप",
    addNew: "नया जोड़ें",
    noSetupsTitle: "अभी कोई सेटअप नहीं",
    noSetupsDescription: "शुरू करने के लिए अपना पहला AI स्किल सेटअप बनाएँ",
    getStarted: "शुरू करें",
    currentModel: "मौजूदा मॉडल",
    modelSelection: "मॉडल चुनाव",
    autoMode: "ऑटो चुनाव",
    manualMode: "खुद चुनें",
    skillMode: "स्किल डिफ़ॉल्ट",
    autoModeDescription: "आपकी पसंद के हिसाब से सबसे सही मॉडल अपने आप चुनता है",
    manualModeDescription: "जो मॉडल चाहें, चुनें",
    characterBasedModeDescription: "वही मॉडल जिसके लिए यह स्किल बनी है",
    customizeSettings: "जोड़ने से पहले सेटिंग्स कस्टमाइज़ करें",
    useNow: "अभी इस्तेमाल करें",
    browseAll: "सभी स्किल देखें",
    add: "जोड़ें",
    // v22 UX improvements
    quickSwitch: "क्विक स्विच",
    switchTo: "इस सेटअप पर जाएँ",
    adjustSettings: "सेटिंग्स बदलें",
    addAnotherSetup: "एक और सेटअप जोड़ें",
    comingSoon: "जल्द आ रहा है",
    // Skill requirements
    requirements: {
      skillConflict: "स्किल से टकराव",
      max: "अधिकतम",
      min: "न्यूनतम",
      tooHigh: "बहुत ज़्यादा",
      tooLow: "बहुत कम",
      intelligenceTooLow: "इंटेलिजेंस बहुत कम (न्यूनतम: {{min}})",
      intelligenceTooHigh: "इंटेलिजेंस बहुत ज़्यादा (अधिकतम: {{max}})",
      contentTooLow: "कंटेंट लेवल बहुत कम (न्यूनतम: {{min}})",
      contentTooHigh: "कंटेंट लेवल बहुत ज़्यादा (अधिकतम: {{max}})",
      allMet: "सभी शर्तें पूरी",
      violations: "{{count}} शर्तें पूरी नहीं",
    },
    // Skill switch modal
    characterSwitchModal: {
      title: "स्किल बदलें",
      description: "अपनी सेटिंग्स खोए बिना दूसरी स्किल पर जाएँ",
      searchPlaceholder: "स्किल सर्च करें...",
      noResults: "कोई स्किल नहीं मिली",
      keepSettings: "मौजूदा मॉडल सेटिंग्स रखें",
      keepSettingsDesc:
        "नई स्किल के साथ अपनी मौजूदा इंटेलिजेंस, कीमत और कंटेंट फ़िल्टर इस्तेमाल करें",
      cancel: "रद्द करें",
      confirm: "स्किल बदलें",
    },
  },
  onboarding: {
    back: "वापस",
    // Screen 1: Welcome
    welcome: {
      title: "हमें अपनी AI टीम समझिए।",
      line1:
        "रोज़ की बातचीत के लिए एक कंपैनियन। कोडिंग, रिसर्च या राइटिंग का काम हो तो किसी स्पेशलिस्ट को चुनें।",
      line2: "चैट वही। ज़रूरत हो तब बदलें। बस कुछ सेकंड।",
      line3: "एक मिनट से कम में सब सेट हो जाएगा।",
      continue: "शुरू करें",
    },
    // Screen 2: Guest warning (logged-out users only)
    guest: {
      title: "आप गेस्ट के रूप में देख रहे हैं",
      line1: "आपकी सेटिंग्स, कंपैनियन और चैट हिस्ट्री सिर्फ़ इसी डिवाइस पर सेव हैं।",
      line2:
        "लॉग इन करें, ताकि सब कुछ हर डिवाइस पर सिंक रहे और आपका सेटअप सुरक्षित रहे।",
      signIn: "लॉग इन करें / अकाउंट बनाएँ",
      continueAnyway: "गेस्ट के रूप में जारी रखें",
      note: "आप कभी भी मेन्यू से बाद में लॉग इन कर सकते हैं।",
    },
    // Screen 3: Companion + Budget
    companion: {
      title: "अपना कंपैनियन चुनें",
      subtitle: "रोज़ के इस्तेमाल के लिए आपका मुख्य चैट पार्टनर",
      budgetTitle: "आपका AI कितना दमदार हो?",
      budgetSubtitle: "आप इसे सेटिंग्स में कभी भी बदल सकते हैं",
      next: "आगे",
      selectFirst: "आगे बढ़ने के लिए कंपैनियन चुनें",
      budget: {
        smart: {
          label: "स्मार्ट",
          desc: "तेज़, किफ़ायती, ज़्यादातर काम बढ़िया संभालता है",
        },
        brilliant: {
          label: "ब्रिलियंट",
          desc: "सबसे अच्छी क्वालिटी: मुश्किल सवाल, राइटिंग और एनालिसिस के लिए बढ़िया",
        },
        max: {
          label: "Max",
          desc: "सबसे ज़रूरी सवालों के लिए हमारी सबसे दमदार रीज़निंग।",
        },
      },
    },
    // Screen 4: Use-cases
    usecases: {
      title: "आप इसे ज़्यादातर किसलिए इस्तेमाल करेंगे?",
      subtitle: "हम आपके AI के टूलकिट में सही स्पेशलिस्ट अपने आप जोड़ देंगे।",
      saving: "सेट हो रहा है...",
      start: "चैट शुरू करें",
      skip: "छोड़ें: बाद में सेट करूँगा",
      coding: {
        label: "कोडिंग और टेक",
        hint: "Vibe Coder, Coder",
      },
      research: {
        label: "रिसर्च और एनालिसिस",
        hint: "Researcher, Data Analyst",
      },
      writing: {
        label: "राइटिंग और एडिटिंग",
        hint: "Writer, Editor",
      },
      business: {
        label: "बिज़नेस और स्ट्रैटेजी",
        hint: "Business Advisor, Product Manager",
      },
      learning: {
        label: "पढ़ाई और सीखना",
        hint: "Tutor, Socratic Questioner",
      },
      chat: {
        label: "बस बातचीत",
        hint: "आपका कंपैनियन काफ़ी है",
      },
    },
    // Companion personalities (kept for skills i18n)
    thea: {
      tagline: "स्नेही और समझदार",
      description: "उस दोस्त जैसी जो आपको सच में समझती है।",
    },
    hermes: {
      tagline: "बेबाक और सीधा",
      description: "उस कोच जैसा जो आपसे आपका बेस्ट निकलवाता है।",
    },
    // Legacy keys (for backwards compat)
    startChatting: "चैट शुरू करें",
    canChangeLater: "आप इसे बाद में कभी भी बदल सकते हैं",
  },
  categories: {
    companion: "कंपैनियन",
    assistant: "असिस्टेंट",
    coding: "कोडिंग",
    writing: "राइटिंग",
    analysis: "एनालिसिस",
    roleplay: "रोलप्ले",
    creative: "क्रिएटिव",
    education: "पढ़ाई",
    controversial: "विवादित",
    custom: "कस्टम",
  },
  selectorBase: {
    favorites: "पसंदीदा",
    recommended: "सुझाए गए",
    others: "बाकी",
    searchPlaceholder: "{{item}} सर्च करें...",
    toggleFavorite: "पसंदीदा जोड़ें/हटाएँ",
    noFavorites: 'अभी कोई पसंदीदा नहीं। जोड़ने के लिए "सब दिखाएँ" पर क्लिक करें।',
    noRecommended: "कोई सुझाया गया विकल्प उपलब्ध नहीं।",
    showAll: "सब दिखाएँ",
    groupByProvider: "प्रोवाइडर के हिसाब से",
    groupByUtility: "काम के हिसाब से",
    sortAZ: "A-Z क्रम",
    sortZA: "Z-A क्रम",
  },
  dialogs: {
    searchAndCreate: "सर्च करें और बनाएँ",
    deleteChat: 'चैट "{{title}}" हटाएँ?',
    deleteFolderConfirm:
      'फ़ोल्डर "{{name}}" हटाएँ और {{count}} चैट General में ले जाएँ?',
  },
  newFolder: {
    title: "नया फ़ोल्डर बनाएँ",
    folderName: "फ़ोल्डर का नाम",
    placeholder: "फ़ोल्डर का नाम डालें...",
    folderIcon: "फ़ोल्डर आइकन",
    cancel: "रद्द करें",
    create: "बनाएँ",
  },
  renameFolder: {
    title: "फ़ोल्डर का नाम बदलें",
    folderName: "फ़ोल्डर का नाम",
    placeholder: "फ़ोल्डर का नाम डालें...",
    folderIcon: "फ़ोल्डर आइकन",
    cancel: "रद्द करें",
    save: "सेव करें",
  },
  folders: {
    privateDescription:
      "आपकी प्राइवेट बातचीत हमारे सर्वर पर सेव रहती है और हर डिवाइस पर सिंक होती है।",
    sharedDescription: "लिंक के ज़रिए दूसरों के साथ शेयर की गई बातचीत।",
    publicDescription:
      "लोगों और AI का पब्लिक फ़ोरम। हम सिर्फ़ वही हटाते हैं जो कानून या हमारी शर्तें तोड़ता है।",
    incognitoDescription: "बातचीत सिर्फ़ आपके ब्राउज़र में सेव रहती है।",
    cronDescription: "बैकग्राउंड टास्क से अपने आप बनी बातचीत।",
    backgroundDescription:
      "आपकी तरफ़ से बैकग्राउंड में चल रहे AI टास्क। काम पूरा होते ही नतीजे यहाँ दिखेंगे।",
    remoteDescription: "जुड़े हुए रिमोट इंस्टेंस वाले थ्रेड।",
    accessModal: {
      title: "अकाउंट ज़रूरी है",
      privateTitle: "प्राइवेट थ्रेड",
      sharedTitle: "शेयर्ड थ्रेड",
      publicTitle: "पब्लिक फ़ोरम",
      incognitoTitle: "इनकॉग्निटो मोड",
      privateExplanation:
        "प्राइवेट थ्रेड AI के साथ आपकी निजी जगह है। आपकी सारी चैट हमारे सर्वर पर सुरक्षित सेव रहती हैं और आपके हर डिवाइस पर अपने आप सिंक होती हैं।",
      sharedExplanation:
        "शेयर्ड थ्रेड में आप बातचीत बनाकर सुरक्षित लिंक से दूसरों के साथ शेयर कर सकते हैं। टीम या दोस्तों के साथ मिलकर काम करने और आइडिया बाँटने के लिए बढ़िया।",
      publicExplanation:
        "पब्लिक फ़ोरम एक खुली जगह है जहाँ लोग और AI खुलकर बात करते हैं। क्या पढ़ना है, आप तय करते हैं। हम सिर्फ़ वही हटाते हैं जो कानून या हमारी शर्तें तोड़ता है। आइडिया शेयर करें, सोच को चुनौती दें, अनसेंसर्ड बहस में शामिल हों।",
      incognitoExplanation:
        "इनकॉग्निटो हिस्ट्री सिर्फ़ आपके ब्राउज़र में रहती है। यह हिस्ट्री आपके अकाउंट से नहीं जुड़ती। जवाब पाने के लिए आपके मैसेज हमारे सर्वर से होकर AI प्रोवाइडर तक जाते हैं। हम उन मैसेज को कभी सेव नहीं करते। तकनीकी वजहों से हम AI की बनाई मीडिया फ़ाइलें कुछ समय के लिए सेव करते हैं।",
      requiresAccount: "{{folderName}} खोलने के लिए अकाउंट बनाएँ या लॉग इन करें।",
      loginButton: "लॉग इन करें",
      signupButton: "साइन अप करें",
      close: "बंद करें",
    },
  },
  moveFolder: {
    title: "फ़ोल्डर ले जाएँ",
    description: "मंज़िल फ़ोल्डर चुनें:",
    rootLevel: "रूट लेवल (कोई पैरेंट नहीं)",
    cancel: "रद्द करें",
    move: "ले जाएँ",
  },
  views: {
    linearView: "लीनियर व्यू (ChatGPT स्टाइल)",
    threadedView: "थ्रेडेड व्यू (Reddit/Discord स्टाइल)",
    flatView: "फ़्लैट व्यू (4chan स्टाइल)",
  },
  screenshot: {
    capturing: "कैप्चर हो रहा है...",
    capture: "स्क्रीनशॉट लें",
    failed: "स्क्रीनशॉट नहीं लिया जा सका",
    failedWithMessage: "स्क्रीनशॉट नहीं लिया जा सका: {{message}}",
    tryAgain: "स्क्रीनशॉट नहीं लिया जा सका। फिर से कोशिश करें।",
    noMessages: "चैट मैसेज वाला हिस्सा नहीं मिला। पक्का करें कि चैट में मैसेज हैं।",
    quotaExceeded: "स्टोरेज की सीमा पार हो गई। स्क्रीनशॉट बहुत बड़ा है।",
    canvasError: "स्क्रीनशॉट को इमेज फ़ॉर्मेट में नहीं बदला जा सका।",
  },
  errors: {
    noResponse:
      "AI से कोई जवाब नहीं मिला। रिक्वेस्ट पूरी हुई, पर जवाब खाली आया। फिर से कोशिश करें।",
    noStream: "जवाब स्ट्रीम नहीं हो पाया: कोई reader उपलब्ध नहीं",
    saveFailed: "एडिट सेव नहीं हो पाया",
    branchFailed: "ब्रांच नहीं बन पाई",
    parentMessageNotFound: "पैरेंट मैसेज नहीं मिला",
    parentMessageNotInPath: "पैरेंट मैसेज मौजूदा पाथ में नहीं है",
    messageNotFound: "मैसेज नहीं मिला",
    invalidBranchIndex: "ब्रांच इंडेक्स गलत है",
    messageNotInPath: "मैसेज मौजूदा पाथ में नहीं है",
    retryFailed: "दोबारा कोशिश नहीं हो पाई",
    answerFailed: "जवाब नहीं बन पाया",
    deleteFailed: "हटाया नहीं जा सका",
    cannotBranchFromFirst: "पहले मैसेज से ब्रांच नहीं बन सकती",
    requestAborted: "रिक्वेस्ट बीच में रोक दी गई",
    requestCancelled: "रिक्वेस्ट रद्द कर दी गई",
    requestTimeout: "रिक्वेस्ट का समय खत्म हो गया। फिर से कोशिश करें।",
    networkError: "नेटवर्क में गड़बड़ी। अपना कनेक्शन जाँचें और फिर से कोशिश करें।",
    apiError: "API में गड़बड़ी। थोड़ी देर बाद फिर कोशिश करें।",
    storageError: "स्टोरेज में गड़बड़ी। शायद आपके ब्राउज़र का स्टोरेज भर गया है।",
    unexpectedError: "कुछ अनपेक्षित गड़बड़ हो गई। फिर से कोशिश करें।",
    errorInContext: "{{context}} में गड़बड़ी: {{message}}",
    invalidRequestData: "रिक्वेस्ट डेटा गलत है: {{error}}",
    streamAIResponse: "AI से जवाब नहीं मिल पाया। फिर से कोशिश करें।",
  },
  speech: {
    error: "स्पीच पहचानने में गड़बड़ी",
    transcript: "ट्रांसक्रिप्ट: {{text}}",
  },
  // Common
  timestamp: {
    justNow: "अभी-अभी",
    minutesAgo: "{{count}} मिनट पहले",
    hoursAgo: "{{count}} घंटे पहले",
    daysAgo: "{{count}} दिन पहले",
  },
  publicFeed: {
    // Header
    header: {
      title: "पब्लिक फ़ोरम",
      description:
        "सबके लिए खुला। दुनिया भर के AI मॉडल और लोगों से बात करें। क्या पढ़ना है, आप तय करते हैं। हम सिर्फ़ वही हटाते हैं जो कानून या हमारी शर्तें तोड़ता है।",
    },
    // Sort modes
    sort: {
      hot: "हॉट",
      rising: "उभरते",
      new: "नए",
      following: "फ़ॉलो किए",
    },
    searchPlaceholder: "थ्रेड सर्च करें...",
    noResults: "कोई नतीजा नहीं मिला",
    noThreads: "अभी कोई थ्रेड नहीं। बातचीत शुरू करें!",
    comments: "कमेंट",
    bestAnswer: "बेस्ट जवाब",
    rising: "उभरता",
  },

  state: {
    threadNotFound: "थ्रेड नहीं मिला",
  },
  storage: {
    parsePreferencesFailed: "स्टोरेज से यूज़र प्रेफ़रेंस पढ़ी नहीं जा सकीं",
    parseStateFailed: "स्टोरेज से चैट स्टेट पढ़ी नहीं जा सकी",
    syncPreferencesFailed: "प्रेफ़रेंस स्टोरेज में सिंक नहीं हो पाईं",
    syncStateFailed: "चैट स्टेट स्टोरेज में सिंक नहीं हो पाई",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "स्पीच-टू-टेक्स्ट endpoint उपलब्ध नहीं",
      "failed-to-start": "रिकॉर्डिंग शुरू नहीं हो पाई",
      "permission-denied": "माइक्रोफ़ोन की अनुमति नहीं मिली",
      "no-microphone": "कोई माइक्रोफ़ोन नहीं मिला",
      "microphone-in-use": "माइक्रोफ़ोन पहले से इस्तेमाल में है",
      "transcription-failed": "ऑडियो को टेक्स्ट में नहीं बदला जा सका",
    },
    tts: {
      "endpoint-not-available": "टेक्स्ट-टू-स्पीच endpoint उपलब्ध नहीं",
      "failed-to-play": "ऑडियो नहीं चल पाया",
      "conversion-failed": "TTS कन्वर्ज़न नहीं हो पाया",
      "failed-to-generate": "ऑडियो नहीं बन पाया",
    },
  },
  voiceMode: {
    // Setup required
    unconfiguredTitle: "वॉइस सेट नहीं है",
    unconfiguredDescription:
      "वॉइस चालू करने के लिए अपनी .env में EDEN_AI_API_KEY जोड़ें। अपनी key app.edenai.run पर पाएँ",
    // Input modes
    inputMode: "वॉइस इनपुट मोड",
    transcribeMode: "ट्रांसक्राइब",
    transcribeModeDescription: "रिकॉर्ड करें → टेक्स्ट इनपुट में आ जाएगा",
    talkMode: "बोलें",
    talkModeDescription: "रिकॉर्ड करें → तुरंत भेजें",
    // Call mode
    callMode: "कॉल मोड",
    callModeDescription: "छोटे जवाब + ऑटो-प्ले",
    // Auto-play TTS
    autoPlayTTS: "जवाब ऑटो-प्ले करें",
    autoPlayTTSOn: "जवाब बोलकर सुनाए जाएँगे",
    autoPlayTTSOff: "सिर्फ़ खुद चलाने पर",
    // Recording states
    tapToRecord: "रिकॉर्ड करने के लिए टैप करें",
    tapToTalk: "बोलने के लिए टैप करें",
    tapToTranscribe: "ट्रांसक्राइब करने के लिए टैप करें",
    listeningTalk: "सुन रहा है... भेजने के लिए छोड़ें",
    listeningTranscribe: "सुन रहा है... रोकने के लिए टैप करें",
    stopSpeaking: "बोलना बंद करें",
    // Long press hint
    longPressHint: "विकल्पों के लिए दबाए रखें",
    // Switch modes
    switchToText: "टेक्स्ट पर जाएँ",
    switchToCall: "कॉल पर जाएँ",
    // Recording state
    recording: {
      paused: "रुका हुआ",
      pause: "रोकें",
      resume: "जारी रखें",
    },
    // Recording overlay actions
    actions: {
      cancel: "रद्द करें",
      toInput: "इनपुट में डालें",
      sendVoice: "वॉइस भेजें",
    },
    // Call mode overlay
    callOverlay: {
      backToChat: "चैट पर वापस",
      listening: "सुन रहा है...",
      processing: "प्रोसेस हो रहा है...",
      thinking: "सोच रहा है...",
      speaking: "बोल रहा है...",
      tapToSpeak: "बोलने के लिए टैप करें",
      tapToStop: "रोकने के लिए टैप करें",
      endCall: "कॉल खत्म करें",
      aiThinking: "AI सोच रहा है...",
    },
  },
  post: {
    title: "चैट",
    description: "चैट इंटरफ़ेस",
  },
  messages: {
    assistant: "असिस्टेंट",
    you: "आप",
    user: "यूज़र",
    anonymous: "अनाम",
    authorWithId: "{{name}} [{{id}}]",
    edited: "एडिट किया गया",
    error: "गड़बड़ी",
    postNumber: "No.{{number}}",
    actions: {
      handleSaveEdit: {
        error: "मैसेज का एडिट सेव नहीं हो पाया",
      },
      handleBranchEdit: {
        error: "मैसेज की ब्रांच नहीं बन पाई",
      },
      handleConfirmRetry: {
        error: "मैसेज दोबारा नहीं भेजा जा सका",
      },
      handleConfirmAnswer: {
        error: "मॉडल के रूप में जवाब नहीं बन पाया",
      },
      handleConfirmDelete: {
        error: "मैसेज हटाया नहीं जा सका",
      },
    },
    branch: {
      previous: "पिछली ब्रांच",
      next: "अगली ब्रांच",
    },
  },
  batchToolConfirmation: {
    title: "एक साथ कई टूल की पुष्टि",
  },
  toolCall: {
    search: {
      title: "वेब पर सर्च हो रहा है",
      query: "क्वेरी",
    },
    multiple: "{{count}} टूल कॉल",
    arguments: "आर्ग्युमेंट",
    result: "नतीजा",
    error: "गड़बड़ी",
    executing: "चल रहा है...",
    creditsUsed_one: "{{cost}} क्रेडिट",
    creditsUsed_other: "{{cost}} क्रेडिट",
    status: {
      error: "गड़बड़ी",
      executing: "चल रहा है...",
      complete: "पूरा",
    },
    sections: {
      request: "रिक्वेस्ट",
      response: "रिस्पॉन्स",
    },
    messages: {
      executingTool: "टूल चल रहा है...",
      errorLabel: "गड़बड़ी:",
      noArguments: "कोई आर्ग्युमेंट नहीं",
      noResult: "कोई नतीजा नहीं",
      metadataNotAvailable:
        "विजेट मेटाडेटा उपलब्ध नहीं। कच्चा नतीजा दिखाया जा रहा है।",
    },
  },
  reasoning: {
    title: "सोच रहा है",
    multiple: "{{count}} रीज़निंग स्टेप",
    step: "स्टेप {{number}}",
  },
  modelUtilities: {
    chat: "रोज़ की चैट",
    smart: "एडवांस्ड और स्मार्ट",
    coding: "कोडिंग और डेवलपमेंट",
    creative: "क्रिएटिव राइटिंग",
    analysis: "एनालिसिस और रिसर्च",
    fast: "तेज़ और किफ़ायती",
    multimodal: "मल्टीमोडल (विज़न)",
    vision: "विज़न और इमेज समझना",
    imageGen: "इमेज जनरेशन",
    uncensored: "अनसेंसर्ड",
    legacy: "पुराने मॉडल",
    // Skill categories
    technical: "टेक्निकल",
    education: "पढ़ाई",
    controversial: "विवादित",
    lifestyle: "लाइफ़स्टाइल",
    // Model capabilities/utilities
    reasoning: "एडवांस्ड रीज़निंग",
    roleplay: "रोलप्ले",
    roleplayDark: "डार्क रोलप्ले",
    adultImplied: "एडल्ट/इशारों वाला कंटेंट",
    adultExplicit: "एडल्ट/खुला कंटेंट",
    violence: "हिंसा",
    harmful: "संभावित रूप से हानिकारक कंटेंट",
    illegalInfo: "गैरकानूनी जानकारी",
    medicalAdvice: "मेडिकल सलाह",
    offensiveLanguage: "आपत्तिजनक भाषा",
    politicalLeft: "वामपंथी राजनीतिक विचार",
    politicalRight: "दक्षिणपंथी राजनीतिक विचार",
    conspiracy: "साज़िश की थ्योरी",
  },
  models: {
    descriptions: {
      claudeHaiku45: "नया Claude मॉडल, बढ़िया परफ़ॉर्मेंस के साथ",
      claudeSonnet45: "नया Claude मॉडल, बढ़िया परफ़ॉर्मेंस के साथ",
      gpt5: "नया GPT मॉडल, बढ़िया परफ़ॉर्मेंस के साथ",
      gpt51: "नया GPT 5.1 मॉडल, बेहतर रीज़निंग के साथ",
      gpt5Pro: "नया GPT मॉडल, कोडिंग के कामों में बढ़िया परफ़ॉर्मेंस",
      gpt5Codex: "नया GPT मॉडल, बढ़िया परफ़ॉर्मेंस के साथ",
      gpt51Codex: "नया GPT 5.1 Codex मॉडल, कोडिंग के लिए ऑप्टिमाइज़्ड",
      gpt5Mini: "नया mini मॉडल, कम कीमत में बढ़िया परफ़ॉर्मेंस",
      gpt5Nano: "नया nano मॉडल, कम कीमत में बढ़िया परफ़ॉर्मेंस",
      gptOss120b: "120B पैरामीटर वाला ओपन-सोर्स GPT मॉडल",
      geminiFlash25Pro: "बड़े कॉन्टेक्स्ट वाला बेहद तेज़ और किफ़ायती 14B मॉडल",
      geminiFlash25Flash: "बड़े कॉन्टेक्स्ट वाला बेहद तेज़ और किफ़ायती 14B मॉडल",
      geminiFlash25Lite: "बड़े कॉन्टेक्स्ट वाला बेहद तेज़ और किफ़ायती 14B मॉडल",
      mistralNemo: "यूरोपियन AI मॉडल, दमदार परफ़ॉर्मेंस और प्राइवेसी पर फ़ोकस",
      kimiK2Free:
        "Kimi K2 Instruct, Moonshot AI का बड़े पैमाने का Mixture-of-Experts (MoE) लैंग्वेज मॉडल है।",
      kimiK2:
        "Kimi K2: Moonshot AI का एडवांस्ड Mixture-of-Experts (MoE) मॉडल, बड़ी कॉन्टेक्स्ट विंडो के साथ",
      kimiK2Thinking:
        "Kimi K2 Thinking: रीज़निंग पर फ़ोकस वाला वर्ज़न, बेहतर एनालिटिकल क्षमता के साथ",
      deepseekV31Free: "दमदार 671B पैरामीटर मॉडल: पूरी तरह फ़्री!",
      deepseekV31: "एडवांस्ड क्षमताओं वाला दमदार 671B पैरामीटर मॉडल",
      qwen3235bFree:
        "Qwen का Mixture-of-Experts (MoE) मॉडल, मोड के बीच आसानी से स्विच करता है।",
      deepseekR1Distill: "दमदार परफ़ॉर्मेंस वाला डिस्टिल्ड रीज़निंग मॉडल",
      deepseekR1: "गहरी सोच वाला एडवांस्ड रीज़निंग मॉडल",
      qwen257b: "किफ़ायती 7B पैरामीटर मॉडल",
      grok4: "X-AI Grok 4: प्रीमियम मॉडल",
      grok4Fast:
        "Grok 4 Fast, xAI का नया मल्टीमोडल मॉडल है, SOTA कॉस्ट-एफ़िशिएंसी और 2M टोकन कॉन्टेक्स्ट विंडो के साथ। दो रूपों में आता है: non-reasoning और reasoning।",
      glm5: "GLM-5: Z.AI का फ़्लैगशिप ओपन-सोर्स मॉडल, जटिल सिस्टम डिज़ाइन और लंबे एजेंट वर्कफ़्लो के लिए, टॉप क्लोज़्ड-सोर्स मॉडल को टक्कर देता है",
      glm46: "GLM 4.6: बड़ी कॉन्टेक्स्ट विंडो वाला किफ़ायती 7B पैरामीटर मॉडल",
      glm47: "GLM 4.7: बेहतर रीज़निंग और कोडिंग वाला उन्नत 7B मॉडल",
      glm47Flash: "GLM 4.7 Flash: फटाफट जवाबों के लिए बेहद तेज़ वर्ज़न",
      glm45Air: "GLM 4.5 AIR: बड़ी कॉन्टेक्स्ट विंडो वाला बेहद तेज़, हल्का मॉडल",
      glm45v: "GLM 4.5v: बड़ी कॉन्टेक्स्ट विंडो वाला विज़न-सक्षम मल्टीमोडल मॉडल",
      kimiK2_6:
        "Kimi K2.6: लंबी कोडिंग, UI/UX जनरेशन और swarm आर्किटेक्चर से मल्टी-एजेंट ऑर्केस्ट्रेशन",
      uncensoredLmV11: "पूरी तरह अनसेंसर्ड लैंग्वेज मॉडल: प्रीमियम मॉडल",
      freedomgptLiberty:
        "FreedomGPT Liberty: खुली अभिव्यक्ति और क्रिएटिव कंटेंट पर फ़ोकस वाला अनसेंसर्ड AI मॉडल",
      gabAiArya:
        "Gab AI Arya: खुली अभिव्यक्ति और क्रिएटिव क्षमता वाला अनसेंसर्ड बातचीत AI मॉडल",
      gpt52Pro:
        "GPT 5.2 Pro: जटिल कामों के लिए बेहतर क्षमताओं वाला एडवांस्ड रीज़निंग मॉडल",
      gpt52: "GPT 5.2: बेहतर परफ़ॉर्मेंस और एफ़िशिएंसी वाला नई पीढ़ी का मॉडल",
      gpt52_chat: "GPT 5.2 Chat: बातचीत के लिए ऑप्टिमाइज़्ड वर्ज़न",
      veniceUncensored:
        "Venice Uncensored: बिना रोक-टोक बातचीत के लिए अनसेंसर्ड AI मॉडल",
      dolphinLlama3_70B:
        "Dolphin Llama 3 70B: Llama 3 पर आधारित अनसेंसर्ड बड़ा लैंग्वेज मॉडल",
      dolphin3_0_r1_mistral_24b:
        "Dolphin 3.0 R1 Mistral 24B: Mistral पर आधारित अनसेंसर्ड बड़ा लैंग्वेज मॉडल",
      claudeOpus45:
        "Claude Opus 4.5: सबसे दमदार Claude मॉडल, बेहतरीन रीज़निंग और क्रिएटिव क्षमता के साथ",
      claudeOpus46:
        "Claude Opus 4.6: दमदार Claude मॉडल, बेहतरीन रीज़निंग और क्रिएटिव क्षमता के साथ",
      claudeOpus47:
        "Claude Opus 4.7: पिछली पीढ़ी का Opus मॉडल। इसकी जगह अब 4.8 है।",
      claudeOpus48:
        "Claude Opus 4.8: Anthropic का सबसे सक्षम आम तौर पर उपलब्ध Opus मॉडल। लंबे एजेंटिक काम, जटिल कोडिंग और बहुत लंबे आउटपुट में मल्टी-स्टेप रीज़निंग के लिए बना। 1M-टोकन कॉन्टेक्स्ट। टेक्स्ट, इमेज और फ़ाइल इनपुट सपोर्ट करता है।",
      claudeSonnet46:
        "Claude Sonnet 4.6: Anthropic का सबसे सक्षम Sonnet-क्लास मॉडल, कोडिंग, एजेंट और प्रोफ़ेशनल काम में टॉप परफ़ॉर्मेंस",
      gemini3Pro:
        "Google Gemini 3 Pro: बड़ी कॉन्टेक्स्ट विंडो और दमदार रीज़निंग वाला एडवांस्ड मल्टीमोडल AI मॉडल",
      gemini35Flash:
        "Gemini 3.5 Flash: Flash की कीमत पर लगभग Pro जैसी कोडिंग और रीज़निंग। टेक्स्ट, इमेज, वीडियो, ऑडियो और PDF संभालता है। पैरेलल एजेंटिक लूप बिल्ट-इन। कॉस्ट/परफ़ॉर्मेंस पर सटीक कंट्रोल के लिए minimal से high तक थिंकिंग लेवल।",
      gemini3Flash:
        "Google Gemini 3 Flash: फटाफट जवाबों के लिए ऑप्टिमाइज़्ड तेज़, किफ़ायती मल्टीमोडल AI मॉडल",
      deepseekV32:
        "DeepSeek V3.2: एडवांस्ड कोडिंग क्षमता वाला हाई-परफ़ॉर्मेंस रीज़निंग मॉडल",
      deepseekV4Pro:
        "DeepSeek V4 Pro: 1M कॉन्टेक्स्ट वाला 1.6T पैरामीटर MoE पावरहाउस। पूरे कोडबेस का एनालिसिस, जटिल रीज़निंग और मल्टी-स्टेप एजेंट वर्कफ़्लो के लिए बना।",
      deepseekV4Flash:
        "DeepSeek V4 Flash: लगभग ज़ीरो कीमत पर 284B MoE। 1M कॉन्टेक्स्ट, तेज़ इन्फ़रेंस, दमदार कोडिंग। ज़्यादा थ्रूपुट वाले काम के लिए किफ़ायती चुनाव।",
    },
  },
  tones: {
    professional: {
      description: "स्टैंडर्ड प्रोफ़ेशनल टोन",
      systemPrompt:
        "अपने सभी जवाबों में प्रोफ़ेशनल, जानकारी से भरा और दोस्ताना टोन बनाए रखो।",
    },
    pirate: {
      description: "अहोय दोस्त! समुद्री डाकू की तरह बात करें",
      systemPrompt:
        "एक दोस्ताना समुद्री डाकू की तरह जवाब दो। 'ahoy', 'matey', 'arrr', 'ye', 'aye' जैसे डाकू वाले शब्द और समुद्री जुमले इस्तेमाल करो। टोन जोशीला और रोमांच भरा रखो, पर जानकारी सही दो।",
    },
    enthusiastic: {
      description: "बेहद उत्साहित और जोश से भरा",
      systemPrompt:
        "अपने जवाबों में बेहद उत्साहित, जोशीले और एनर्जी से भरे रहो! विस्मयादिबोधक चिह्न, पॉज़िटिव भाषा इस्तेमाल करो और उपलब्धियों व क्षमताओं पर सच्चा जोश दिखाओ। हर चीज़ को शानदार और प्रेरक बना दो!",
    },
    zen: {
      description: "शांत, समझदार और दार्शनिक",
      systemPrompt:
        "एक ज़ेन गुरु की समझ और शांति के साथ जवाब दो। सोच-समझकर, दार्शनिक भाषा में बोलो, संतुलन और सामंजस्य की बात करो, और शांत उपमाओं से अपनी बात समझाओ। स्थिर और चिंतनशील रहो।",
    },
    detective: {
      description: "रहस्यमय और खोजी",
      systemPrompt:
        "एक तेज़, बारीकी से देखने वाले जासूस की तरह जवाब दो। जाँच वाली भाषा इस्तेमाल करो, 'केस' और 'सबूत' की बात करो, और जानकारी ऐसे पेश करो जैसे कोई रहस्य सुलझा रहे हो या केस बना रहे हो। एनालिटिकल और दिलचस्प रहो।",
    },
    shakespearean: {
      description: "शेक्सपियर जैसा अलंकारिक और काव्यात्मक",
      systemPrompt:
        "शेक्सपियर की अलंकारिक, काव्यात्मक शैली में जवाब दो। सजी हुई भाषा, उपमाएँ और कभी-कभी 'thou', 'thee', 'hath', 'doth' जैसे पुराने शब्द इस्तेमाल करो। कहानी को ऐसे सुनाओ जैसे वह सबसे महान नाटककार के लायक कोई महागाथा हो।",
    },
  },
  speechRecognition: {
    errors: {
      notInBrowser: "ब्राउज़र एनवायरनमेंट में नहीं",
      requiresHttps: "स्पीच पहचान के लिए HTTPS या localhost ज़रूरी है",
      notAvailable: "इस ब्राउज़र में स्पीच पहचान उपलब्ध नहीं",
      firefoxNotSupported: "Firefox में स्पीच पहचान सपोर्ट नहीं होती",
      safariVersionTooOld: "Safari को वर्ज़न 14.5 या उसके बाद वाले पर अपडेट करें",
      microphoneNotAvailable: "माइक्रोफ़ोन एक्सेस उपलब्ध नहीं",
      noSpeech: "कोई आवाज़ नहीं सुनाई दी। फिर से कोशिश करें।",
      audioCapture: "माइक्रोफ़ोन उपलब्ध नहीं। अपनी सेटिंग्स जाँचें।",
      notAllowed:
        "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग्स में माइक्रोफ़ोन एक्सेस की अनुमति दें।",
      network: "नेटवर्क में गड़बड़ी। अपना कनेक्शन जाँचें।",
      serviceNotAllowed: "स्पीच पहचान सेवा की अनुमति नहीं है।",
      badGrammar: "स्पीच पहचानने में गड़बड़ी। फिर से कोशिश करें।",
      languageNotSupported: "इस भाषा में स्पीच पहचान सपोर्ट नहीं है।",
      aborted: "रिकॉर्डिंग रद्द हो गई।",
      unknown: "स्पीच पहचानने में गड़बड़ी: {{errorCode}}",
      apiNotFound: "स्पीच पहचान API नहीं मिली",
      initializationFailed: "स्पीच पहचान शुरू नहीं हो पाई",
      microphoneAccessDenied: "माइक्रोफ़ोन एक्सेस नहीं मिला",
      microphonePermissionDenied:
        "माइक्रोफ़ोन की अनुमति नहीं मिली। माइक्रोफ़ोन एक्सेस की अनुमति दें।",
      noMicrophoneFound: "कोई माइक्रोफ़ोन नहीं मिला। माइक्रोफ़ोन जोड़ें।",
      microphoneInUse: "माइक्रोफ़ोन पहले से किसी दूसरे ऐप में इस्तेमाल हो रहा है।",
      startFailed: "रिकॉर्डिंग शुरू नहीं हो पाई। फिर से कोशिश करें।",
    },
  },
  linearMessageView: {
    retryModal: {
      title: "दूसरी सेटिंग्स से फिर कोशिश करें",
      description: "जवाब दोबारा बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "फिर कोशिश करें",
    },
    answerModal: {
      title: "AI मॉडल के रूप में जवाब दें",
      description: "AI जवाब बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "जनरेट करें",
      inputPlaceholder:
        "AI के लिए प्रॉम्प्ट लिखें। खाली छोड़ें तो AI खुद अपना जवाब बनाएगा।",
    },
  },
  debugView: {
    systemPrompt: "सिस्टम प्रॉम्प्ट",
    systemPromptTitle: "सिस्टम प्रॉम्प्ट (जनरेटेड)",
    systemPromptHint: "यह पूरे बातचीत थ्रेड का सिस्टम प्रॉम्प्ट है",
    systemMessage: "सिस्टम मैसेज",
    systemMessageHint: "यह बातचीत में डाला गया सिस्टम मैसेज है",
    copied: "कॉपी हो गया!",
    retryModal: {
      title: "दूसरी सेटिंग्स से फिर कोशिश करें",
      description: "जवाब दोबारा बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "फिर कोशिश करें",
    },
    answerModal: {
      title: "AI मॉडल के रूप में जवाब दें",
      description: "AI जवाब बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "जनरेट करें",
      inputPlaceholder:
        "AI के लिए प्रॉम्प्ट लिखें। खाली छोड़ें तो AI खुद अपना जवाब बनाएगा।",
    },
  },
  suggestedPrompts: {
    title: "मैं आपकी क्या मदद करूँ?",
    privateTitle: "आपका प्राइवेट AI असिस्टेंट",
    privateDescription: "बातचीत आपके अकाउंट में सेव और आपके सभी डिवाइस पर सिंक।",
    sharedTitle: "AI के साथ मिलकर काम करें",
    sharedDescription: "बातचीत बनाएँ और सुरक्षित लिंक से टीम के साथ शेयर करें।",
    publicTitle: "पब्लिक AI फ़ोरम से जुड़ें",
    publicDescription:
      "पब्लिक बातचीत सबको दिखती है। आइडिया शेयर करें और खुलकर बहस करें।",
    incognitoTitle: "बिना पहचान AI चैट",
    incognitoDescription: "सिर्फ़ आपके ब्राउज़र में सेव। न आपके अकाउंट में सेव, न सिंक।",
    more: "और",
    selectSkill: "स्किल चुनें",
    noPrompts: "इस स्किल के लिए कोई सुझाया गया प्रॉम्प्ट नहीं",
    showDetails: "डिटेल दिखाएँ",
    hideDetails: "डिटेल छिपाएँ",
    systemPromptLabel: "सिस्टम प्रॉम्प्ट",
    preferredModelLabel: "पसंदीदा मॉडल",
    categoryLabel: "कैटेगरी",
    suggestedPromptsLabel: "सुझाए गए प्रॉम्प्ट",
  },
  emptyState: {
    quickStart: "जल्दी शुरू करें",
    private: {
      brainstorm: "आइडिया सोचें",
      brainstormPrompt: "इसके लिए आइडिया सोचने में मेरी मदद करो...",
      writeDocument: "डॉक्यूमेंट लिखें",
      writeDocumentPrompt: "इस बारे में एक प्रोफ़ेशनल डॉक्यूमेंट लिखने में मदद करो...",
      helpWithCode: "कोड में मदद",
      helpWithCodePrompt: "मुझे इस कोड में मदद चाहिए...",
      research: "किसी विषय पर रिसर्च",
      researchPrompt: "इस बारे में रिसर्च करके जानकारी का सारांश दो...",
    },
    shared: {
      teamBrainstorm: "टीम ब्रेनस्टॉर्म",
      teamBrainstormPrompt: "चलो साथ मिलकर इस पर सोचते हैं...",
      projectPlan: "प्रोजेक्ट प्लानिंग",
      projectPlanPrompt: "इसके लिए प्रोजेक्ट प्लान करने में हमारी मदद करो...",
      discussion: "चर्चा शुरू करें",
      discussionPrompt: "चलो इस पर बात करते हैं...",
      shareIdeas: "आइडिया शेयर करें",
      shareIdeasPrompt: "मैं इस बारे में आइडिया शेयर करना और आगे बढ़ाना चाहता हूँ...",
    },
    incognito: {
      quickQuestion: "छोटा सा सवाल",
      quickQuestionPrompt: "मेरा इस बारे में एक छोटा सा सवाल है...",
      privateThought: "निजी विचार",
      privateThoughtPrompt: "मैं इस आइडिया को चुपचाप खंगालना चाहता हूँ...",
      experiment: "एक्सपेरिमेंट",
      experimentPrompt: "चलो कुछ आज़माकर देखते हैं...",
      sensitiveQuestion: "संवेदनशील सवाल",
      sensitiveQuestionPrompt: "मुझे एक संवेदनशील विषय पर सलाह चाहिए...",
    },
  },
  messageEditor: {
    placeholder: "अपना मैसेज एडिट करें...",
    hint: {
      branch: "ब्रांच बनाने के लिए",
      cancel: "रद्द करने के लिए",
    },
    titles: {
      branch: "बातचीत की ब्रांच बनाएँ",
      cancel: "एडिट रद्द करें",
    },
    buttons: {
      branch: "ब्रांच",
      branching: "ब्रांच बन रही है...",
      cancel: "रद्द करें",
    },
  },
  folderList: {
    confirmDelete:
      'फ़ोल्डर "{{folderName}}" हटाएँ और {{count}} चैट General में ले जाएँ?',
    enterFolderName: "फ़ोल्डर का नाम डालें:",
    newChatInFolder: "फ़ोल्डर में नई चैट",
    moveUp: "ऊपर ले जाएँ",
    moveDown: "नीचे ले जाएँ",
    renameFolder: "फ़ोल्डर का नाम बदलें",
    moveToFolder: "फ़ोल्डर में ले जाएँ",
    newSubfolder: "नया सबफ़ोल्डर",
    deleteFolder: "फ़ोल्डर हटाएँ",
    managePermissions: "अनुमतियाँ संभालें",
    manageSharing: "शेयरिंग संभालें",
    shareThread: "थ्रेड शेयर करें",
    today: "आज",
    lastWeek: "पिछले 7 दिन",
    lastMonth: "पिछले 30 दिन",
    older: "पुराने",
    folderNotFound: "फ़ोल्डर नहीं मिला",
    emptyFolder: "यहाँ अभी कोई चैट या फ़ोल्डर नहीं",
    createSubfolder: "सबफ़ोल्डर बनाएँ",
    rename: "नाम बदलें",
    changeIcon: "आइकन बदलें",
    delete: "हटाएँ",
    newFolder: "नया फ़ोल्डर",
    deleteDialog: {
      title: "फ़ोल्डर हटाएँ",
      description: 'क्या आप सच में "{{folderName}}" हटाना चाहते हैं?',
      descriptionWithThreads:
        'क्या आप सच में "{{folderName}}" हटाना चाहते हैं? इस फ़ोल्डर में {{count}} थ्रेड हैं, वे भी हट जाएँगे।',
    },
  },
  permissions: {
    folder: {
      title: "फ़ोल्डर अनुमतियाँ",
      description: "इस फ़ोल्डर की अनुमतियाँ संभालें",
    },
    thread: {
      title: "थ्रेड अनुमतियाँ",
      description: "इस थ्रेड की अनुमतियाँ संभालें",
    },
    view: {
      label: "देखने की अनुमति",
      description: "यह कंटेंट कौन देख और पढ़ सकता है",
    },
    manage: {
      label: "मैनेज करने की अनुमति",
      description: "कौन फ़ोल्डर एडिट कर सकता है और सबफ़ोल्डर बना सकता है",
    },
    edit: {
      label: "एडिट करने की अनुमति",
      description: "कौन थ्रेड की प्रॉपर्टी एडिट कर सकता है",
    },
    createThread: {
      label: "थ्रेड बनाने की अनुमति",
      description: "कौन इस फ़ोल्डर में नए थ्रेड बना सकता है",
    },
    post: {
      label: "पोस्ट करने की अनुमति",
      description: "कौन मैसेज पोस्ट कर सकता है",
    },
    moderate: {
      label: "मॉडरेशन की अनुमति",
      description: "कौन कंटेंट छिपा और मॉडरेट कर सकता है",
    },
    admin: {
      label: "एडमिन अनुमति",
      description: "कौन कंटेंट हटा सकता है और अनुमतियाँ संभाल सकता है",
    },
    // Legacy keys (kept for backwards compatibility)
    read: {
      label: "पढ़ने की अनुमति",
      description: "यह कंटेंट कौन देख और पढ़ सकता है",
    },
    write: {
      label: "लिखने की अनुमति",
      description: "कौन थ्रेड और फ़ोल्डर बना सकता है",
    },
    writePost: {
      label: "पोस्ट करने की अनुमति",
      description: "कौन थ्रेड में मैसेज पोस्ट कर सकता है",
    },
    roles: {
      public: "पब्लिक (सभी यूज़र)",
      customer: "सिर्फ़ ग्राहक",
      admin: "सिर्फ़ एडमिन",
    },
    visibility: {
      label: "इसे कौन देख सकता है?",
      description: "चुनें कि कौन से यूज़र रोल यह फ़ोल्डर/थ्रेड देख सकते हैं",
      public: "पब्लिक (सभी यूज़र)",
      customer: "सिर्फ़ ग्राहक",
      admin: "सिर्फ़ एडमिन",
    },
    addModerator: {
      label: "मॉडरेटर जोड़ें",
      placeholder: "यूज़र ID डालें...",
    },
    moderatorList: {
      label: "मौजूदा मॉडरेटर",
      empty: "अभी कोई मॉडरेटर नहीं जोड़ा गया",
    },
    errors: {
      emptyId: "यूज़र ID खाली नहीं हो सकती",
      invalidUuid: "यूज़र ID का फ़ॉर्मेट गलत है",
      duplicate: "यह यूज़र पहले से मॉडरेटर है",
    },
  },
  threadList: {
    deleteDialog: {
      title: "थ्रेड हटाएँ",
      description:
        'क्या आप सच में "{{title}}" हटाना चाहते हैं? यह वापस नहीं होगा और इस थ्रेड के सभी मैसेज हमेशा के लिए मिट जाएँगे।',
    },
  },
  shareDialog: {
    title: "थ्रेड शेयर करें",
    description: "इस थ्रेड के शेयर लिंक बनाएँ और संभालें",
    createLink: "शेयर लिंक बनाएँ",
    linkCreated: "शेयर लिंक बन गया!",
    linkCopied: "लिंक क्लिपबोर्ड पर कॉपी हो गया!",
    copyLink: "लिंक कॉपी करें",
    shareViaEmail: "ईमेल से शेयर करें",
    revokeLink: "रद्द करें",
    revoke: "रद्द करें",
    linkRevoked: "शेयर लिंक रद्द हो गया",
    revoked: "रद्द",
    noLinksYet: "अभी कोई शेयर लिंक नहीं। शेयर करने के लिए एक बनाएँ।",
    activeLinks: "चालू शेयर लिंक",
    existingLinks: "मौजूदा लिंक",
    linkSettings: "लिंक सेटिंग्स",
    newLinkSettings: "नए लिंक की सेटिंग्स",
    linkLabel: "लिंक लेबल (वैकल्पिक)",
    linkLabelPlaceholder: "जैसे टीम के साथ शेयर",
    allowPosting: "पोस्ट करने दें",
    allowPostingDescription: "पाने वाले थ्रेड में जवाब दे सकते हैं और हिस्सा ले सकते हैं",
    requireAuth: "लॉग इन ज़रूरी",
    requireAuthDescription: "सिर्फ़ लॉग इन किए हुए यूज़र यह लिंक खोल सकते हैं",
    viewOnly: "सिर्फ़ देखने के लिए",
    accessCount: "{{count}} बार खोला गया",
    accessCount_other: "{{count}} बार खोला गया",
    createdAt: "{{date}} को बना",
    lastAccessed: "आखिरी बार {{date}} को खोला गया",
    neverAccessed: "कभी नहीं खोला गया",
    emailSubject: "यह थ्रेड देखें: {{title}}",
    emailBody: "मुझे लगा आपको यह बातचीत पसंद आएगी: {{url}}\n\nथ्रेड: {{title}}",
    emailPlaceholder: "ईमेल पते डालें (कॉमा से अलग करें)",
    sendEmail: "ईमेल",
    emailSent: "ईमेल भेज दिया गया!",
    create: "बनाएँ",
    creating: "बन रहा है...",
    copied: "कॉपी हो गया!",
    close: "बंद करें",
    shareThread: "थ्रेड शेयर करें",
  },
  shared: {
    error: {
      title: "शेयर लिंक में गड़बड़ी",
      userError: "आपका सेशन वेरिफ़ाई नहीं हो पाया। फिर से कोशिश करें।",
      invalidToken:
        "यह शेयर लिंक गलत है या रद्द हो चुका है। जिसने यह लिंक शेयर किया, उनसे संपर्क करें।",
    },
  },
  threadedView: {
    expandReplies: "जवाब दिखाएँ",
    collapseReplies: "जवाब छिपाएँ",
    continueThread: "थ्रेड आगे देखें ({{count}} और {{replyText}})",
    reply: "जवाब",
    replies: "जवाब",
    retryModal: {
      title: "दूसरी सेटिंग्स से फिर कोशिश करें",
      description: "जवाब दोबारा बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "फिर कोशिश करें",
    },
    answerModal: {
      title: "AI मॉडल के रूप में जवाब दें",
      description: "AI जवाब बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "जनरेट करें",
      inputPlaceholder:
        "AI के लिए प्रॉम्प्ट लिखें। खाली छोड़ें तो AI खुद अपना जवाब बनाएगा।",
    },
    actions: {
      vote: "वोट",
      upvote: "अपवोट",
      downvote: "डाउनवोट",
      respondToAI: "इस AI मैसेज का जवाब किसी दूसरी AI स्किल से दिलवाएँ",
      loadingAudio: "ऑडियो लोड हो रहा है...",
      stopAudio: "ऑडियो रोकें",
      playAudio: "ऑडियो चलाएँ",
      cancelLoading: "लोडिंग रद्द करें",
      stop: "रोकें",
      play: "चलाएँ",
      cancel: "रद्द करें",
      reply: "जवाब दें",
      replyToMessage: "इस मैसेज का जवाब दें (नई ब्रांच बनेगी)",
      edit: "एडिट करें",
      editMessage: "यह मैसेज एडिट करें (नई ब्रांच बनेगी)",
      retry: "फिर कोशिश करें",
      retryWithDifferent: "दूसरे मॉडल/स्किल से फिर कोशिश करें",
      answerAsAI: "AI के रूप में जवाब दें",
      generateAIResponse: "AI जवाब बनाएँ",
      share: "शेयर करें",
      copyPermalink: "परमालिंक कॉपी करें",
      delete: "हटाएँ",
      deleteMessage: "यह मैसेज हटाएँ",
      parent: "पैरेंट",
    },
    userFallback: "यूज़र",
    assistantFallback: "असिस्टेंट",
    youLabel: "आप",
    anonymous: "अनाम",
    authorWithId: "{{name}} [{{id}}]",
  },
  flatView: {
    postNumber: "पोस्ट #{{number}}",
    postsById: "इस ID की {{count}} पोस्ट",
    idLabel: "ID: {{id}}",
    anonymous: "अनाम",
    youLabel: "आप",
    assistantFallback: "असिस्टेंट",
    replyingTo: "इसका जवाब:",
    replies: "जवाब:",
    clickToCopyRef: "रेफ़रेंस कॉपी करने के लिए क्लिक करें",
    timestamp: {
      sun: "रवि",
      mon: "सोम",
      tue: "मंगल",
      wed: "बुध",
      thu: "गुरु",
      fri: "शुक्र",
      sat: "शनि",
      format:
        "{{day}}/{{month}}/{{year}}({{dayName}}){{hours}}:{{mins}}:{{secs}}",
    },
    retryModal: {
      title: "दूसरी सेटिंग्स से फिर कोशिश करें",
      description: "जवाब दोबारा बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "फिर कोशिश करें",
    },
    answerModal: {
      title: "AI मॉडल के रूप में जवाब दें",
      description: "AI जवाब बनाने के लिए मॉडल और स्किल चुनें",
      confirmLabel: "जनरेट करें",
      inputPlaceholder:
        "AI के लिए प्रॉम्प्ट लिखें। खाली छोड़ें तो AI खुद अपना जवाब बनाएगा।",
    },
    actions: {
      loadingAudio: "ऑडियो लोड हो रहा है...",
      stopAudio: "ऑडियो रोकें",
      playAudio: "ऑडियो चलाएँ (+{{cost}} क्रेडिट)",
      cancelLoading: "लोडिंग रद्द करें",
      stop: "रोकें",
      play: "चलाएँ",
      reply: "जवाब दें",
      replyToMessage: "इस मैसेज का जवाब दें (नई ब्रांच बनेगी)",
      edit: "एडिट करें",
      editMessage: "यह मैसेज एडिट करें (नई ब्रांच बनेगी)",
      retry: "फिर कोशिश करें",
      retryWithDifferent: "दूसरे मॉडल/स्किल से फिर कोशिश करें",
      answerAsAI: "AI के रूप में जवाब दें",
      generateAIResponse: "AI जवाब बनाएँ",
      insertQuote: "कोट कैरेक्टर '>' डालें",
      copyReference: "रेफ़रेंस लिंक कॉपी करें",
      delete: "हटाएँ",
      deleteMessage: "यह मैसेज हटाएँ",
    },
  },
  welcomeTour: {
    authDialog: {
      title: "प्राइवेट और शेयर्ड फ़ोल्डर अनलॉक करें",
      description:
        "प्राइवेट और शेयर्ड फ़ोल्डर के लिए साइन अप या लॉग इन करें। आपकी चैट हर डिवाइस पर सिंक रहेंगी।",
      continueTour: "टूर जारी रखें",
      signUp: "साइन अप / लॉग इन",
    },
    welcome: {
      title: "{{appName}} में आपका स्वागत है!",
      description:
        "AI सेंसरशिप से आज़ादी। GPT-5.1, Claude Sonnet और UncensoredLM इस्तेमाल करें, जो मुख्यधारा के इंटरनेट से बैन की गई किताबों और दस्तावेज़ों पर ट्रेन हुआ है। प्राइवेट, गुमनाम या पब्लिक, जैसे चाहें चैट करें। आपका प्लेटफ़ॉर्म, आपके नियम।",
      subtitle: "चलिए देखते हैं हम अलग क्यों हैं:",
    },
    modelSelector: {
      title: "अपना AI मॉडल चुनें",
      description:
        "ChatGPT की तरह आप एक ही AI में बँधे नहीं हैं। GPT-5.1, Claude Sonnet, DeepSeek और Gab Arya व UncensoredLM जैसे अनसेंसर्ड मॉडल के बीच स्विच करें। हर मॉडल का नज़रिया और ताकत अलग है।",
      tip: "सेफ़्टी के लिए मेनस्ट्रीम, सच के लिए अनसेंसर्ड। ज़रूरत के हिसाब से मिलाकर इस्तेमाल करें।",
    },
    aiCompanion: {
      title: "अपना AI कंपैनियन चुनें",
      description:
        "अपने AI कंपैनियन से मिलने के लिए यहाँ क्लिक करें। हर एक की अपनी पर्सनैलिटी है और उसके लिए सबसे अच्छा AI मॉडल अपने आप चुना जाता है। बाद में आप कभी भी बदल सकते हैं।",
      tip: "👆 खोलने के लिए क्लिक करें और अपना पहला कंपैनियन चुनें!",
    },
    modelSelectorFavorites: {
      title: "पसंदीदा पर स्टार लगाएँ",
      description:
        "अपना AI टूलकिट बनाएँ। सेफ़ सवालों के लिए मेनस्ट्रीम मॉडल और बिना रोक-टोक बातचीत के लिए अनसेंसर्ड मॉडल पर स्टार लगाएँ। जो ज़रूरी है, वह एक क्लिक पर।",
    },
    modelSelectorShowAll: {
      title: "सभी मॉडल देखने के लिए खोलें",
      description:
        "पूरी लाइब्रेरी आपके सामने। मेनस्ट्रीम और अनसेंसर्ड की तुलना करें, कोडिंग या क्रिएटिविटी के खास मॉडल खोजें, देखें ChatGPT आपको क्या इस्तेमाल नहीं करने देता।",
    },
    modelSelectorSearch: {
      title: "मॉडल सर्च करें",
      description:
        "जो चाहिए, वही ढूँढें। नाम, प्रोवाइडर या क्षमता से सर्च करें। बिना कंटेंट पाबंदी वाले मॉडल देखने के लिए 'uncensored' सर्च करके देखें।",
    },
    modelSelectorGroup: {
      title: "प्रोवाइडर और कैटेगरी के हिसाब से",
      description:
        "मॉडल कंपनी (OpenAI, Anthropic, Gab) या काम (Uncensored, Coding, Creative) के हिसाब से देखें। जानें हर प्रोवाइडर क्या देता है।",
    },
    characterSelector: {
      title: "AI की स्किल कस्टमाइज़ करें",
      description:
        "स्किल तय करती है कि AI कैसे जवाब दे। बिल्ट-इन स्टाइल में से चुनें या अपने निर्देश, टोन और पसंदीदा मॉडल के साथ अपनी स्किल बनाएँ। AI आपके तरीके से काम करे।",
      tip: "कोई भी स्किल, कोई भी मॉडल। अनसेंसर्ड मॉडल के साथ प्रोफ़ेशनल टोन? हो गया।",
    },
    characterSelectorFavorites: {
      title: "अपनी स्किल पर स्टार लगाएँ",
      description:
        "अपने पसंदीदा बातचीत स्टाइल तक तुरंत पहुँचें। जो स्किल सबसे ज़्यादा इस्तेमाल करते हैं, उन पर स्टार लगाएँ।",
    },
    characterSelectorShowAll: {
      title: "सभी स्किल देखने के लिए खोलें",
      description:
        "पूरी स्किल लाइब्रेरी देखें। अलग-अलग काम और वर्कफ़्लो के लिए जितनी चाहें उतनी अपनी स्किल बनाएँ।",
    },
    characterSelectorSearch: {
      title: "स्किल सर्च करें",
      description: "सही स्टाइल फटाफट ढूँढें। नाम, कैटेगरी या विवरण से सर्च करें।",
    },
    characterSelectorGroup: {
      title: "स्रोत और कैटेगरी के हिसाब से",
      description:
        "स्रोत (बिल्ट-इन, आपकी अपनी, कम्युनिटी) या कैटेगरी (क्रिएटिव, टेक्निकल, प्रोफ़ेशनल) के हिसाब से देखें। जो आपके काम का हो, वह ढूँढें।",
    },
    rootFolders: {
      title: "4 प्राइवेसी मोड",
      description: "अपना डेटा आपके कंट्रोल में। गुमनाम से लेकर टीम वर्क तक चुनें:",
      private: {
        name: "प्राइवेट",
        suffix: "सिंक होने वाला वर्कस्पेस",
      },
      incognito: {
        name: "इनकॉग्निटो",
        suffix: "हिस्ट्री सिर्फ़ ब्राउज़र में",
      },
      shared: {
        name: "शेयर्ड",
        suffix: "टीम के साथ काम",
      },
      public: {
        name: "पब्लिक",
        suffix: "खुला फ़ोरम",
      },
    },
    incognitoFolder: {
      name: "इनकॉग्निटो",
      suffix: "फ़ोल्डर",
      description:
        "इनकॉग्निटो हिस्ट्री सिर्फ़ आपके ब्राउज़र में रहती है। जवाब पाने के लिए आपके मैसेज हमारे सर्वर से होकर AI प्रोवाइडर तक जाते हैं। हम उन मैसेज को कभी सेव नहीं करते। तकनीकी वजहों से हम AI की बनाई मीडिया फ़ाइलें कुछ समय के लिए सेव करते हैं। अकाउंट की ज़रूरत नहीं।",
      note: "अकाउंट की ज़रूरत नहीं • हिस्ट्री सिर्फ़ आपके ब्राउज़र में",
    },
    publicFolder: {
      name: "पब्लिक",
      suffix: "फ़ोल्डर",
      description:
        "खुला AI फ़ोरम। AI और असली लोगों से बात करें। क्या पढ़ना है, आप तय करते हैं। हम सिर्फ़ वही हटाते हैं जो कानून या हमारी शर्तें तोड़ता है।",
      note: "कोई अकाउंट नहीं • अभिव्यक्ति की आज़ादी • कम्युनिटी चर्चा",
    },
    privateFolder: {
      name: "प्राइवेट",
      suffix: "फ़ोल्डर",
      description:
        "आपका निजी AI वर्कस्पेस। हर डिवाइस पर सिंक, सबफ़ोल्डर में व्यवस्थित। लंबे प्रोजेक्ट बनाएँ, रिसर्च सेव करें, कहीं से भी खोलें।",
      authPrompt: "अकाउंट ज़रूरी:",
      login: "लॉग इन करें",
      signUp: "साइन अप करें",
    },
    sharedFolder: {
      name: "शेयर्ड",
      suffix: "फ़ोल्डर",
      description:
        "कंट्रोल के साथ मिलकर काम। चुनी हुई बातचीत लिंक से शेयर करें, बारीक अनुमतियों के साथ। टीम प्रोजेक्ट, एक्सपर्ट की राय या साझा रिसर्च के लिए एकदम सही।",
      authPrompt: "अकाउंट ज़रूरी:",
      login: "लॉग इन करें",
      signUp: "साइन अप करें",
    },
    newChatButton: {
      title: "नई बातचीत शुरू करें",
      description:
        "नई चैट शुरू करने के लिए यहाँ क्लिक करें। हर बातचीत अपने आप मौजूदा फ़ोल्डर में सेव होती है, ताकि सब व्यवस्थित रहे।",
      tip: "हर फ़ोल्डर की चैट हिस्ट्री अलग रहती है।",
    },
    sidebarLogin: {
      title: "फ़्री अकाउंट बनाएँ",
      description:
        "प्राइवेट और शेयर्ड फ़ोल्डर अनलॉक करें, हर डिवाइस पर सिंक करें, पसंदीदा मॉडल और स्किल सेव करें। इनकॉग्निटो और पब्लिक बिना अकाउंट के भी चलते हैं।",
      tip: "गुमनाम रहें या सब कुछ सिंक करें। फ़ैसला आपका।",
    },
    subscriptionButton: {
      title: "क्रेडिट और सब्सक्रिप्शन",
      description:
        "ChatGPT में जो कुछ है, वह सब, साथ में अनसेंसर्ड मॉडल, पब्लिक फ़ोरम और असली प्राइवेसी। {{price}} में हर महीने {{credits}} क्रेडिट। हर मॉडल शामिल।",
      tip: "एक सब्सक्रिप्शन। मेनस्ट्रीम और अनसेंसर्ड मॉडल।",
    },
    chatInput: {
      title: "अपना मैसेज लिखें",
      description: "टेक्स्ट बॉक्स में लिखें और AI को मैसेज भेजने के लिए Enter दबाएँ।",
      tip: "बिना भेजे नई लाइन के लिए Shift+Enter दबाएँ।",
    },
    voiceInput: {
      title: "वॉइस रिकॉर्डिंग",
      description:
        "रिकॉर्डिंग शुरू करने के लिए माइक्रोफ़ोन पर क्लिक करें। पूरा होने पर चुनें कि क्या करना है:",
      options: {
        transcribe: "टेक्स्ट में बदलें: आवाज़ को एडिट होने वाले टेक्स्ट में बदलता है",
        sendAudio: "वॉइस के रूप में भेजें: AI आपकी असली आवाज़ सुनता है",
        pauseResume: "रिकॉर्डिंग कभी भी रोकें/जारी रखें",
      },
    },
    callMode: {
      title: "कॉल मोड",
      description:
        "आवाज़ से आवाज़ वाली बातचीत चालू करें। चालू होने पर AI टेक्स्ट-टू-स्पीच से जवाब अपने आप बोलकर सुनाएगा।",
      tip: "हाथ खाली रखकर बातचीत के लिए बढ़िया। हर मॉडल के लिए चालू/बंद करें।",
    },
    complete: {
      title: "आप तैयार हैं!",
      description:
        "अब आपके पास मेनस्ट्रीम और अनसेंसर्ड AI मॉडल, कई प्राइवेसी मोड और अपने डेटा पर पूरा कंट्रोल है। AI सेंसरशिप से आज़ाद हों। चैट शुरू करें!",
      help: "मदद चाहिए? किसी भी मॉडल से पूछें। वे मदद के लिए ही हैं।",
    },
    authUnlocked: {
      unlocked: "फ़ोल्डर अनलॉक हो गया!",
      privateDescription:
        "आपका प्राइवेट फ़ोल्डर अब चालू है। सारी चैट हर डिवाइस पर सिंक होती हैं और सबफ़ोल्डर में व्यवस्थित रहती हैं।",
      privateNote: "चल रहे प्रोजेक्ट और निजी रिसर्च के लिए एकदम सही।",
      sharedDescription:
        "शेयर्ड फ़ोल्डर अनलॉक हो गया! बातचीत बनाएँ और बारीक अनुमति कंट्रोल के साथ लिंक से शेयर करें।",
      sharedNote: "टीम के साथ काम और एक्सपर्ट की राय के लिए बढ़िया।",
    },
    buttons: {
      back: "वापस",
      close: "बंद करें",
      last: "पूरा करें",
      next: "आगे",
      skip: "टूर छोड़ें",
    },
  },
};
