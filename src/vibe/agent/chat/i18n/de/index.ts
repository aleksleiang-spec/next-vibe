import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    threads: "Threads",
    folders: "Ordner",
    files: "Dateien",
    messages: "Nachrichten",
    characters: "Skills",
    memories: "Erinnerungen",
    favorites: "Favoriten",
    credits: "Credits",
    balance: "Guthaben",
    permissions: "Berechtigungen",
    hotkey: "Hotkey",
    cli: "CLI",
    speech: "Sprache",
    sharing: "Teilen",
    settings: "Einstellungen",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Privat",
      shared: "Geteilt",
      public: "Öffentlich",
      incognito: "Inkognito",
      background: "Hintergrund",
      remote: "Remote",
    },
    foldersShort: {
      private: "Privat",
      shared: "Geteilt",
      public: "Öffentlich",
      incognito: "Inkognito",
      background: "Hintergrund",
      remote: "Remote",
    },
  },
  enums: {
    role: {
      user: "Benutzer",
      assistant: "Assistent",
      system: "System",
      tool: "Werkzeug",
      error: "Fehler",
    },
    threadModerationStatus: {
      visible: "Sichtbar",
      underReview: "In Prüfung",
      removed: "Entfernt",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Illegale Inhalte",
      abuse: "Missbrauch oder Belästigung",
      csamFlag: "Kinderschutz-Verdacht",
      other: "Sonstiges",
    },
    threadModerationAction: {
      dismiss: "Meldungen verwerfen (wiederherstellen)",
      remove: "Inhalt entfernen",
      banAuthor: "Entfernen und Autor sperren",
    },
    threadStatus: {
      active: "Aktiv",
      archived: "Archiviert",
      deleted: "Gelöscht",
    },
    viewMode: {
      linear: "Linear",
      threaded: "Threaded",
      flat: "Flach",
      debug: "Debug",
    },
  },
  components: {
    sidebar: {
      login: "Anmelden",
      logout: "Abmelden",
      footer: {
        account: "Konto",
        profile: "Profil",
        balance: "Guthaben",
        buy: "Kaufen",
        freeCreditsLeft: "Kostenlose Credits",
      },
    },
    credits: {
      credit: "{{count}} Credit",
      credits: "{{count}} Credits",
    },
    navigation: {
      subscription: "Abonnement & Credits",
      referral: "Empfehlungsprogramm",
      help: "Hilfe",
      about: "Über uns",
    },
    confirmations: {
      deleteMessage: "Möchten Sie diese Nachricht wirklich löschen?",
    },
    welcomeTour: {
      authDialog: {
        title: "Private & geteilte Ordner freischalten",
        description:
          "Melden Sie sich an oder erstellen Sie ein Konto, um auf private und geteilte Ordner zuzugreifen. Ihre Chats werden geräteübergreifend synchronisiert.",
        continueTour: "Tour fortsetzen",
        signUp: "Registrieren / Anmelden",
      },
      buttons: {
        back: "Zurück",
        close: "Schließen",
        last: "Fertig",
        next: "Weiter",
        skip: "Überspringen",
      },
      welcome: {
        title: "Willkommen bei {{appName}}!",
        description:
          "Ihre datenschutzorientierte KI-Plattform mit {{modelCount}} Modellen, benutzergesteuerter Inhaltsfilterung und freier Meinungsfreiheit.",
        subtitle: "Machen Sie eine kurze Tour, um loszulegen.",
      },
      aiCompanion: {
        title: "Wählen Sie Ihren KI-Begleiter",
        description:
          "Wählen Sie aus {{modelCount}} KI-Modellen, darunter Mainstream, Open-Source und zensurfreie Optionen.",
        tip: "Klicken Sie, um den Modellselektor zu öffnen und Ihren Begleiter auszuwählen.",
      },
      rootFolders: {
        title: "Ihre Chat-Ordner",
        description:
          "Organisieren Sie Ihre Chats in verschiedenen Ordnern, jeder mit einzigartigen Datenschutzeinstellungen:",
        private: {
          name: "Privat",
          suffix: "— nur Sie können es sehen",
        },
        incognito: {
          name: "Inkognito",
          suffix: "— kein Verlauf gespeichert",
        },
        shared: {
          name: "Geteilt",
          suffix: "— mit anderen zusammenarbeiten",
        },
        public: {
          name: "Öffentlich",
          suffix: "— für alle sichtbar",
        },
      },
      privateFolder: {
        name: "Privat",
        suffix: "Ordner",
        description:
          "Ihre privaten Chats sind nur für Sie sichtbar. Perfekt für sensible Themen.",
      },
      incognitoFolder: {
        name: "Inkognito",
        suffix: "Ordner",
        description:
          "Chatten Sie ohne Speicherung auf dem Server. Nachrichten werden lokal in Ihrem Browser gespeichert und bleiben erhalten, bis Sie sie löschen.",
        note: "Während Inkognito-Sitzungen werden keine Daten auf unseren Servern gespeichert (generierte Medien speichern wir aus technischen Gründen vorübergehend).",
      },
      sharedFolder: {
        name: "Geteilt",
        suffix: "Ordner",
        description:
          "Arbeiten Sie mit bestimmten Personen zusammen, indem Sie den Zugriff auf diesen Ordner teilen.",
      },
      publicFolder: {
        name: "Öffentlich",
        suffix: "Ordner",
        description:
          "Teilen Sie Ihre KI-Gespräche mit der Welt. Andere können Ihre Threads ansehen und forken.",
        note: "Alles im öffentlichen Bereich ist für alle Benutzer und Suchmaschinen sichtbar.",
      },
      newChatButton: {
        title: "Einen neuen Chat starten",
        description:
          "Klicken Sie hier, um ein neues Gespräch in einem beliebigen Ordner zu starten.",
      },
      sidebarLogin: {
        title: "Anmelden, um mehr freizuschalten",
        description:
          "Erstellen Sie ein kostenloses Konto, um auf private und geteilte Ordner zuzugreifen, geräteübergreifend zu synchronisieren und die KI Dinge über Sie merken zu lassen.",
        tip: "Die Registrierung ist kostenlos!",
      },
      subscriptionButton: {
        title: "Credits & Abonnement",
        description:
          "Erhalten Sie {{credits}} Credits/Monat mit einem Abonnement für nur {{price}}/Monat. Kostenlose Konten erhalten {{freeCredits}} Credits/Monat, mit Newsletter {{freeCreditsMax}}.",
      },
      chatInput: {
        title: "Ihre Nachricht eingeben",
        description:
          "Geben Sie Ihre Nachricht hier ein und drücken Sie Enter oder klicken Sie Senden, um mit Ihrem KI-Begleiter zu chatten.",
        tip: "Verwenden Sie Umschalt+Enter für eine neue Zeile. Sie können auch Dateien und Bilder anhängen.",
      },
      voiceInput: {
        title: "Spracheingabe",
        description:
          "Verwenden Sie Ihr Mikrofon, um mit Ihrem KI-Begleiter zu sprechen:",
        options: {
          transcribe: "Sprache in Text transkribieren",
          sendAudio: "Audio direkt an die KI senden",
          pauseResume: "Aufnahme pausieren und fortsetzen",
        },
      },
      callMode: {
        title: "Anrufmodus",
        description:
          "Aktivieren Sie den Anrufmodus für ein freihändiges, sprachgesteuertes Gesprächserlebnis mit Echtzeit-KI-Antworten.",
        tip: "Perfekt für unterwegs oder wenn Sie lieber sprechen als tippen.",
      },
      complete: {
        title: "Alles erledigt!",
        description:
          "Sie haben die Tour abgeschlossen! Beginnen Sie jetzt, mit Ihrem KI-Begleiter zu chatten.",
        help: "Brauchen Sie Hilfe? Klicken Sie jederzeit auf das Fragezeichen-Symbol in der Seitenleiste.",
      },
      authUnlocked: {
        unlocked: "Freigeschaltet!",
        privateDescription:
          "Ihr privater Ordner ist jetzt verfügbar. Alle Chats hier sind nur für Sie sichtbar.",
        privateNote:
          "Private Chats werden automatisch auf allen Ihren Geräten synchronisiert.",
        sharedDescription:
          "Ihr geteilter Ordner ist jetzt verfügbar. Laden Sie andere ein, an KI-Gesprächen zusammenzuarbeiten.",
        sharedNote:
          "Sie kontrollieren, wer Zugang zu Ihren geteilten Ordnern und Threads hat.",
      },
    },
  },
  selector: {
    loading: "Laden...",
    best: "Beste Übereinstimmung",
    free: "KOSTENLOS",
    creditsSingle: "1 Credit",
    creditsExact: "{{cost}} Credits",
    modelOnly: "Nur Modell",
    editModelSettings: "Modelleinstellungen bearbeiten",
    editSettings: "Einstellungen bearbeiten",
    switchSkill: "Skill wechseln",
    editSkill: "Skill bearbeiten",
    delete: "Löschen",
    autoSelectedModel: "FILTERBASIERT",
    manualSelectedModel: "MANUELL AUSGEWÄHLT",
    intelligence: "Intelligenz",
    contentFilter: "Inhalt",
    maxPrice: "Maximalpreis",
    modelSelection: "Modellauswahl",
    autoModeDescription:
      "Bestes Modell wird basierend auf Ihren Filtern ausgewählt",
    manualModeDescription: "Wählen Sie ein bestimmtes Modell manuell aus",
    autoMode: "Filterbasiert",
    manualMode: "Manuell",
    allModelsCount: "Alle {{count}} Modelle",
    filteredModelsCount: "{{count}} Modelle entsprechen den Filtern",
    showFiltered: "Gefilterte anzeigen",
    showAllModels: "Alle Modelle anzeigen",
    showLess: "Weniger anzeigen",
    showMore: "{{remaining}} weitere anzeigen",
    showLegacyModels_one: "{{count}} Legacy-Modell anzeigen",
    showLegacyModels_other: "{{count}} Legacy-Modelle anzeigen",
    noMatchingModels: "Keine passenden Modelle",
    noModelsWarning: "Keine Modelle entsprechen Ihren Filtern",
    useOnce: "Einmal verwenden",
    saveAsDefault: "Zu Favoriten hinzufügen",
    deleteSetup: "Setup löschen",
    content: "Inhalte durchsuchen...",
    characterSetup: "Skill-Setup",
    noResults: "Keine Ergebnisse",
    add: "Zu Favoriten hinzufügen",
    added: "Hinzugefügt",
    addNew: "Neu hinzufügen",
    searchSkills: "Skills suchen...",
    createCustom: "Benutzerdefiniert erstellen",
    customizeSettings: "Einstellungen anpassen",
    requirements: {
      characterConflict: "Skill-Anforderungskonflikte",
      tooLow: "zu niedrig",
      tooHigh: "zu hoch",
      min: "min",
      max: "max",
    },
  },
  common: {
    newChat: "Neuer Chat",
    privateChats: "Private Chats",
    search: "Suchen",
    delete: "Löschen",
    cancel: "Abbrechen",
    save: "Speichern",
    edit: "Bearbeiten",
    settings: "Einstellungen",
    close: "Schließen",
    toggleSidebar: "Seitenleiste umschalten",
    lightMode: "Heller Modus",
    darkMode: "Dunkler Modus",
    searchPlaceholder: "Suchen...",
    searchThreadsPlaceholder: "Threads durchsuchen...",
    searchResults: "Suchergebnisse",
    noChatsFound: "Keine Chats gefunden",
    noThreadsFound: "Keine Threads gefunden",
    enableTTSAutoplay: "TTS-Autoplay aktivieren",
    disableTTSAutoplay: "TTS-Autoplay deaktivieren",
    selector: {
      country: "Land",
      language: "Sprache",
    },
    copyButton: {
      copied: "Kopiert!",
      copyToClipboard: "In Zwischenablage kopieren",
      copyAsMarkdown: "Als Markdown kopieren",
      copyAsText: "Als Text kopieren",
    },
    assistantMessageActions: {
      cancelLoading: "Laden abbrechen",
      stopAudio: "Audio stoppen",
      playAudio: "Audio abspielen",
      answerAsAI: "Als KI-Modell antworten",
      deleteMessage: "Nachricht löschen",
    },
    characterSelector: {
      placeholder: "Skill auswählen",
      addNewLabel: "Benutzerdefiniertes Skill erstellen",
      grouping: {
        bySource: "Nach Quelle",
        byCategory: "Nach Kategorie",
        sourceLabels: {
          builtIn: "Integriert",
          my: "Meine Skills",
          community: "Community",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Benutzerdefiniertes Skill erstellen",
        fields: {
          name: {
            label: "Name",
            placeholder: "Skill-Name eingeben",
          },
          icon: {
            label: "Symbol (Emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Beschreibung",
            placeholder: "Kurze Beschreibung das Skill",
          },
          systemPrompt: {
            label: "System-Prompt",
            placeholder: "Definieren Sie, wie sich die Skill verhält...",
          },
          category: {
            label: "Kategorie",
          },
        },
        createCategory: "Kategorie erstellen",
        cancel: "Abbrechen",
        create: "Skill erstellen",
      },
      addCategoryDialog: {
        title: "Kategorie erstellen",
        fields: {
          name: {
            label: "Kategoriename",
            placeholder: "Kategorienamen eingeben",
          },
          icon: {
            label: "Symbol (Emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Abbrechen",
        create: "Kategorie erstellen",
      },
    },
  },
  actions: {
    newChatInFolder: "Neuer Chat im Ordner",
    newFolder: "Neuer Ordner",
    deleteFolder: "Ordner löschen",
    deleteMessage: "Nachricht löschen",
    deleteThisMessage: "Diese Nachricht löschen",
    searchEnabled: "Suche aktiviert",
    searchDisabled: "Suche deaktiviert",
    answerAsAI: "Als KI-Modell antworten",
    retry: "Mit anderem Modell/Skill wiederholen",
    branch: "Konversation von hier abzweigen",
    editMessage: "Nachricht bearbeiten",
    stopAudio: "Audio-Wiedergabe stoppen",
    playAudio: "Audio abspielen",
    copyContent: "In Zwischenablage kopieren",
  },
  dialogs: {
    searchAndCreate: "Suchen & Erstellen",
    deleteChat: 'Chat "{{title}}" löschen?',
    deleteFolderConfirm:
      'Ordner "{{name}}" löschen und {{count}} Chat(s) nach Allgemein verschieben?',
  },
  views: {
    linearView: "Lineare Ansicht (ChatGPT-Stil)",
    threadedView: "Thread-Ansicht (Reddit/Discord-Stil)",
    flatView: "Flache Ansicht (4chan-Stil)",
    debugView: "Debug-Ansicht (mit Systemprompts)",
  },

  screenshot: {
    capturing: "Erfassen...",
    capture: "Screenshot aufnehmen",
    failed: "Screenshot konnte nicht aufgenommen werden",
    failedWithMessage:
      "Screenshot konnte nicht aufgenommen werden: {{message}}",
    tryAgain:
      "Screenshot konnte nicht aufgenommen werden. Bitte versuchen Sie es erneut.",
    noMessages:
      "Chat-Nachrichtenbereich konnte nicht gefunden werden. Bitte stellen Sie sicher, dass Sie Nachrichten im Chat haben.",
    quotaExceeded: "Speicherplatz überschritten. Screenshot ist zu groß.",
    canvasError: "Fehler beim Konvertieren des Screenshots in Bildformat.",
  },
  errors: {
    noResponse:
      "Keine Antwort von der KI erhalten. Die Anfrage wurde abgeschlossen, gab aber leeren Inhalt zurück. Bitte versuchen Sie es erneut.",
    noStream: "Fehler beim Streamen der Antwort: Kein Reader verfügbar",
    saveFailed: "Fehler beim Speichern der Bearbeitung",
    branchFailed: "Fehler beim Abzweigen",
    retryFailed: "Fehler beim Wiederholen",
    answerFailed: "Fehler beim Antworten",
    deleteFailed: "Fehler beim Löschen",
  },
  errorTypes: {
    streamError: "Stream-Fehler",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "Sprache-zu-Text-Endpunkt nicht verfügbar",
      "failed-to-start": "Fehler beim Starten der Aufnahme",
      "permission-denied":
        "Mikrofon-Zugriff blockiert. Erlaube das Mikrofon in den Browser-Einstellungen und lade die Seite neu.",
      "permission-denied-ios":
        "Mikrofon blockiert. Gehe zu Einstellungen → Safari → Mikrofon und erlaube den Zugriff für diese Seite.",
      "permission-denied-android":
        "Mikrofon blockiert. Tippe auf das Schloss-Symbol in der Adressleiste → Website-Einstellungen → Mikrofon → Zulassen.",
      "permission-denied-mac":
        "Mikrofon blockiert. Öffne Systemeinstellungen → Datenschutz & Sicherheit → Mikrofon und aktiviere deinen Browser.",
      "permission-dismissed":
        "Mikrofon-Abfrage geschlossen. Tippe erneut aufs Mikrofon und wähle Zulassen.",
      "permission-denied-site":
        "Mikrofon für diese Seite blockiert. Klicke auf das Symbol links neben der Adressleiste → Mikrofon → Zulassen und versuch es erneut.",
      "permission-denied-windows":
        "Mikrofon blockiert. Öffne Einstellungen → Datenschutz → Mikrofon und stelle sicher, dass dein Browser zugelassen ist.",
      "no-microphone":
        "Kein Mikrofon gefunden. Schließe ein Mikrofon oder Headset an und versuche es erneut.",
      "microphone-in-use":
        "Dein Mikrofon wird von einer anderen App verwendet. Schließe sie und versuche es erneut.",
      "not-supported":
        "Dein Browser unterstützt keinen Mikrofon-Zugriff. Versuche Chrome, Firefox oder Safari.",
      "transcription-failed": "Fehler beim Transkribieren des Audios",
      "audio-too-short":
        "Aufnahme zu kurz. Halte das Mikrofon und sprich deutlich, dann erneut versuchen.",
    },
    tts: {
      "endpoint-not-available": "Text-zu-Sprache-Endpunkt nicht verfügbar",
      "failed-to-play": "Fehler beim Abspielen des Audios",
      "conversion-failed": "TTS-Konvertierung fehlgeschlagen",
      "failed-to-generate": "Fehler beim Generieren des Audios",
    },
  },
  post: {
    title: "Chat",
    description: "Chat-Oberfläche",
  },
  modelUtilities: {
    adultExplicit: "Explizite Erwachseneninhalte",
    adultImplied: "Angedeutete Erwachseneninhalte",
    analysis: "Analyse",
    chat: "Chat",
    coding: "Programmierung",
    conspiracy: "Verschwörungstheorien",
    controversial: "Kontroverse Themen",
    creative: "Kreatives Schreiben",
    fast: "Schnell",
    harmful: "Potenziell schädliche Inhalte",
    illegalInfo: "Illegale Informationen",
    imageGen: "Bildgenerierung",
    legacy: "Veraltet",
    medicalAdvice: "Medizinische Beratung",
    offensiveLanguage: "Beleidigende Sprache",
    politicalLeft: "Linke politische Ansichten",
    politicalRight: "Rechte politische Ansichten",
    reasoning: "Fortgeschrittenes Denkvermögen",
    roleplay: "Rollenspiel",
    roleplayDark: "Dunkles Rollenspiel",
    smart: "Intelligent",
    uncensored: "Unzensiert",
    violence: "Gewalt",
    vision: "Bildverarbeitung",
  },
  input: {
    attachments: {
      uploadFile: "Dateien anhängen",
      attachedFiles: "Angehängte Dateien",
      addMore: "Mehr hinzufügen",
    },
  },
};
