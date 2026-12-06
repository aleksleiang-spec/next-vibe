// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/de";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  tags: {
    speech: "Sprache",
    tts: "Text-zu-Sprache",
    ai: "KI",
  },

  post: {
    title: "Text zu Sprache",
    titleShort: "Text zu Sprache",
    dynamicTitle: "Sprache: {{text}}",
    description:
      "Wandle Text in Sprache um. Ohne voiceId wird die eingestellte Stimme verwendet. Der Modellkatalog (modelType=audio) zeigt die verfügbaren Stimmen und ihren Preis pro Zeichen. Der Audiolink steht in audioUrl.",
    form: {
      title: "Text-zu-Sprache-Konvertierung",
      description:
        "Text für die Sprachausgabe eingeben. Abrechnung pro Zeichen zum Preis der gewählten Stimme",
    },
    text: {
      label: "Text",
      description: "In Sprache umzuwandelnder Text",
      placeholder:
        "Geben Sie den Text ein, den Sie in Sprache umwandeln möchten...",
    },
    language: {
      label: "Sprache der Stimme",
      description:
        "Sprache und Akzent der Stimme. Gib den Text in dieser Sprache ein.",
      defaultOption: "Oberflächensprache verwenden",
    },
    voice: {
      label: "Stimme",
      description: "Stimmmodell für Sprachsynthese",
    },
    customVoice: {
      label: "Ihre Stimme",
      description:
        "ID einer Ihrer geklonten Stimmen (Tool voices). Ist sie gesetzt, ersetzt sie voiceId und der Text klingt in dieser Stimme.",
      group: "Ihre Stimmen",
      cloned: "Geklonte Stimme",
    },
    download: "Herunterladen",
    response: {
      title: "Audio-Ergebnis",
      description: "Die generierte Sprachaudio",
      success: "Erfolg",
      audioUrl: "Audio-URL",
      creditCost: "Verbrauchte Credits",
      clonedVoiceId: "Verwendete geklonte Stimme",
    },
    submitButton: {
      label: "Vorlesen",
      loadingText: "Stimme wird erzeugt...",
    },
    errors: {
      validation_failed: {
        title: "Validierungsfehler",
        description: "Der angegebene Text oder die Parameter sind ungültig",
      },
      network_error: {
        title: "Netzwerkfehler",
        description: "Verbindung zum Server fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description:
          "Sie müssen angemeldet sein, um Text-zu-Sprache zu verwenden",
      },
      forbidden: {
        title: "Verboten",
        description:
          "Sie haben keine Berechtigung, Text-zu-Sprache zu verwenden",
      },
      not_found: {
        title: "Nicht gefunden",
        description: "Die angeforderte Ressource wurde nicht gefunden",
      },
      server_error: {
        title: "Serverfehler",
        description:
          "Beim Konvertieren von Text zu Sprache ist ein Fehler aufgetreten",
      },
      unknown_error: {
        title: "Unbekannter Fehler",
        description: "Ein unerwarteter Fehler ist aufgetreten",
      },
      unsaved_changes: {
        title: "Nicht gespeicherte Änderungen",
        description: "Sie haben nicht gespeicherte Änderungen",
      },
      conflict: {
        title: "Konflikt",
        description: "Ein Konflikt ist aufgetreten",
      },
      noTtsProviderConfigured:
        "Kein Sprachausgabe-Anbieter konfiguriert. Hinterlege OPENAI_API_KEY, EDEN_AI_API_KEY oder ELEVENLABS_API_KEY oder verbinde einen System-Inferenzanbieter.",
      notConfigured:
        "{{label}} API-Schlüssel nicht konfiguriert. Fügen Sie {{envKey}}=<ihr-schlüssel> zu Ihrer .env-Datei hinzu. Holen Sie sich Ihren Schlüssel auf {{url}}",
      conversionFailed: "Sprachsynthese fehlgeschlagen: {{error}}",
      unsupportedLanguage: "Keine verfügbare Stimme unterstützt diese Sprache.",
      providerUnavailable:
        "Der Stimmenanbieter ist vorübergehend nicht erreichbar. Es wurden keine Credits abgezogen. Versuche es gleich noch einmal oder wähle eine andere Stimme.",
      noText: "Kein Text angegeben",
      noAudioUrl: "Keine Audio-URL vom Anbieter erhalten",
      audioFetchFailed: "Fehler beim Abrufen der Audiodatei",
      providerError: "Anbieterfehler: {{error}}",
      internalError: "Interner Serverfehler",
      unsupportedProvider:
        "Nicht unterstützter TTS-Anbieter für Stimme: {{voiceId}}",
      creditsFailed: "Fehler beim Abziehen der Credits: {{error}}",
      balanceCheckFailed:
        "Ihr Guthaben konnte nicht überprüft werden. Bitte versuchen Sie es erneut",
      insufficientCredits:
        "Nicht genügend Credits für diese Konvertierung. Guthaben: {{balance}}, Mindestbetrag: {{minimum}}. Bitte aufladen",
    },
    success: {
      title: "Erfolg",
      description: "Text erfolgreich in Sprache umgewandelt",
      conversionComplete: "Sprachsynthese erfolgreich abgeschlossen",
    },
  },
  languages: {
    en: "Englisch",
    de: "Deutsch",
    pl: "Polnisch",
    es: "Spanisch",
    sk: "Slowakisch",
    hi: "Hindi",
    pt: "Portugiesisch",
    id: "Indonesisch",
    fr: "Französisch",
    it: "Italienisch",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan liest mit dem offenen Qwen3-Sprachmodell in zehn Sprachen vor, darunter Deutsch.",
      orpheusTara:
        "Tara liest englische Texte mit ausdrucksvoller Betonung und stimmlichen Effekten.",
      openaiAlloy:
        "OpenAI Alloy - Ausgewogene, neutrale Stimme für professionelle Inhalte",
      openaiNova:
        "OpenAI Nova - Warme, freundliche Stimme, ideal für Gespräche",
      openaiOnyx: "OpenAI Onyx - Tiefe, souveräne Stimme für formelle Inhalte",
      openaiEcho:
        "OpenAI Echo - Klare, deutliche Stimme mit natürlichem Rhythmus",
      openaiShimmer:
        "OpenAI Shimmer - Ausdrucksstarke, dynamische Stimme für packende Inhalte",
      openaiFable: "OpenAI Fable - Ausdrucksstarke Erzählstimme",
      elevenlabsRachel:
        "ElevenLabs Rachel - Natürliche Frauenstimme mit emotionaler Bandbreite",
      elevenlabsJosh:
        "ElevenLabs Josh - Natürliche Männerstimme im Gesprächston",
      elevenlabsBella:
        "ElevenLabs Bella - Warme Frauenstimme mit sanftem Vortrag",
      elevenlabsAdam:
        "ElevenLabs Adam - Professionelle Männerstimme für Content-Produktion",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo - Dieselbe Stimme auf v4 Turbo. Halber Preis, Antwort fast ohne Verzögerung.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo - Dieselbe Stimme auf v4 Turbo. Halber Preis, Antwort fast ohne Verzögerung.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo - Dieselbe Stimme auf v4 Turbo. Halber Preis, Antwort fast ohne Verzögerung.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo - Dieselbe Stimme auf v4 Turbo. Halber Preis, Antwort fast ohne Verzögerung.",
      kokoroBella:
        "Kokoro Bella - Open-Weight-Modell, warme amerikanische Frauenstimme. Unzensiert.",
      kokoroSarah:
        "Kokoro Sarah - Open-Weight-Modell, klare amerikanische Frauenstimme. Unzensiert.",
      kokoroNicole:
        "Kokoro Nicole - Open-Weight-Modell, weiche, zurückhaltende Frauenstimme. Unzensiert.",
      kokoroAdam:
        "Kokoro Adam - Open-Weight-Modell, ruhige amerikanische Männerstimme. Unzensiert.",
      kokoroMichael:
        "Kokoro Michael - Open-Weight-Modell, selbstbewusste amerikanische Männerstimme. Unzensiert.",
      kokoroEmma:
        "Kokoro Emma - Open-Weight-Modell, britische Frauenstimme. Unzensiert.",
      kokoroGeorge:
        "Kokoro George - Open-Weight-Modell, britische Männerstimme. Unzensiert.",
      voxtralPaul:
        "Voxtral Mini liest englische Texte mit Pauls neutraler Stimme vor.",
      pollyInes:
        "Natürliche Stimme für europäisches Portugiesisch von Amazon Polly.",
      pollyCamila:
        "Natürliche Stimme für brasilianisches Portugiesisch von Amazon Polly.",
      inworldMaite:
        "Brasilianische Stimme für Erzählungen und gesprochene Alltagstexte.",
      inworldAshley:
        "Inworld Ashley - Schnelle, günstige Frauenstimme mit lebendigem Vortrag.",
      inworldCraig:
        "Inworld Craig - Schnelle, günstige britische Männerstimme.",
      xaiEve:
        "xAI Eve - Ausdrucksstarke Frauenstimme mit Emotionssteuerung im Text.",
      geminiZephyr:
        "Gemini Zephyr - Helle Frauenstimme, über 100 Sprachen, steuerbarer Vortrag.",
      geminiPuck:
        "Gemini Puck - Lebhafte Männerstimme, über 100 Sprachen, steuerbarer Vortrag.",
      elevenlabsV4Voice:
        "ElevenLabs-v4-Stimme. Studioqualität mit natürlichem Atmen und echter Emotion in über 70 Sprachen.",
      elevenlabsV4TurboVoice:
        "ElevenLabs-v4-Turbo-Stimme. Klingt so natürlich wie v4, antwortet schneller und kostet die Hälfte.",
      elevenlabsV3Voice:
        "ElevenLabs-v3-Stimme zum Vorlesen von Geschichten. Audio-Tags wie [whispers], [sighs] oder [laughs] steuern die Emotion, in über 70 Sprachen.",
      minimaxSpeechVoice:
        "Charakterstimme von MiniMax Speech 2.8 HD. Ausdrucksstarker Vortrag für Erzählungen, Hörbücher und Rollenspiele.",
      maiVoice:
        "Muttersprachliche Stimme von Microsoft MAI-Voice 2.1. Studioqualität, bleibt auch bei langen Texten gleichmäßig und liest ihre eigene Sprache.",
      geminiVoice:
        "Gemini-Stimme. Liest über 100 Sprachen und folgt Anweisungen zum Vortrag.",
      openaiMiniVoice:
        "Stimme von OpenAI GPT-4o mini TTS. Natürlicher Klang, mehrsprachig, günstig pro Zeichen.",
      kokoroVoice:
        "Kokoro-Stimme. Offenes 82M-Modell mit dem niedrigsten Preis pro Zeichen. Unzensiert.",
      xaiVoice:
        "xAI-Stimme. Ausdrucksstarke Sprache in über 20 Sprachen, Emotionen per Tag im Text steuerbar.",
      orpheusVoice:
        "Orpheus-Stimme. Offenes 3B-Modell mit natürlichem englischem Sprechtempo und Effekten wie Lachen und Seufzen.",
      qwen3Voice:
        "Qwen3-TTS-Stimme. Offenes Modell, liest zehn Sprachen, darunter Deutsch.",
      deepgramAuraVoice:
        "Deepgram-Aura-2-Stimme. Klar und schnell, gebaut für Antworten in Echtzeit. Liest in ihrer eigenen Sprache.",
      inworldMaxVoice:
        "Inworld-TTS-1.5-Max-Stimme. Das Spitzenmodell von Inworld: natürlich und ausdrucksstark, in der eigenen Sprache der Stimme.",
      voxtralVoice:
        "Mistral-Voxtral-Stimme mit fester Stimmung, die im Namen steht. Neutral für lange Texte, die anderen für Szenen und Dialoge.",
    },
    names: modelTranslations.names,
  },
};

export default translations;
