// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../../models/i18n/de";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  guestTerms: {
    before: "Mit dem Absenden einer Nachricht akzeptierst du die",
    link: "Nutzungsbedingungen",
    after: ".",
  },
  category: "Agent",
  tags: {
    streaming: "Streaming",
    chat: "Chat",
    ai: "KI",
  },

  run: {
    task: {
      name: "KI-Herzschlag",
      description:
        "Hintergrund-KI-Agent, der den Systemzustand prüft, Aufgaben abarbeitet und den Menschen bei Bedarf kontaktiert",
    },
    post: {
      title: "KI-Agent ausführen",
      titleShort: "Agent starten",
      dynamicTitle: "AI Run{{suffix}}: {{prompt}}",
      description:
        "Delegiert eine Aufgabe an einen Spezialisten-KI-Agenten und gibt dessen Antwort zurück. Zum Erstellen oder Bearbeiten von KI-Skills/Personas immer an skill='skill-creator' delegieren – niemals selbst versuchen. skill + prompt übergeben; der Agent erledigt den Rest. Credits je nach Modell.",
      container: {
        title: "KI-Agent-Ausführung",
        description:
          "Vorausrufe und Prompt für headless KI-Ausführung konfigurieren",
      },
      fields: {
        favoriteId: {
          label: "Favoriten-ID",
          description:
            "Slug eines gespeicherten Favoriten (z.B. 'thea-cheap'). Kein Skill-Slug – dafür das skill-Feld verwenden. Lädt Skill, Modell und Tool-Konfiguration in einem Schritt. Priorität: model > favoriteId > skill.",
          placeholder: "thea-cheap",
        },
        model: {
          label: "Modell (nur CLI)",
          description:
            "LLM direkt überschreiben. Nur per CLI – andere Plattformen nutzen favoriteId oder skill. Schnell: claude-haiku-4.5, gemini-2.5-flash. Ausgewogen: claude-sonnet-4.6, gpt-5. Leistungsstark: claude-opus-4.7. Kostenlos: qwen3_235b-free.",
        },
        skill: {
          label: "Skill",
          description:
            "Skill-Slug (z.B. 'thea', 'thea__cheap-smart'). Kein Favoriten-Slug – dafür favoriteId verwenden. Definiert KI-Persona und System-Prompt. 'skill-creator' zum Erstellen/Bearbeiten verwenden.",
          placeholder: "default",
        },
        prompt: {
          label: "Prompt",
          description:
            "Die Hauptanweisung oder Frage an die KI. Sei spezifisch - die KI nutzt Vorausruf-Ergebnisse als Kontext falls vorhanden.",
          placeholder: "Prompt eingeben...",
        },
        instructions: {
          label: "Zusätzliche System-Anweisungen",
          description:
            "Optionale Zusatzanweisungen, die an den System-Prompt angehängt werden. Verwende dies um Format, Ton oder Ausgabelänge einzuschränken (z.B. 'Sei präzise. Nur JSON.').",
          placeholder: "Prägnant sein. Max. ein Absatz.",
        },
        preCalls: {
          label: "Vorausrufe",
          description:
            "Tool-Aufrufe vor dem Prompt. Ergebnisse werden als Kontext injiziert. Verwende tool-help um verfügbare Tools zu entdecken.",
          routeId: {
            label: "Tool-ID",
            description:
              "Alias oder vollständiger Tool-Name (z.B. 'web-search', 'agent_skills_GET'). Verwende tool-help zur Tool-Entdeckung.",
            placeholder: "web-search",
          },
          args: {
            label: "Argumente",
            description:
              'Flache Schlüssel-Wert-Argumente - urlPathParams und Body-Felder zusammengeführt (z.B. {"query": "neueste Nachrichten", "maxResults": 5}).',
          },
        },
        availableTools: {
          label: "Ausführbar",
          description:
            "Tools, die in diesem Lauf ausgeführt werden dürfen. [] = nur Text: keine Tools, das Modell schreibt nur (ideal für Entwürfe). Liste = Ausführung auf diese Tools (plus angepinnte Tools) beschränken. Weglassen oder null nutzt die Tools des Skills oder Favoriten.",
          toolId: {
            label: "Tool-ID",
            description:
              "Tool-Alias oder vollständiger Name (z.B. 'execute-tool', 'tool-help', 'web-search')",
          },
          requiresConfirmation: {
            label: "Bestätigung erforderlich",
            description: "Vor Ausführung auf Benutzerbestätigung warten",
          },
        },
        pinnedTools: {
          label: "Im Kontext (KI sieht diese)",
          description:
            "Tools, die immer in den Modell-Kontext geladen werden. Liste = genau diese Tools in den Kontext laden (immer ausführbar). Weglassen oder null nutzt die Standards des Skills oder Favoriten bzw. die angegebenen availableTools.",
          toolId: {
            label: "Tool-ID",
            description: "Tool-Alias oder vollständiger Name für den Kontext",
          },
          requiresConfirmation: {
            label: "Bestätigung erforderlich",
            description:
              "Ob dieses Tool vor der Ausführung eine Benutzerbestätigung erfordert",
          },
        },
        maxTurns: {
          label: "Max. Runden",
          description:
            "Maximale Anzahl an Modellschritten für diesen Lauf. Ohne Angabe gilt das Limit aus den Chat-Einstellungen.",
        },
        appendThreadId: {
          label: "Thread-ID (fortsetzen)",
          description:
            "UUID eines bestehenden Threads zum Fortsetzen. Die neue Nachricht wird an die Konversation angehängt. Weglassen für neuen Thread.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        rootFolderId: {
          label: "Speicherordner",
          description:
            "Wo der Thread gespeichert wird. Hintergrund = alle automatisierten Läufe (Dreamer, Autopilot, geplante Aufgaben). Privat = dein Ordner. Geteilt = Team. Inkognito = kein Speicher.",
          placeholder: "background",
          options: {
            background: "Hintergrund",
            private: "Privat",
            shared: "Geteilt",
            public: "Öffentlich",
            incognito: "Inkognito (kein Speicher)",
          },
        },
        subFolderId: {
          label: "Unterordner-ID",
          description:
            "Optionale UUID eines Unterordners im Stammordner zur Organisation von Läufen.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        excludeMemories: {
          label: "Erinnerungen ausschließen",
          description:
            "Gespeicherte Erinnerungen nicht in den Kontext laden. Für öffentliche Bots oder isolierte Aufgaben. Standard: false.",
        },
      },
      response: {
        text: "Antworttext der KI (Think-Tags entfernt). Null wenn das Modell keine Ausgabe erzeugt hat.",
        promptTokens: "Verbrauchte Prompt-Token (Eingabekosten)",
        completionTokens: "Erzeugte Completion-Token (Ausgabekosten)",
        creditCost:
          "Abgerechnete Credits für diesen Lauf. Null bei Inkognito-Läufen.",
        threadId:
          "Thread-UUID wo der Lauf gespeichert wurde. Null wenn rootFolderId 'incognito' war. Verwende dies um die Konversation via appendThreadId fortzusetzen.",
        lastAiMessageId:
          "UUID der letzten Assistenten-Nachricht. Nützlich für Verzweigungen oder Referenzen.",
        threadTitle: "Automatisch generierter Titel für diesen Thread",
        threadCreatedAt: "Erstellungszeitpunkt des Threads (ISO 8601)",
        preCallResults: {
          title: "Vorausruf-Ergebnisse",
          routeId: "Aufgerufenes Tool",
          succeeded: "Ob der Aufruf erfolgreich war",
          errorMessage: "Fehlermeldung falls der Aufruf fehlgeschlagen ist",
        },
      },
      errors: {
        validation: {
          title: "Validierungsfehler",
          description: "Ungültige Parameter",
        },
        unauthorized: {
          title: "Nicht autorisiert",
          description: "Authentifizierung erforderlich",
        },
        forbidden: { title: "Verboten", description: "Zugriff verweigert" },
        notFound: {
          title: "Nicht gefunden",
          description: "Route nicht gefunden",
        },
        internal: {
          title: "Serverfehler",
          description: "Interner Serverfehler",
        },
        network: { title: "Netzwerkfehler", description: "Netzwerkfehler" },
        unknown: {
          title: "Unbekannter Fehler",
          description: "Unerwarteter Fehler",
        },
        unsaved: {
          title: "Nicht gespeichert",
          description: "Nicht gespeicherte Änderungen",
        },
        conflict: { title: "Konflikt", description: "Datenkonflikt" },
      },
      requireFavOrSkill:
        "Mindestens eines angeben: favoriteId, skill oder model (nur CLI). Ohne auflösbares Modell und Skill nicht ausführbar.",
      skillNotFound:
        "Skill '{{skill}}' nicht gefunden. Falls es ein Favoriten-Slug ist (z.B. 'thea-cheap'), --favoriteId statt --skill verwenden.",
      success: {
        title: "KI-Ausführung abgeschlossen",
        description: "Erfolgreich abgeschlossen",
      },
      backButton: {
        label: "Zurück",
      },
    },
  },
  post: {
    title: "KI-Stream-Chat",
    titleShort: "KI-Chat",
    description: "Streamen Sie KI-gestützte Chat-Antworten mit OpenAI GPT-4o",
    form: {
      title: "KI-Chat-Konfiguration",
      description: "Konfigurieren Sie KI-Chat-Parameter und Nachrichten",
    },
    operation: {
      label: "Operation",
      description: "Art der Nachrichtenoperation",
      options: {
        send: "Nachricht senden",
        retry: "Nachricht wiederholen",
        edit: "Nachricht bearbeiten",
        answerAsAi: "Als KI antworten",
      },
    },
    rootFolderId: {
      label: "Hauptordner",
      description: "Hauptordner-Kontext für die Nachricht",
      options: {
        private: "Privat",
        shared: "Geteilt",
        public: "Öffentlich",
        incognito: "Inkognito (keine Speicherung)",
        background: "Hintergrund",
      },
    },
    subFolderId: {
      label: "Unterordner",
      description: "Optionaler Unterordner im Hauptordner",
    },
    threadId: {
      label: "Thread-ID",
      description: "Thread-ID (null für neuen Thread)",
    },
    userMessageId: {
      label: "Benutzer-Nachrichten-ID",
      description: "Client-generierte Benutzer-Nachrichten-ID",
    },
    parentMessageId: {
      label: "Eltern-Nachrichten-ID",
      description: "Eltern-Nachrichten-ID für Verzweigung/Threading",
    },
    leafMessageId: {
      label: "Blatt-Nachrichten-ID",
      description: "Aktuelle Zweig-Blatt-Nachrichten-ID",
    },
    incognitoThreadTitle: {
      label: "Inkognito-Thread-Titel",
      description:
        "Aktueller Titel des Inkognito-Threads - vom Client gesendet, da Inkognito-Threads keine Server-Zeile haben",
    },
    incognitoThreadDescription: {
      label: "Inkognito-Thread-Beschreibung",
      description: "Aktuelle Beschreibung des Inkognito-Threads",
    },
    messageHistory: {
      label: "Nachrichtenverlauf",
      description: "Optionaler Nachrichtenverlauf für Inkognito-Modus",
      item: {
        title: "Nachricht",
        description: "Chat-Nachricht im Verlauf",
        role: {
          label: "Rolle",
        },
        content: {
          label: "Inhalt",
        },
        metadata: {
          toolCall: {
            toolName: {
              label: "Werkzeugname",
            },
            args: {
              label: "Werkzeugargumente",
            },
            result: {
              label: "Werkzeugergebnis",
            },
            error: {
              label: "Werkzeugfehler",
            },
            executionTime: {
              label: "Ausführungszeit (ms)",
            },
            creditsUsed: {
              label: "Verwendete Credits",
            },
          },
        },
      },
    },
    content: {
      label: "Nachrichteninhalt",
      description: "Inhalt der zu sendenden Nachricht",
      placeholder: "Geben Sie Ihre Nachricht ein...",
    },
    role: {
      label: "Rolle",
      description: "Rolle des Nachrichtensenders",
      options: {
        user: "Benutzer",
        assistant: "Assistent",
        system: "System",
        tool: "Werkzeug",
        error: "Fehler",
      },
    },
    model: {
      label: "Modell",
      description: "KI-Modell für die Generierung verwenden",
    },
    skill: {
      label: "Skill",
      description:
        'Skill-ID oder Slug aus der Skill-Liste (optional slug__variant). Weglassen oder "default" für keinen. Unbekannte IDs fallen auf den Standard zurück.',
    },
    systemPrompt: {
      label: "System-Prompt",
      description: "Optionale Systemanweisungen",
      placeholder: "System-Prompt eingeben...",
      now: "jetzt",
      minutesAgo: "{{minutes}}m her",
      hoursAgo: "{{hours}}h her",
      daysAgo: "{{days}}t her",
    },
    enableSearch: {
      label: "Web-Suche aktivieren",
      description:
        "KI erlauben, das Web nach aktuellen Informationen zu durchsuchen",
    },
    timezone: {
      label: "Zeitzone",
      description: "Benutzer-Zeitzone für cache-stabile Zeitstempel",
    },
    imageSize: {
      label: "Bildgröße",
      description:
        "Größe des generierten Bildes (z.B. quadratisch, quer, hoch)",
    },
    imageQuality: {
      label: "Bildqualität",
      description:
        "Qualitätseinstellung für das generierte Bild (standard oder hd)",
    },
    musicDuration: {
      label: "Musikdauer",
      description: "Dauer des generierten Audioclips",
    },
    favoriteConfig: {
      label: "Favoriten-Konfiguration",
      description:
        "Vollständige Konfiguration des aktiven Favoriten - Modellauswahl, Tool-Konfiguration, Kontexteinstellungen. null = kein Favorit aktiv, Skill-/Systemstandards werden verwendet.",
    },
    resumeToken: {
      label: "Wiederaufnahme-Token",
      description: "Token zum Fortsetzen unterbrochener Streams",
    },
    voiceMode: {
      language: "Sprache der Stimme",
      label: "Sprachmodus",
      description: "Konfiguration für sprachbasierte Interaktion",
      enabled: {
        label: "Sprachmodus aktivieren",
        description:
          "Sprachbasierte Interaktion mit Text-zu-Sprache aktivieren",
      },
      voice: {
        label: "Stimme",
        description: "Stimmtyp für Text-zu-Sprache auswählen",
        male: "Männliche Stimme",
        female: "Weibliche Stimme",
      },
    },
    audioInput: {
      language: "Sprache der Aufnahme",
      title: "Audio-Eingabe",
      description: "Audio-Datei für Voice-to-Voice-Modus hochladen",
      file: {
        label: "Audio-Datei",
        description: "Audio-Datei zum Transkribieren und Verarbeiten",
      },
    },
    attachments: {
      label: "Dateianhänge",
      description:
        "An die Nachricht angehängte Dateien (Bilder, Dokumente, etc.)",
    },
    executionContext: {
      label: "Ausführungskontext",
      description:
        "Wie dieser Stream ausgeführt wird: lokal, Remote-Relay oder Inference-Provider. Normale Chat-Anfragen verwenden lokal (Standard).",
    },
    enabledToolIds: {
      label: "Aktivierte Tool-IDs",
      description:
        "Liste der KI-Tool-IDs, die für diese Konversation aktiviert werden sollen",
    },
    toolConfirmation: {
      label: "Tool-Bestätigung",
      description: "Tool-Bestätigungsantwort vom Benutzer",
      success: "Tool-Bestätigung erfolgreich verarbeitet",
      messageId: {
        label: "Nachrichten-ID",
        description: "ID der Nachricht, die den Tool-Aufruf enthält",
      },
      confirmed: {
        label: "Bestätigt",
        description: "Ob der Benutzer die Tool-Ausführung bestätigt hat",
      },
      updatedArgs: {
        label: "Aktualisierte Argumente",
        description: "Optional aktualisierte Argumente für den Tool-Aufruf",
      },
      errors: {
        messageNotFound: "Tool-Nachricht nicht gefunden",
        toolCallMissing: "ToolCall-Metadaten fehlen",
        toolNotFound: "Tool nicht gefunden",
      },
    },
    response: {
      title: "Stream-Antwort",
      description: "KI-generierte Streaming-Antwort",
      success: "Stream erfolgreich abgeschlossen",
      messageId: "Nachrichten-ID",
      threadId: "Thread-ID",
      totalTokens: "Verwendete Tokens insgesamt",
      finishReason: "Abschlussgrund",
      lastAiMessageContent: "Inhalt der letzten KI-Nachricht",
      lastGeneratedMediaUrl: "URL des generierten Mediums",
      totalCreditsDeducted: "Abgezogene Credits",
    },
    errors: {
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung für KI-Streaming erforderlich",
      },
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Anfrageparameter angegeben",
      },
      server: {
        title: "Serverfehler",
        description: "Interner Serverfehler aufgetreten",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Ein unbekannter Fehler ist aufgetreten",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Netzwerkfehler beim Streaming aufgetreten",
      },
      serviceUnavailable: {
        title: "Remote-Instanz nicht erreichbar",
        description:
          "Die verbundene Instanz, von der dieser Thread abhängt, war nicht erreichbar",
      },
      forbidden: {
        title: "Verboten",
        description: "Zugriff auf KI-Streaming ist verboten",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "KI-Streaming-Endpunkt nicht gefunden",
      },
      unsavedChanges: {
        title: "Ungespeicherte Änderungen",
        description:
          "Es gibt ungespeicherte Änderungen, die zuerst gespeichert werden müssen",
      },
      conflict: {
        title: "Konflikt",
        description: "Datenkonflikt beim Streaming aufgetreten",
      },
    },
    success: {
      title: "Erfolg",
      description: "KI-Stream erfolgreich generiert",
    },
  },
  enums: {
    role: {
      user: "Benutzer",
      assistant: "Assistent",
      system: "System",
    },
  },
  streamingErrors: {
    aiStream: {
      error: {
        apiKey: {
          missing: "OpenAI API-Schlüssel fehlt",
          invalid: "OpenAI API-Schlüssel ist ungültig",
        },
        configuration: "KI-Streaming-Konfigurationsfehler",
        processing: "Fehler bei der Verarbeitung des KI-Streams",
      },
    },
  },
  route: {
    debug: {
      userObject: "AI Stream Route: Benutzerobjekt",
      extracted: "AI Stream Route: Extrahierte Werte",
    },
    errors: {
      invalidJson: "Ungültiges JSON im Anforderungstext",
      invalidRequestData: "Ungültige Anforderungsdaten ({{issue}})",
      nativeAgentLocalOnly:
        "{{model}} läuft nur auf diesem Rechner und nur in normalen Chats. Im Inkognito-Modus und über eine Remote-Verbindung ist es gesperrt.",
      nativeAgentQuotaExhausted:
        "Das Abo-Kontingent für {{model}} ist bis {{resetsAt}} aufgebraucht. Wählen Sie ein anderes Modell oder warten Sie, bis es zurückgesetzt wird.",
      modelAdminOnly:
        "{{model}} ist für dein Konto nicht freigeschaltet. Wähle ein anderes Modell.",
      threadPostForbidden:
        "In diesem Chat hast du keine Schreibrechte. Starte einen neuen Chat, um weiterzumachen.",
      fileTypeNotAllowed: "Dateityp nicht zulässig: {{fileType}}",
      uncensoredApiKeyMissing: "Uncensored.ai API-Schlüssel nicht konfiguriert",
      openrouterApiKeyMissing: "OpenRouter API-Schlüssel nicht konfiguriert",
      streamCreationFailed:
        "Verbindung zum KI-Dienst fehlgeschlagen. Bitte versuchen Sie es erneut.",
      unknownError: "Ein Fehler ist aufgetreten",
      creditValidationFailed: "Fehler bei der Validierung des Guthabens",
      noIdentifier: "Keine Benutzer- oder Lead-Kennung angegeben",
      insufficientCredits:
        "Nicht genug Credits: Diese Anfrage kostet {{cost}}, Ihr Guthaben beträgt {{balance}}. Laden Sie auf oder wählen Sie ein günstigeres Modell.",
      authenticationRequired:
        "Bitte melden Sie sich an, um persistente Ordner zu verwenden. Verwenden Sie den Inkognito-Modus für anonyme Chats.",
      noResponseBody: "Kein Antworttext vom Stream erhalten",
    },
  },
  debugView: {
    systemPromptTitle: "System-Prompt",
    copied: "Kopiert!",
  },
  errorTypes: {
    streamError: "Stream-Fehler",
  },
  errorThread: {
    title: "Fehler",
  },
  error: {
    title: "Stream-Fehler",
  },
  errors: {
    toolExecutionError:
      "Ein Werkzeug konnte nicht korrekt ausgeführt werden. Bitte versuchen Sie es erneut.",
    toolExecutionErrorDetail: "Tool-Fehler: {{error}}",
    toolExecutionFailed:
      "Werkzeug-Ausführung fehlgeschlagen. Bitte versuchen Sie es erneut.",
    toolDisabledByUser:
      "Dieses Werkzeug wurde vom Benutzer deaktiviert. Versuche nicht, es erneut aufzurufen.",
    userDeclinedTool: "Werkzeug-Ausführung wurde abgebrochen.",
    pendingToolCall:
      "Ein Werkzeug läuft noch im Hintergrund. Bitte warten Sie, bis es abgeschlossen ist.",
    streamError:
      "Die KI-Antwort konnte nicht vollständig verarbeitet werden. Bitte versuchen Sie es erneut.",
    streamProcessingError:
      "Fehler beim Verarbeiten der KI-Antwort. Bitte versuchen Sie es erneut.",
    timeout: "Die KI antwortet nicht mehr. Versuch es erneut.",
    providerFirstTokenTimeout:
      "{{model}} braucht gerade zu lange für eine Antwort. Versuch es erneut oder wähle ein anderes Modell.",
    providerStallTimeout:
      "{{model}} antwortet nicht mehr. Versuch es erneut oder wähle ein anderes Modell.",
    providerStallTimeoutPartial:
      "{{model}} ist mitten in der Antwort stehen geblieben. Die Teilantwort ist gespeichert: setz sie fort, versuch es erneut oder wähle ein anderes Modell.",
    noResponse:
      "Die KI hat keine Antwort generiert. Bitte versuchen Sie es erneut.",
    creditBudgetReached:
      "Guthaben aufgebraucht. Die Antwort endet dort, wo Ihre Credits ausgingen. Laden Sie auf, um weiterzumachen.",
    emptyAnswer:
      "Das Modell hat ohne Antwort beendet. Berechnet wurden nur die Kosten des Anbieters, keine Plattformgebühr. Versuchen Sie es erneut oder wählen Sie ein anderes Modell.",
    contentFiltered:
      "Diese Antwort wurde vom Inhaltsfilter des Anbieters blockiert. Versuche ein anderes Modell.",
    contextTooLong:
      "Zu lang für das Kontextfenster dieses Modells. Kürze deine Nachricht, starte einen neuen Chat oder wähle ein Modell mit größerem Kontextfenster.",
    providerRequestTooLarge:
      "Die Anfrage ist zu groß für diesen Anbieter. Kürze den Chat, entferne große Anhänge oder wechsle das Modell.",
    providerInvalidImage:
      "Dieses Modell konnte ein Bild im Chat nicht lesen. Lade es erneut als JPEG oder PNG hoch oder starte einen neuen Chat.",
    imageTooLarge:
      "Das Bild ist für dieses Modell zu groß. Verkleinere es und sende es erneut.",
    malformedToolCall:
      "Das Modell hat einen fehlerhaften Tool-Aufruf gesendet, er wurde nicht ausgeführt. Mit „Weiter“ versucht es das Modell erneut.",
    providerBusy:
      "Dieses Modell ist gerade überlastet. Versuchen Sie es in ein paar Sekunden erneut oder wählen Sie ein anderes Modell.",
    modelRetired:
      "{{model}} wurde eingestellt. Wähle ein anderes Modell, um weiterzuschreiben.",
    modelUnavailable:
      "Das ausgewählte KI-Modell ist derzeit nicht verfügbar. Bitte versuchen Sie ein anderes Modell.",
    providerCreditsUnavailable:
      "Das API-Guthaben beim Anbieter dieses Modells ist aufgebraucht. Wähle ein anderes Modell, um weiterzumachen.",
    rateLimitExceeded:
      "Zu viele Anfragen. Bitte warten Sie einen Moment und versuchen Sie es erneut.",
    insufficientCredits: "Nicht genügend Credits für diese Anfrage.",
    balanceStoppedBeforeAnswer:
      "Für die Antwort reicht das Guthaben nicht mehr: Sie braucht {{cost}} Credits, übrig sind {{balance}}. Laden Sie auf oder wählen Sie ein günstigeres Modell und senden Sie erneut.",
    connectionFailed:
      "Verbindung zum KI-Dienst fehlgeschlagen. Bitte überprüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    upstreamConnectionClosed:
      "Die Verbindung zum KI-Anbieter ist während der Antwort abgebrochen. Versuchen Sie es erneut oder wählen Sie ein anderes Modell.",
    outputLimitBeforeAnswer:
      "Das Modell hat sein Ausgabelimit erreicht, ohne eine Antwort zu schreiben. Für die Modellnutzung fällt keine Plattformgebühr an. Kürzen Sie Ihre Anfrage oder wählen Sie ein anderes Modell.",
    outputLimitBeforeAnswerBilled:
      "Das Modell hat sein Ausgabelimit erreicht, bevor es eine Antwort geschrieben hat. Für diesen Durchlauf wurden Credits berechnet. Kürze deine Eingabe oder wechsle das Modell.",
    emptyAnswerFree:
      "Das Modell hat ohne Antwort beendet. Ihnen wurde nichts berechnet. Versuchen Sie es erneut oder wählen Sie ein anderes Modell.",
    outputLimitBeforeAnswerFree:
      "Das Modell hat sein Ausgabelimit erreicht, ohne eine Antwort zu schreiben. Ihnen wurde nichts berechnet. Kürzen Sie Ihre Anfrage oder wählen Sie ein anderes Modell.",
    invalidRequest:
      "Ungültige Anfrage. Bitte überprüfen Sie Ihre Eingabe und versuchen Sie es erneut.",
    compactingStreamError:
      "Kontextlimit erreicht - die Konversation ist zu lang für automatisches Komprimieren. Versuchen Sie, von einer früheren Nachricht zu verzweigen, ein Modell mit größerem Kontextfenster zu wählen oder das Kontextfenster in Ihren Favoriten-Einstellungen anzupassen.",
    compactingStreamErrorExpensive:
      "Kontextlimit erreicht ({{tokens}} Token). Das Erweitern des Kontextfensters ist möglich, kann aber teuer sein. Versuchen Sie zunächst, von einer früheren Nachricht zu verzweigen oder das Modell zu wechseln.",
    compactingException:
      "Komprimierung des Konversationsverlaufs fehlgeschlagen. Versuchen Sie, von einem früheren Punkt zu verzweigen oder ein anderes Modell zu verwenden.",
    compactingRebuildFailed:
      "Konversation nach dem Komprimieren konnte nicht wiederhergestellt werden. Versuchen Sie, von einer früheren Nachricht zu verzweigen.",
    unexpectedError:
      "Ein unerwarteter Fehler ist aufgetreten: {{error}}. Bitte versuchen Sie es erneut.",
  },
  info: {
    streamInterrupted:
      "Generierung wurde gestoppt. Teilantwort wurde gespeichert.",
    repetitionLoop:
      "Gestoppt: Das Modell hat sich im Kreis gedreht und immer wieder dasselbe geschrieben. Die Antwort bis dahin ist gespeichert.",
    billingFailed:
      "Gestoppt: Die Credits für diese Antwort ließen sich nicht abbuchen. Nichts ist verloren - senden Sie Ihre Nachricht gleich noch einmal.",
    budgetExceeded:
      "Gestoppt: Dieser Hintergrund-Task hat sein Credit-Limit erreicht. Erhöhen Sie das Limit unter Task-Budgetgrenzen, damit er weiterläuft.",
    taskWatchdog:
      "Gestoppt: Der Task-Wächter hat diesen Lauf beendet, weil er sein Zeit-, Runden- oder Tool-Aufruf-Limit überschritten hat.",
    turnOutputLimit:
      "Die Antwort hat ihre maximale Länge erreicht. Wähle „Weiter“, um hier anzuknüpfen.",
    turnStepLimit:
      "Die KI hat nach {{steps}} Schritten pausiert. Schreib „Mach weiter“, um an dieser Stelle fortzufahren.",
    raiseTurnStepLimit: "Schrittlimit in den Chat-Einstellungen erhöhen",
    turnCreditLimit:
      "Die KI hat pausiert: Diese Antwort hat {{used}} Credits verbraucht (Limit: {{limit}}). Schreib „Mach weiter“, um an dieser Stelle fortzufahren.",
    raiseTurnCreditLimit: "Credit-Limit in den Chat-Einstellungen ändern",
    repeatedToolCall:
      "Die KI hat pausiert: Sie hat „{{tool}}“ {{count}}-mal mit derselben Eingabe aufgerufen und jedes Mal dasselbe Ergebnis bekommen. Schreib „Mach weiter“ für einen neuen Anlauf oder sag ihr, was sie tun soll.",
  },
  modelRetiredNotice:
    "{{model}} wurde eingestellt. {{successor}} ist der Nachfolger. Dein Chatverlauf bleibt erhalten.",
  headless: {
    errors: {
      missingModelOrSkill:
        "Modell oder Skill erforderlich - direkt angeben oder favoriteId mit auflösbarer Modellauswahl bereitstellen",
      favoriteNotFound:
        "Favorit nicht gefunden oder gehört nicht diesem Benutzer",
      ambiguousModel:
        "Entweder ein explizites Modell ODER einen Favoriten/Skill angeben - nicht beides",
    },
  },
  providers: {
    uncensoredHandler: {
      errors: {
        apiError: "Uncensored.ai API-Fehler ({{status}}): {{errorText}}",
      },
    },
  },
  onboarding: {
    signin: {
      title: "Sichere dein Setup",
      subtitle: "Einmal anmelden. Alles, was du hier aufbaust, bleibt dir.",
      benefits: {
        sync: {
          title: "Geräteübergreifend synchronisiert",
          body: "Begleiter, Spezialisten und Chats auf jedem deiner Geräte.",
        },
        keep: {
          title: "Nichts geht verloren",
          body: "Als Gast bleibt alles nur in diesem Browser. Angemeldet bleibt es dir erhalten.",
        },
        private: {
          title: "Standardmäßig privat",
          body: "Du bestimmst über deine Daten und dein Filterlevel. Immer.",
        },
      },
      cta: "Anmelden oder Konto erstellen",
      continueAsGuest: "Als Gast fortfahren",
      note: "Du kannst dich jederzeit später über das Menü anmelden.",
    },
    setup: {
      title: "Richte deine KI ein",
      subtitle:
        "Wähle deinen Gesprächspartner. Spezialisten nach Bedarf. Alles jederzeit änderbar.",
      arrivalTitle: "Los geht's mit {{skill}}",
      arrivalSubtitle:
        "{{skill}} übernimmt diesen Chat. Dein Begleiter kümmert sich um alles andere.",
      arrivalLabel: "Dein Skill",
      arrivalBadge: "Dabei",
      companionLabel: "Dein Begleiter",
      specialistsLabel: "Spezialisten hinzufügen",
      optional: "optional",
      start: "Chat starten",
      saving: "Wird eingerichtet...",
      failed:
        "Setup konnte nicht gespeichert werden. Prüfe die Verbindung und versuch es nochmal.",
      retry: "Nochmal versuchen",
      noProviderAvailable:
        "Kein KI-Anbieter konfiguriert. Füge OPENROUTER_API_KEY hinzu oder aktiviere Claude Code (CLAUDE_CODE_ENABLED=true), um fortzufahren.",
    },
    usecases: {
      coding: "Coding & Technik",
      research: "Recherche & Analyse",
      writing: "Schreiben & Lektorat",
      business: "Business & Strategie",
      creative: "Kreativität & Geschichten",
      learning: "Lernen & Studium",
      health: "Gesundheit & Karriere",
      controversial: "Freies Denken",
      roleplay: "Rollenspiel & Charaktere",
    },
  },
  mediaCompatibility: {
    attachmentBridge:
      "{{model}} kann mit einer Textbeschreibung der Anhänge arbeiten. Wechsle das Modell, damit es die Originaldateien vor sich hat.",
    attachmentUnsupported: "{{model}} kann diese Anhänge nicht öffnen.",
    imageTool:
      "{{model}} kann Bilder mit dem Bildgenerator erstellen. Du kannst auch direkt zu einem Bildmodell wechseln.",
    imageUnsupported:
      "{{model}} kann hier keine Bilder erstellen. Wechsle zu einem Bildmodell.",
    switchModel: "Zu {{model}} wechseln",
    openImageGenerator: "Bildgenerator öffnen",
    providerMediaUnsupported:
      "Der Anbieter konnte die Anhänge nicht an dieses Modell weitergeben. Wechsle das Modell und versuche es erneut.",
  },
  input: {
    placeholder: "Nachricht senden...",
    imagePlaceholder: "Beschreibe ein zu generierendes Bild...",
    audioPlaceholder: "Beschreibe Audio oder Musik zum Generieren...",
    noPermission: "Du hast keine Berechtigung, hier zu posten",
    signInToPost: {
      title: "Zum Posten ein Gratis-Konto",
      description:
        "Öffentliche Threads liest jeder. Eigene starten und antworten geht mit einem kostenlosen Konto. Danach landest du direkt wieder hier.",
    },
    noCredits: {
      title: "Keine Credits mehr",
      addCredits: "Credits aufladen",
      description: "Dein Guthaben ist leer. Lade auf und chatte weiter.",
    },
    creditsLoadFailed: {
      title: "Guthaben nicht geladen.",
      retry: "Erneut laden",
    },
    insufficientCredits: {
      title: "Nicht genug Credits (benötigt {{cost}}, vorhanden {{balance}})",
      description: "Lade auf oder wähle ein günstigeres Modell.",
    },
    noModel: {
      title: "Kein Modell gewählt",
      description:
        "Wähle zuerst ein Modell. Keins verfügbar? Prüfe deine Provider-API-Schlüssel.",
    },
    keyboardShortcuts: {
      enter: "Enter",
      toSend: "zum Senden",
      shiftEnter: "Shift+Enter",
      forNewLine: "für neue Zeile",
      ctrlV: "Strg+V",
      orPasteFiles: "oder Dateien einfügen",
    },
    speechInput: {
      transcribing: "Transkribiere...",
    },
    attachments: {
      uploadFile: "Dateien anhängen",
      attachedFiles: "Angehängte Dateien",
      addMore: "Weitere hinzufügen",
      unreadable:
        "Dein Browser konnte einen Anhang nicht lesen. Entferne ihn und wähle die Datei erneut aus.",
    },
  },
  outOfCredits: {
    dismiss: "Schließen",
    dailyLimit: {
      title: "Tageslimit für Gratis-Credits erreicht",
      requestTitle: "Für diese Nachricht reicht das Tageslimit nicht",
      whyRequest:
        "Die Nachricht braucht etwa {{required}} Credits. Aktuell kannst du noch {{remaining}} Gratis-Credits nutzen.",
      whyCaller: "Gratis-Credits haben ein Tageslimit pro Gerät und Netzwerk.",
      whyPool:
        "Alle Besucher teilen sich ein Tageslimit für Gratis-Credits, und das ist für heute aufgebraucht.",
      whyNewcomers:
        "Das Gratis-Kontingent für heute ist fast leer. Was übrig ist, bekommen Erstbesucher.",
      kept: "Deine {{balance}} Gratis-Credits bleiben dir und funktionieren wieder ab {{time}} ({{relative}}).",
      keptNoBalance:
        "Deine Gratis-Credits bleiben dir und funktionieren wieder ab {{time}} ({{relative}}).",
      lighterFits: "Für {{model}} reicht das heutige Limit noch.",
      pickLighter: "Leichteres Modell wählen",
      guestPlan:
        "Keine Lust zu warten? Für einen Plan brauchst du ein kostenloses Konto. Bezahlte Credits wirken sofort.",
    },
    inFlight: {
      title: "Eine Antwort läuft noch",
      description:
        "Deine Gratis-Credits decken sie gerade ab. Lass sie fertig laufen, dann sende erneut.",
    },
    guest: {
      title: "Gratis-Credits aufgebraucht",
      description:
        "Gratis-Konto: {{signedIn}} Credits jeden Monat, {{max}} mit Newsletter. Danach geht es genau hier weiter.",
      privacy:
        "E-Mail nur für den Login. Keine Telefonnummer, keine Karte, keine Tracker von Drittanbietern.",
      signUp: "Gratis registrieren",
      haveAccount: "Schon ein Konto?",
      logIn: "Anmelden",
    },
    member: {
      title: "Keine Credits mehr",
      shortTitle: "Zu wenig Credits für diese Nachricht",
      shortDescription:
        "Noch {{balance}} Credits. Lange Chats kosten pro Nachricht mehr: neuen Chat starten oder günstigeres Modell wählen. Oder aufladen:",
      description:
        "Gratis-Credits kommen am {{date}} wieder. Oder Plan wählen und sofort weitermachen:",
      subscriberDescription:
        "Plan-Credits kommen am {{date}} wieder. Vorher mehr nötig? Aufladen oder größeren Plan nehmen:",
      orTopUp: "Oder ohne Warten weiter:",
      newsletter: {
        title: "+{{bonus}} Gratis-Credits jeden Monat",
        consent:
          "Newsletter an {{email}}: Produkt-News und neue Modelle, jederzeit abbestellbar. Zuerst kommt ein Bestätigungslink.",
        claim: "Abonnieren: +{{bonus}}/Monat",
        claiming: "Wird gesendet...",
        pending:
          "Schau in {{email}} nach und klick den Bestätigungslink. Dann gibt es +{{bonus}} Credits/Monat.",
      },
    },
  },
  imageGen: {
    sizeSquare: "Quadrat (1024×1024)",
    sizeLandscape: "Querformat (1792×1024)",
    sizePortrait: "Hochformat (1024×1792)",
    qualityStandard: "Standard",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "Kurz (~8s)",
    durationMedium: "Mittel (~15s)",
    durationLong: "Lang (~30s)",
  },
  voiceMode: {
    unconfiguredTitle: "Sprache nicht konfiguriert",
    unconfiguredDescription:
      "Text-zu-Sprache ist für diese Fertigkeit nicht verfügbar.",
    callMode: "Anrufmodus",
    callModeDescription: "KI antwortet mit Sprache",
    tapToRecord: "Zum Aufnehmen tippen",
    recording: {
      paused: "Pausiert",
      resume: "Fortsetzen",
      pause: "Pause",
    },
    callOverlay: {
      listening: "Zuhören...",
    },
    actions: {
      cancel: "Abbrechen",
      toInput: "Zur Eingabe",
      sendVoice: "Sprachnachricht senden",
      retry: "Erneut versuchen",
      download: "Audio herunterladen",
      downloadHint:
        "Lade die Datei herunter und hänge sie an deine nächste Nachricht an.",
    },
  },
  actions: {
    cancellingGeneration: "Abbrechen...",
    stopGeneration: "Stopp",
    sendMessage: "Senden",
    openThread: "Thread öffnen",
  },
  toolsButton: {
    title: "KI-Werkzeuge",
    tools: "Werkzeuge",
  },
  config: {
    folders: {
      private: "Privat",
      shared: "Geteilt",
      public: "Öffentlich",
      background: "Hintergrund",
      incognito: "Inkognito",
      remote: "Remote",
    },
  },
  models: { names: modelTranslations.names },
};
