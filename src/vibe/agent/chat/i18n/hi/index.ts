import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "चैट",
  tags: {
    threads: "थ्रेड",
    folders: "फ़ोल्डर",
    files: "फ़ाइलें",
    messages: "मैसेज",
    characters: "स्किल",
    memories: "मेमोरी",
    favorites: "पसंदीदा",
    credits: "क्रेडिट",
    balance: "बैलेंस",
    permissions: "अनुमतियाँ",
    hotkey: "हॉटकी",
    cli: "CLI",
    speech: "वॉइस",
    sharing: "शेयरिंग",
    settings: "सेटिंग्स",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "प्राइवेट",
      shared: "शेयर्ड",
      public: "पब्लिक",
      incognito: "इनकॉग्निटो",
      background: "बैकग्राउंड",
      remote: "रिमोट",
    },
    foldersShort: {
      private: "प्राइवेट",
      shared: "शेयर्ड",
      public: "पब्लिक",
      incognito: "इनकॉग्निटो",
      background: "बैकग्राउंड",
      remote: "रिमोट",
    },
  },
  enums: {
    role: {
      user: "यूज़र",
      assistant: "असिस्टेंट",
      system: "सिस्टम",
      tool: "टूल",
      error: "एरर",
    },
    threadModerationStatus: {
      visible: "दिखाई दे रहा है",
      underReview: "समीक्षा में",
      removed: "हटाया गया",
    },
    threadReportReason: {
      spam: "स्पैम",
      illegal: "गैरकानूनी कंटेंट",
      abuse: "गाली-गलौज या उत्पीड़न",
      csamFlag: "बाल सुरक्षा की चिंता",
      other: "अन्य",
    },
    threadModerationAction: {
      dismiss: "रिपोर्ट खारिज करें (बहाल करें)",
      remove: "कंटेंट हटाएँ",
      banAuthor: "हटाएँ और लेखक को बैन करें",
    },
    threadStatus: {
      active: "सक्रिय",
      archived: "आर्काइव",
      deleted: "हटाया गया",
    },
    viewMode: {
      linear: "लीनियर",
      threaded: "थ्रेडेड",
      flat: "फ़्लैट",
      debug: "डीबग",
    },
  },
  components: {
    sidebar: {
      login: "लॉग इन",
      logout: "लॉग आउट",
      footer: {
        account: "अकाउंट",
        profile: "प्रोफ़ाइल",
        balance: "बैलेंस",
        buy: "खरीदें",
        freeCreditsLeft: "फ़्री क्रेडिट",
      },
    },
    credits: {
      credit: "{{count}} क्रेडिट",
      credits: "{{count}} क्रेडिट",
    },
    navigation: {
      subscription: "सब्सक्रिप्शन और क्रेडिट",
      referral: "रेफ़रल प्रोग्राम",
      help: "मदद",
      about: "हमारे बारे में",
    },
    confirmations: {
      deleteMessage: "क्या आप सच में यह मैसेज हटाना चाहते हैं?",
    },
    welcomeTour: {
      authDialog: {
        title: "प्राइवेट और शेयर्ड फ़ोल्डर इस्तेमाल करें",
        description:
          "प्राइवेट और शेयर्ड फ़ोल्डर पाने के लिए साइन अप या लॉग इन करें। आपकी चैट सभी डिवाइस पर सिंक रहेंगी।",
        continueTour: "टूर जारी रखें",
        signUp: "साइन अप / लॉग इन",
      },
      buttons: {
        back: "वापस",
        close: "बंद करें",
        last: "पूरा करें",
        next: "आगे",
        skip: "छोड़ें",
      },
      welcome: {
        title: "{{appName}} में स्वागत है!",
        description:
          "प्राइवेसी-फ़र्स्ट AI प्लेटफ़ॉर्म। {{modelCount}} मॉडल, फ़िल्टर आपके हाथ में और अभिव्यक्ति की आज़ादी।",
        subtitle: "शुरू करने के लिए एक छोटा टूर लेते हैं।",
      },
      aiCompanion: {
        title: "अपना AI कंपैनियन चुनें",
        description:
          "{{modelCount}} AI मॉडल में से चुनें: मुख्यधारा, ओपन-सोर्स और अनसेंसर्ड, सब यहाँ हैं।",
        tip: "मॉडल सिलेक्टर खोलने के लिए क्लिक करें और अपना कंपैनियन चुनें।",
      },
      rootFolders: {
        title: "आपके चैट फ़ोल्डर",
        description: "अपनी चैट अलग-अलग फ़ोल्डर में रखें। हर फ़ोल्डर की प्राइवेसी अलग है:",
        private: {
          name: "प्राइवेट",
          suffix: "सिर्फ़ आप देख सकते हैं",
        },
        incognito: {
          name: "इनकॉग्निटो",
          suffix: "कोई हिस्ट्री सेव नहीं होती",
        },
        shared: {
          name: "शेयर्ड",
          suffix: "दूसरों के साथ मिलकर काम करें",
        },
        public: {
          name: "पब्लिक",
          suffix: "सबको दिखता है",
        },
      },
      privateFolder: {
        name: "प्राइवेट",
        suffix: "फ़ोल्डर",
        description:
          "आपकी प्राइवेट चैट सिर्फ़ आपको दिखती हैं। संवेदनशील विषयों के लिए एकदम सही।",
      },
      incognitoFolder: {
        name: "इनकॉग्निटो",
        suffix: "फ़ोल्डर",
        description:
          "बिना सर्वर पर हिस्ट्री सेव किए चैट करें। मैसेज आपके ब्राउज़र में लोकल रहते हैं और आप हटाएँ तब तक बने रहते हैं।",
        note: "इनकॉग्निटो सेशन में हमारे सर्वर पर कोई डेटा सेव नहीं होता (जनरेट किया गया मीडिया तकनीकी कारणों से कुछ समय के लिए सेव रहता है)।",
      },
      sharedFolder: {
        name: "शेयर्ड",
        suffix: "फ़ोल्डर",
        description: "इस फ़ोल्डर का एक्सेस शेयर करके चुनिंदा लोगों के साथ मिलकर काम करें।",
      },
      publicFolder: {
        name: "पब्लिक",
        suffix: "फ़ोल्डर",
        description:
          "अपनी AI बातचीत दुनिया के साथ शेयर करें। दूसरे आपके थ्रेड देख सकते हैं और फ़ोर्क कर सकते हैं।",
        note: "पब्लिक में जो भी है, वह सभी यूज़र और सर्च इंजन को दिखता है।",
      },
      newChatButton: {
        title: "नई चैट शुरू करें",
        description: "किसी भी फ़ोल्डर में नई बातचीत शुरू करने के लिए यहाँ क्लिक करें।",
      },
      sidebarLogin: {
        title: "और पाने के लिए साइन इन करें",
        description:
          "फ़्री अकाउंट बनाएँ और प्राइवेट व शेयर्ड फ़ोल्डर पाएँ, अपनी बातचीत की हिस्ट्री सभी डिवाइस पर सिंक करें, और AI को आपकी बातें याद रखने दें।",
        tip: "साइन अप फ़्री है!",
      },
      subscriptionButton: {
        title: "क्रेडिट और सब्सक्रिप्शन",
        description:
          "सिर्फ़ {{price}}/महीना में सब्सक्रिप्शन के साथ हर महीने {{credits}} क्रेडिट पाएँ। फ़्री अकाउंट को हर महीने {{freeCredits}} क्रेडिट मिलते हैं, न्यूज़लेटर के साथ {{freeCreditsMax}}।",
      },
      chatInput: {
        title: "अपना मैसेज लिखें",
        description:
          "यहाँ अपना मैसेज लिखें और अपने AI कंपैनियन से चैट करने के लिए Enter दबाएँ या भेजें पर क्लिक करें।",
        tip: "नई लाइन के लिए Shift+Enter दबाएँ। आप फ़ाइलें और इमेज भी अटैच कर सकते हैं।",
      },
      voiceInput: {
        title: "वॉइस इनपुट",
        description: "माइक्रोफ़ोन से अपने AI कंपैनियन से बोलकर बात करें:",
        options: {
          transcribe: "बोली को टेक्स्ट में बदलें",
          sendAudio: "ऑडियो सीधे AI को भेजें",
          pauseResume: "रिकॉर्डिंग रोकें और फिर शुरू करें",
        },
      },
      callMode: {
        title: "कॉल मोड",
        description:
          "हैंड्स-फ़्री, आवाज़ से चलने वाली बातचीत के लिए कॉल मोड चालू करें। AI के जवाब रियल-टाइम में मिलते हैं।",
        tip: "चलते-फिरते या टाइप करने से ज़्यादा बोलना पसंद हो, तब एकदम सही।",
      },
      complete: {
        title: "सब तैयार है!",
        description: "टूर पूरा हुआ! अब अपने AI कंपैनियन से चैट शुरू करें।",
        help: "मदद चाहिए? साइडबार में कभी भी सवालिया निशान आइकन पर क्लिक करें।",
      },
      authUnlocked: {
        unlocked: "अनलॉक हो गया!",
        privateDescription:
          "आपका प्राइवेट फ़ोल्डर अब उपलब्ध है। यहाँ की सारी चैट सिर्फ़ आपको दिखती हैं।",
        privateNote: "प्राइवेट चैट आपके सभी डिवाइस पर अपने आप सिंक होती हैं।",
        sharedDescription:
          "आपका शेयर्ड फ़ोल्डर अब उपलब्ध है। दूसरों को बुलाएँ और AI बातचीत पर साथ मिलकर काम करें।",
        sharedNote: "आपके शेयर्ड फ़ोल्डर और थ्रेड का एक्सेस किसे मिले, यह आप तय करते हैं।",
      },
    },
  },
  selector: {
    loading: "लोड हो रहा है...",
    best: "सबसे बढ़िया मैच",
    free: "फ़्री",
    creditsSingle: "1 क्रेडिट",
    creditsExact: "{{cost}} क्रेडिट",
    modelOnly: "सिर्फ़ मॉडल",
    editModelSettings: "मॉडल सेटिंग्स बदलें",
    editSettings: "सेटिंग्स बदलें",
    switchSkill: "स्किल बदलें",
    editSkill: "स्किल एडिट करें",
    delete: "हटाएँ",
    autoSelectedModel: "फ़िल्टर के हिसाब से",
    manualSelectedModel: "खुद चुना हुआ",
    intelligence: "इंटेलिजेंस",
    contentFilter: "कंटेंट",
    maxPrice: "अधिकतम कीमत",
    modelSelection: "मॉडल चुनें",
    autoModeDescription: "आपके फ़िल्टर के हिसाब से सबसे अच्छा मॉडल चुना जाता है",
    manualModeDescription: "कोई खास मॉडल खुद चुनें",
    autoMode: "फ़िल्टर के हिसाब से",
    manualMode: "मैनुअल",
    allModelsCount: "सभी {{count}} मॉडल",
    filteredModelsCount: "{{count}} मॉडल फ़िल्टर से मैच करते हैं",
    showFiltered: "फ़िल्टर किए हुए दिखाएँ",
    showAllModels: "सभी मॉडल दिखाएँ",
    showLess: "कम दिखाएँ",
    showMore: "{{remaining}} और दिखाएँ",
    showLegacyModels_one: "{{count}} लेगेसी मॉडल दिखाएँ",
    showLegacyModels_other: "{{count}} लेगेसी मॉडल दिखाएँ",
    noMatchingModels: "कोई मैचिंग मॉडल नहीं",
    noModelsWarning: "आपके फ़िल्टर से कोई मॉडल मैच नहीं करता",
    useOnce: "एक बार इस्तेमाल करें",
    saveAsDefault: "पसंदीदा में जोड़ें",
    deleteSetup: "सेटअप हटाएँ",
    content: "कंटेंट खोजें...",
    characterSetup: "स्किल सेटअप",
    noResults: "कोई नतीजा नहीं",
    add: "पसंदीदा में जोड़ें",
    added: "जुड़ गया",
    addNew: "नया जोड़ें",
    searchSkills: "स्किल खोजें...",
    createCustom: "कस्टम बनाएँ",
    customizeSettings: "सेटिंग्स कस्टमाइज़ करें",
    requirements: {
      characterConflict: "स्किल की शर्तों में टकराव",
      tooLow: "बहुत कम",
      tooHigh: "बहुत ज़्यादा",
      min: "न्यूनतम",
      max: "अधिकतम",
    },
  },
  common: {
    newChat: "नई चैट",
    privateChats: "प्राइवेट चैट",
    search: "सर्च",
    delete: "हटाएँ",
    cancel: "रद्द करें",
    save: "सेव करें",
    edit: "एडिट करें",
    settings: "सेटिंग्स",
    close: "बंद करें",
    toggleSidebar: "साइडबार खोलें/बंद करें",
    lightMode: "लाइट मोड",
    darkMode: "डार्क मोड",
    searchPlaceholder: "सर्च करें...",
    searchThreadsPlaceholder: "थ्रेड सर्च करें...",
    searchResults: "सर्च के नतीजे",
    noChatsFound: "कोई चैट नहीं मिली",
    noThreadsFound: "कोई थ्रेड नहीं मिला",
    enableTTSAutoplay: "TTS ऑटोप्ले चालू करें",
    disableTTSAutoplay: "TTS ऑटोप्ले बंद करें",
    selector: {
      country: "देश",
      language: "भाषा",
    },
    copyButton: {
      copied: "कॉपी हो गया!",
      copyToClipboard: "क्लिपबोर्ड पर कॉपी करें",
      copyAsMarkdown: "Markdown के रूप में कॉपी करें",
      copyAsText: "टेक्स्ट के रूप में कॉपी करें",
    },
    assistantMessageActions: {
      cancelLoading: "लोडिंग रद्द करें",
      stopAudio: "ऑडियो रोकें",
      playAudio: "ऑडियो चलाएँ",
      answerAsAI: "AI मॉडल के रूप में जवाब दें",
      deleteMessage: "मैसेज हटाएँ",
    },
    characterSelector: {
      placeholder: "स्किल चुनें",
      addNewLabel: "कस्टम स्किल बनाएँ",
      grouping: {
        bySource: "सोर्स के हिसाब से",
        byCategory: "कैटेगरी के हिसाब से",
        sourceLabels: {
          builtIn: "बिल्ट-इन",
          my: "मेरी स्किल",
          community: "कम्युनिटी",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "कस्टम स्किल बनाएँ",
        fields: {
          name: {
            label: "नाम",
            placeholder: "स्किल का नाम लिखें",
          },
          icon: {
            label: "आइकन (इमोजी)",
            placeholder: "😊",
          },
          description: {
            label: "विवरण",
            placeholder: "स्किल का छोटा विवरण",
          },
          systemPrompt: {
            label: "सिस्टम प्रॉम्प्ट",
            placeholder: "तय करें कि स्किल कैसे बर्ताव करे...",
          },
          category: {
            label: "कैटेगरी",
          },
        },
        createCategory: "कैटेगरी बनाएँ",
        cancel: "रद्द करें",
        create: "स्किल बनाएँ",
      },
      addCategoryDialog: {
        title: "कैटेगरी बनाएँ",
        fields: {
          name: {
            label: "कैटेगरी का नाम",
            placeholder: "कैटेगरी का नाम लिखें",
          },
          icon: {
            label: "आइकन (इमोजी)",
            placeholder: "📁",
          },
        },
        cancel: "रद्द करें",
        create: "कैटेगरी बनाएँ",
      },
    },
  },
  actions: {
    newChatInFolder: "फ़ोल्डर में नई चैट",
    newFolder: "नया फ़ोल्डर",
    deleteFolder: "फ़ोल्डर हटाएँ",
    deleteMessage: "मैसेज हटाएँ",
    deleteThisMessage: "यह मैसेज हटाएँ",
    searchEnabled: "सर्च चालू है",
    searchDisabled: "सर्च बंद है",
    answerAsAI: "AI मॉडल के रूप में जवाब दें",
    retry: "दूसरे मॉडल/स्किल से दोबारा कोशिश करें",
    branch: "यहाँ से बातचीत की नई ब्रांच बनाएँ",
    editMessage: "मैसेज एडिट करें",
    stopAudio: "ऑडियो प्लेबैक रोकें",
    playAudio: "ऑडियो चलाएँ",
    copyContent: "क्लिपबोर्ड पर कॉपी करें",
  },
  dialogs: {
    searchAndCreate: "सर्च और बनाएँ",
    deleteChat: '"{{title}}" चैट हटाएँ?',
    deleteFolderConfirm:
      '"{{name}}" फ़ोल्डर हटाएँ और {{count}} चैट General में ले जाएँ?',
  },
  views: {
    linearView: "लीनियर व्यू (ChatGPT स्टाइल)",
    threadedView: "थ्रेडेड व्यू (Reddit/Discord स्टाइल)",
    flatView: "फ़्लैट व्यू (4chan स्टाइल)",
    debugView: "डीबग व्यू (सिस्टम प्रॉम्प्ट के साथ)",
  },

  screenshot: {
    capturing: "कैप्चर हो रहा है...",
    capture: "स्क्रीनशॉट लें",
    failed: "स्क्रीनशॉट नहीं लिया जा सका",
    failedWithMessage: "स्क्रीनशॉट नहीं लिया जा सका: {{message}}",
    tryAgain: "स्क्रीनशॉट नहीं लिया जा सका। दोबारा कोशिश करें।",
    noMessages: "चैट मैसेज वाला हिस्सा नहीं मिला। पक्का करें कि चैट में मैसेज मौजूद हैं।",
    quotaExceeded: "स्टोरेज कोटा पूरा हो गया। स्क्रीनशॉट बहुत बड़ा है।",
    canvasError: "स्क्रीनशॉट को इमेज फ़ॉर्मैट में नहीं बदला जा सका।",
  },
  errors: {
    noResponse:
      "AI से कोई जवाब नहीं मिला। रिक्वेस्ट पूरी हुई, पर कंटेंट खाली आया। दोबारा कोशिश करें।",
    noStream: "जवाब स्ट्रीम नहीं हो सका: कोई रीडर उपलब्ध नहीं",
    saveFailed: "एडिट सेव नहीं हो सका",
    branchFailed: "ब्रांच नहीं बन सकी",
    retryFailed: "दोबारा कोशिश नहीं हो सकी",
    answerFailed: "जवाब नहीं दिया जा सका",
    deleteFailed: "हटाया नहीं जा सका",
  },
  errorTypes: {
    streamError: "स्ट्रीम एरर",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "स्पीच-टू-टेक्स्ट एंडपॉइंट उपलब्ध नहीं है",
      "failed-to-start": "रिकॉर्डिंग शुरू नहीं हो सकी",
      "permission-denied":
        "माइक्रोफ़ोन एक्सेस ब्लॉक है। ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें और पेज रीलोड करें।",
      "permission-denied-ios":
        "माइक्रोफ़ोन ब्लॉक है। Settings → Safari → Microphone में जाकर इस साइट को अनुमति दें।",
      "permission-denied-android":
        "माइक्रोफ़ोन ब्लॉक है। एड्रेस बार में लॉक आइकन दबाएँ → Site settings → Microphone → Allow चुनें।",
      "permission-denied-mac":
        "माइक्रोफ़ोन ब्लॉक है। System Settings → Privacy & Security → Microphone खोलें और अपना ब्राउज़र चालू करें।",
      "permission-dismissed":
        "माइक्रोफ़ोन का प्रॉम्प्ट बंद हो गया। माइक दोबारा दबाएँ और Allow चुनें।",
      "permission-denied-site":
        "इस साइट के लिए माइक्रोफ़ोन ब्लॉक है। एड्रेस बार के बाईं ओर के आइकन पर क्लिक करें → Microphone → Allow चुनें, फिर दोबारा कोशिश करें।",
      "permission-denied-windows":
        "माइक्रोफ़ोन ब्लॉक है। Settings → Privacy → Microphone खोलें और देखें कि आपके ब्राउज़र को अनुमति है।",
      "no-microphone":
        "कोई माइक्रोफ़ोन नहीं मिला। माइक्रोफ़ोन या हेडसेट जोड़ें और दोबारा कोशिश करें।",
      "microphone-in-use":
        "आपका माइक्रोफ़ोन किसी दूसरे ऐप में इस्तेमाल हो रहा है। उसे बंद करें और दोबारा कोशिश करें।",
      "not-supported":
        "आपका ब्राउज़र माइक्रोफ़ोन एक्सेस सपोर्ट नहीं करता। Chrome, Firefox या Safari आज़माएँ।",
      "transcription-failed": "ऑडियो को टेक्स्ट में नहीं बदला जा सका",
      "audio-too-short":
        "रिकॉर्डिंग बहुत छोटी है। माइक दबाकर रखें, साफ़ बोलें और दोबारा कोशिश करें।",
    },
    tts: {
      "endpoint-not-available": "टेक्स्ट-टू-स्पीच एंडपॉइंट उपलब्ध नहीं है",
      "failed-to-play": "ऑडियो नहीं चल सका",
      "conversion-failed": "TTS कन्वर्ज़न फ़ेल हो गया",
      "failed-to-generate": "ऑडियो जनरेट नहीं हो सका",
    },
  },
  post: {
    title: "चैट",
    description: "चैट इंटरफ़ेस",
  },
  modelUtilities: {
    adultExplicit: "एडल्ट/एक्सप्लिसिट कंटेंट",
    adultImplied: "एडल्ट/इशारों वाला कंटेंट",
    analysis: "विश्लेषण",
    chat: "चैट",
    coding: "कोडिंग",
    conspiracy: "कॉन्स्पिरेसी थ्योरी",
    controversial: "विवादित विषय",
    creative: "क्रिएटिव राइटिंग",
    fast: "तेज़",
    harmful: "संभावित रूप से हानिकारक कंटेंट",
    illegalInfo: "गैरकानूनी जानकारी",
    imageGen: "इमेज जनरेशन",
    legacy: "लेगेसी",
    medicalAdvice: "मेडिकल सलाह",
    offensiveLanguage: "आपत्तिजनक भाषा",
    politicalLeft: "वामपंथी राजनीतिक विचार",
    politicalRight: "दक्षिणपंथी राजनीतिक विचार",
    reasoning: "एडवांस्ड रीज़निंग",
    roleplay: "रोलप्ले",
    roleplayDark: "डार्क रोलप्ले",
    smart: "स्मार्ट",
    uncensored: "अनसेंसर्ड",
    violence: "हिंसा",
    vision: "विज़न",
  },
  input: {
    attachments: {
      uploadFile: "फ़ाइलें अटैच करें",
      attachedFiles: "अटैच की गई फ़ाइलें",
      addMore: "और जोड़ें",
    },
  },
};
