import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Čet",
  tags: {
    threads: "Vlákna",
    folders: "Priečinky",
    files: "Súbory",
    messages: "Správy",
    characters: "Zručnosti",
    memories: "Spomienky",
    favorites: "Obľúbené",
    credits: "Kredity",
    balance: "Zostatok",
    permissions: "Oprávnenia",
    hotkey: "Klávesová skratka",
    cli: "CLI",
    speech: "Reč",
    sharing: "Zdieľanie",
    settings: "Nastavenia",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Súkromné",
      shared: "Zdieľané",
      public: "Verejné",
      incognito: "Inkognito",
      background: "Na pozadí",
      remote: "Vzdialené",
    },
    foldersShort: {
      private: "Súkromné",
      shared: "Zdieľané",
      public: "Verejné",
      incognito: "Inkognito",
      background: "Na pozadí",
      remote: "Vzdialené",
    },
  },
  enums: {
    role: {
      user: "Používateľ",
      assistant: "Asistent",
      system: "Systém",
      tool: "Nástroj",
      error: "Chyba",
    },
    threadModerationStatus: {
      visible: "Viditeľné",
      underReview: "V kontrole",
      removed: "Odobraté",
    },
    threadReportReason: {
      spam: "Nevyžiadaný obsah",
      illegal: "Nezákonný obsah",
      abuse: "Zneužívanie alebo obťažovanie",
      csamFlag: "Ohrozenie bezpečnosti detí",
      other: "Iné",
    },
    threadModerationAction: {
      dismiss: "Zamietnuť hlásenia a obnoviť obsah",
      remove: "Odstrániť obsah",
      banAuthor: "Odstrániť obsah a zablokovať autora",
    },
    threadStatus: {
      active: "Aktívne",
      archived: "Archivované",
      deleted: "Odstránené",
    },
    viewMode: {
      linear: "Lineárne",
      threaded: "Vo vláknach",
      flat: "Ploché",
      debug: "Ladenie",
    },
  },
  components: {
    sidebar: {
      login: "Prihlásiť sa",
      logout: "Odhlásiť sa",
      footer: {
        account: "Účet",
        profile: "Profil",
        balance: "Zostatok",
        buy: "Kúpiť",
        freeCreditsLeft: "Bezplatné kredity",
      },
    },
    credits: {
      credit: "{{count}} kredit",
      credits: "Kredity: {{count}}",
    },
    navigation: {
      subscription: "Predplatné a kredity",
      referral: "Program odporúčaní",
      help: "Pomoc",
      about: "O platforme",
    },
    confirmations: {
      deleteMessage: "Chcete odstrániť túto správu?",
    },
    welcomeTour: {
      authDialog: {
        title: "Odomknúť súkromné a zdieľané priečinky",
        description:
          "Zaregistrujte sa alebo sa prihláste a získate prístup k súkromným a zdieľaným priečinkom. Chaty sa budú synchronizovať medzi zariadeniami.",
        continueTour: "Pokračovať v prehliadke",
        signUp: "Zaregistrovať sa alebo prihlásiť",
      },
      buttons: {
        back: "Späť",
        close: "Zavrieť",
        last: "Dokončiť",
        next: "Ďalej",
        skip: "Preskočiť",
      },
      welcome: {
        title: "Vitajte na {{appName}}",
        description:
          "Platforma AI s dôrazom na súkromie a slobodu prejavu. Má {{modelCount}} modelov a filtre obsahu si nastavujete sami.",
        subtitle: "Na začiatok si pozrite krátku prehliadku.",
      },
      aiCompanion: {
        title: "Vyberte si spoločníka AI",
        description:
          "Vyberte si z {{modelCount}} modelov AI. Na výber sú bežné modely, modely s otvoreným zdrojovým kódom aj modely bez cenzúry.",
        tip: "Otvorte výber modelu a vyberte si spoločníka.",
      },
      rootFolders: {
        title: "Vaše priečinky chatov",
        description:
          "Usporiadajte si chaty do priečinkov s rôznymi nastaveniami súkromia:",
        private: {
          name: "Súkromné",
          suffix: "vidíte iba vy",
        },
        incognito: {
          name: "Inkognito",
          suffix: "bez uloženej histórie",
        },
        shared: {
          name: "Zdieľané",
          suffix: "spolupráca s ostatnými",
        },
        public: {
          name: "Verejné",
          suffix: "vidia všetci",
        },
      },
      privateFolder: {
        name: "Súkromné",
        suffix: "Priečinok",
        description: "Súkromné chaty vidíte iba vy. Hodia sa na citlivé témy.",
      },
      incognitoFolder: {
        name: "Inkognito",
        suffix: "Priečinok",
        description:
          "História chatu sa neukladá na server. Správy zostávajú vo vašom prehliadači, kým ich nevymažete.",
        note: "Pri relácii inkognito údaje na serveroch neukladáme. Vygenerované médiá sa z technických dôvodov ukladajú dočasne.",
      },
      sharedFolder: {
        name: "Zdieľané",
        suffix: "Priečinok",
        description:
          "Zdieľajte prístup k tomuto priečinku s ľuďmi, s ktorými chcete spolupracovať.",
      },
      publicFolder: {
        name: "Verejné",
        suffix: "Priečinok",
        description:
          "Zverejnite svoje rozhovory s AI. Ostatní môžu vaše vlákna zobraziť a vytvoriť ich vetvu.",
        note: "Všetko vo verejnom priečinku vidia všetci používatelia aj vyhľadávače.",
      },
      newChatButton: {
        title: "Začať nový chat",
        description: "Otvorte nový rozhovor v ľubovoľnom priečinku.",
      },
      sidebarLogin: {
        title: "Ďalšie možnosti po prihlásení",
        description:
          "Vytvorte bezplatný účet a odomknite súkromné a zdieľané priečinky. História rozhovorov sa bude synchronizovať medzi zariadeniami a AI si môže zapamätať údaje o vás.",
        tip: "Registrácia je zadarmo.",
      },
      subscriptionButton: {
        title: "Kredity a predplatné",
        description:
          "Za {{price}} mesačne dostanete v predplatnom {{credits}} kreditov na mesiac. Bezplatný účet má mesačne {{freeCredits}} kreditov, s odberom newslettera {{freeCreditsMax}}.",
      },
      chatInput: {
        title: "Napíšte správu",
        description:
          "Napíšte správu a stlačte Enter alebo kliknite na Odoslať. Správu dostane váš spoločník AI.",
        tip: "Shift+Enter vloží nový riadok. Priložiť môžete aj súbory a obrázky.",
      },
      voiceInput: {
        title: "Hlasový vstup",
        description: "So spoločníkom AI sa môžete rozprávať cez mikrofón:",
        options: {
          transcribe: "Prepísať reč na text",
          sendAudio: "Odoslať zvuk priamo do AI",
          pauseResume: "Pozastaviť a obnoviť nahrávanie",
        },
      },
      callMode: {
        title: "Režim hovoru",
        description:
          "Zapnite režim hovoru a rozprávajte sa s AI hlasom v reálnom čase aj bez držania zariadenia.",
        tip: "Hodí sa na cesty alebo keď radšej hovoríte, než píšete.",
      },
      complete: {
        title: "Môžete začať",
        description:
          "Dokončili ste prehliadku. Teraz môžete začať rozhovor so spoločníkom AI.",
        help: "Potrebujete pomoc? Kedykoľvek kliknite na otáznik v bočnom paneli.",
      },
      authUnlocked: {
        unlocked: "Odomknuté",
        privateDescription:
          "Súkromný priečinok je pripravený. Chaty v ňom vidíte iba vy.",
        privateNote:
          "Súkromné chaty sa automaticky synchronizujú medzi všetkými vašimi zariadeniami.",
        sharedDescription:
          "Zdieľaný priečinok je pripravený. Pozvite ostatných na spoločné rozhovory s AI.",
        sharedNote:
          "Vy rozhodujete, kto má prístup k zdieľaným priečinkom a vláknam.",
      },
    },
  },
  selector: {
    loading: "Načítava sa…",
    best: "Najlepšia zhoda",
    free: "ZADARMO",
    creditsSingle: "1 kredit",
    creditsExact: "Kredity: {{cost}}",
    modelOnly: "Iba model",
    editModelSettings: "Upraviť nastavenia modelu",
    editSettings: "Upraviť nastavenia",
    switchSkill: "Zmeniť zručnosť",
    editSkill: "Upraviť zručnosť",
    delete: "Odstrániť",
    autoSelectedModel: "VÝBER PODĽA FILTROV",
    manualSelectedModel: "RUČNÝ VÝBER",
    intelligence: "Inteligencia",
    contentFilter: "Obsah",
    maxPrice: "Najvyššia cena",
    modelSelection: "Výber modelu",
    autoModeDescription: "Najlepší model sa vyberie podľa vašich filtrov",
    manualModeDescription: "Vyberte konkrétny model ručne",
    autoMode: "Podľa filtrov",
    manualMode: "Ručne",
    allModelsCount: "Všetky modely ({{count}})",
    filteredModelsCount: "Počet modelov zodpovedajúcich filtrom: {{count}}",
    showFiltered: "Zobraziť filtrované",
    showAllModels: "Zobraziť všetky modely",
    showLess: "Zobraziť menej",
    showMore: "Zobraziť ďalšie ({{remaining}})",
    showLegacyModels_one: "Zobraziť archivovaný model ({{count}})",
    showLegacyModels_other: "Zobraziť archivované modely ({{count}})",
    noMatchingModels: "Nenašli sa žiadne vhodné modely",
    noModelsWarning: "Žiadny model nezodpovedá filtrom",
    useOnce: "Použiť raz",
    saveAsDefault: "Pridať do obľúbených",
    deleteSetup: "Odstrániť nastavenie",
    content: "Vyhľadať obsah…",
    characterSetup: "Nastavenia zručnosti",
    noResults: "Žiadne výsledky",
    add: "Pridať do obľúbených",
    added: "Pridané",
    addNew: "Pridať nové",
    searchSkills: "Vyhľadať zručnosti…",
    createCustom: "Vytvoriť vlastné",
    customizeSettings: "Prispôsobiť nastavenia",
    requirements: {
      characterConflict: "Nesplnené požiadavky zručnosti",
      tooLow: "príliš nízke",
      tooHigh: "príliš vysoké",
      min: "min.",
      max: "max.",
    },
  },
  common: {
    newChat: "Nový chat",
    privateChats: "Súkromné čety",
    search: "Vyhľadať",
    delete: "Odstrániť",
    cancel: "Zrušiť",
    save: "Uložiť",
    edit: "Upraviť",
    settings: "Nastavenia",
    close: "Zavrieť",
    toggleSidebar: "Otvoriť alebo zavrieť bočný panel",
    lightMode: "Svetlý režim",
    darkMode: "Tmavý režim",
    searchPlaceholder: "Hľadať...",
    searchThreadsPlaceholder: "Vyhľadať vlákna…",
    searchResults: "Výsledky vyhľadávania",
    noChatsFound: "Nenašli sa žiadne chaty",
    noThreadsFound: "Nenašli sa žiadne konverzácie",
    enableTTSAutoplay: "Zapnúť automatické prehrávanie reči (TTS)",
    disableTTSAutoplay: "Vypnúť automatické prehrávanie reči (TTS)",
    selector: {
      country: "Krajina",
      language: "Jazyk",
    },
    copyButton: {
      copied: "Skopírované",
      copyToClipboard: "Kopírovať do schránky",
      copyAsMarkdown: "Kopírovať ako Markdown",
      copyAsText: "Kopírovať ako text",
    },
    assistantMessageActions: {
      cancelLoading: "Zrušiť načítavanie",
      stopAudio: "Zastaviť zvuk",
      playAudio: "Prehrať zvuk",
      answerAsAI: "Odpovedať ako model AI",
      deleteMessage: "Odstrániť správu",
    },
    characterSelector: {
      placeholder: "Vybrať zručnosť",
      addNewLabel: "Vytvoriť vlastnú zručnosť",
      grouping: {
        bySource: "Podľa zdroja",
        byCategory: "Podľa kategórie",
        sourceLabels: {
          builtIn: "Vstavané",
          my: "Moje zručnosti",
          community: "Komunita",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Vytvoriť vlastnú zručnosť",
        fields: {
          name: {
            label: "Názov",
            placeholder: "Zadajte názov zručnosti",
          },
          icon: {
            label: "Ikona (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Opis",
            placeholder: "Stručný opis zručnosti",
          },
          systemPrompt: {
            label: "Systémový prompt",
            placeholder: "Určte, ako sa má zručnosť správať…",
          },
          category: {
            label: "Kategória",
          },
        },
        createCategory: "Vytvoriť kategóriu",
        cancel: "Zrušiť",
        create: "Vytvoriť zručnosť",
      },
      addCategoryDialog: {
        title: "Vytvoriť kategóriu",
        fields: {
          name: {
            label: "Názov kategórie",
            placeholder: "Zadajte názov kategórie",
          },
          icon: {
            label: "Ikona (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Zrušiť",
        create: "Vytvoriť kategóriu",
      },
    },
  },
  actions: {
    newChatInFolder: "Nový čet v priečinku",
    newFolder: "Nový priečinok",
    deleteFolder: "Odstrániť priečinok",
    deleteMessage: "Odstrániť správu",
    deleteThisMessage: "Odstrániť túto správu",
    searchEnabled: "Vyhľadávanie je zapnuté",
    searchDisabled: "Vyhľadávanie je vypnuté",
    answerAsAI: "Odpovedať ako model AI",
    retry: "Skúsiť znova s iným modelom alebo zručnosťou",
    branch: "Vytvoriť vetvu rozhovoru odtiaľto",
    editMessage: "Upraviť správu",
    stopAudio: "Zastaviť prehrávanie zvuku",
    playAudio: "Prehrať zvuk",
    copyContent: "Kopírovať do schránky",
  },
  dialogs: {
    searchAndCreate: "Vyhľadávanie a tvorba",
    deleteChat: "Odstrániť chat „{{title}}“?",
    deleteFolderConfirm:
      "Odstrániť priečinok „{{name}}“ a presunúť jeho chaty ({{count}}) do priečinka Všeobecné?",
  },
  views: {
    linearView: "Lineárne zobrazenie (ako v ChatGPT)",
    threadedView: "Zobrazenie vo vláknach (ako na Reddite a Discorde)",
    flatView: "Ploché zobrazenie (ako na 4chane)",
    debugView: "Zobrazenie na ladenie (so systémovými promptmi)",
  },

  screenshot: {
    capturing: "Zachytáva sa…",
    capture: "Zachytiť snímku obrazovky",
    failed: "Snímku obrazovky sa nepodarilo zachytiť",
    failedWithMessage: "Snímku obrazovky sa nepodarilo zachytiť: {{message}}",
    tryAgain: "Snímku obrazovky sa nepodarilo zachytiť. Skúste znova.",
    noMessages:
      "Oblasť správ sa nenašla. Skontrolujte, či chat obsahuje správy.",
    quotaExceeded: "Úložisko je plné. Snímka obrazovky je príliš veľká.",
    canvasError: "Snímku obrazovky sa nepodarilo previesť na obrázok.",
  },
  errors: {
    noResponse: "AI vrátila prázdnu odpoveď. Skúste znova.",
    noStream:
      "Odpoveď sa nepodarilo streamovať. Čítačka streamu nie je dostupná.",
    saveFailed: "Úpravu sa nepodarilo uložiť",
    branchFailed: "Vetvu sa nepodarilo vytvoriť",
    retryFailed: "Opakovanie zlyhalo",
    answerFailed: "Odpoveď sa nepodarilo odoslať",
    deleteFailed: "Odstránenie zlyhalo",
  },
  errorTypes: {
    streamError: "Chyba streamovania",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "Rozhranie na prepis reči nie je dostupné",
      "failed-to-start": "Nahrávanie sa nepodarilo spustiť",
      "permission-denied":
        "Mikrofón je zablokovaný. Povoľte ho v nastaveniach prehliadača a obnovte stránku.",
      "permission-denied-ios":
        "Mikrofón je zablokovaný. Otvorte Nastavenia → Safari → Mikrofón a povoľte prístup pre tento web.",
      "permission-denied-android":
        "Mikrofón je zablokovaný. Ťuknite na zámok v paneli s adresou → Nastavenia webu → Mikrofón → Povoliť.",
      "permission-denied-mac":
        "Mikrofón je zablokovaný. Otvorte Nastavenia systému → Súkromie a bezpečnosť → Mikrofón a povoľte prístup prehliadaču.",
      "permission-dismissed":
        "Výzva na povolenie mikrofónu bola zavretá. Ťuknite znova na mikrofón a vyberte Povoliť.",
      "permission-denied-site":
        "Mikrofón je pre tento web zablokovaný. Kliknite na ikonu vľavo od adresy → Mikrofón → Povoliť a skúste znova.",
      "permission-denied-windows":
        "Mikrofón je zablokovaný. V časti Nastavenia → Súkromie → Mikrofón povoľte svoj prehliadač.",
      "no-microphone":
        "Mikrofón sa nenašiel. Pripojte mikrofón alebo náhlavnú súpravu a skúste znova.",
      "microphone-in-use":
        "Tvoj mikrofón používa iná aplikácia. Zavri ju a skús znova.",
      "not-supported":
        "Tvoj prehliadač nepodporuje prístup k mikrofónu. Skús Chrome, Firefox alebo Safari.",
      "transcription-failed": "Zvuk sa nepodarilo prepísať",
      "audio-too-short":
        "Nahrávka je príliš krátka. Podrž mikrofón, hovor zreteľne a skús znova.",
    },
    tts: {
      "endpoint-not-available":
        "Rozhranie na prevod textu na reč nie je dostupné",
      "failed-to-play": "Zvuk sa nepodarilo prehrať",
      "conversion-failed": "Prevod textu na reč zlyhal",
      "failed-to-generate": "Zvuk sa nepodarilo vytvoriť",
    },
  },
  post: {
    title: "Čet",
    description: "Rozhranie chatu",
  },
  modelUtilities: {
    adultExplicit: "Explicitný obsah pre dospelých",
    adultImplied: "Naznačený obsah pre dospelých",
    analysis: "Analýza",
    chat: "Čet",
    coding: "Programovanie",
    conspiracy: "Konšpiračné teórie",
    controversial: "Kontroverzné témy",
    creative: "Tvorivé písanie",
    fast: "Rýchly",
    harmful: "Potenciálne škodlivý obsah",
    illegalInfo: "Informácie o nelegálnych činnostiach",
    imageGen: "Tvorba obrázkov",
    legacy: "Starší model",
    medicalAdvice: "Zdravotné rady",
    offensiveLanguage: "Urážlivý jazyk",
    politicalLeft: "Ľavicové politické názory",
    politicalRight: "Pravicové politické názory",
    reasoning: "Pokročilé uvažovanie",
    roleplay: "Hranie rolí",
    roleplayDark: "Hranie rolí s temnými témami",
    smart: "Inteligentný",
    uncensored: "Bez cenzúry",
    violence: "Násilie",
    vision: "Rozpoznávanie obrázkov",
  },
  input: {
    attachments: {
      uploadFile: "Priložiť súbory",
      attachedFiles: "Priložené súbory",
      addMore: "Priložiť ďalšie",
    },
  },
};
