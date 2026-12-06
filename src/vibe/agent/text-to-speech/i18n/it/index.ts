// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/it";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  tags: {
    speech: "Discorso",
    tts: "Testo a velocità",
    ai: "IA",
  },

  post: {
    title: "Testo a Discorso",
    titleShort: "Testo a Discorso",
    dynamicTitle: "Discorso: {{text}}",
    description:
      "Trasforma il testo in audio. Se ometti voiceId, verrà usata la voce che hai impostato. Trovi le voci disponibili e il costo per carattere nello strumento models (modelType=audio). Il link all’audio è in audioUrl.",
    form: {
      title: "Testo a Conversione di Discorso",
      description: "Inserire il testo per convertire in discorso",
    },
    text: {
      label: "Testo",
      description: "Testo da convertire in discorso (max 5000 caratteri)",
      placeholder: "Inserisci il testo che vuoi convertire in discorso...",
    },
    language: {
      label: "Lingua della voce",
      description:
        "Scegli la lingua e l’accento della voce. Scrivi il testo in quella lingua.",
      defaultOption: "Usa la lingua dell’interfaccia",
    },
    voice: {
      label: "Voce",
      description:
        "Modello vocale. Utilizzare lo strumento dei modelli (modelType = audio) per sfogliare le voci disponibili e i loro id.",
    },
    customVoice: {
      label: "La tua voce",
      description:
        "ID di una delle tue voci clonate (strumento voices). Se lo indichi, sostituisce voiceId e il testo viene letto con quella voce.",
      group: "Le tue voci",
      cloned: "Voce clonata",
    },
    download: "Scarica",
    response: {
      title: "Risultato audio",
      description: "L'audio vocale generato",
      success: "Operazione riuscita",
      audioUrl: "Audio URL",
      creditCost: "Crediti utilizzati",
      clonedVoiceId: "Voce clonata usata",
    },
    submitButton: {
      label: "Parla.",
      loadingText: "Sinthesizing...",
    },
    errors: {
      validation_failed: {
        title: "Errore di convalida",
        description: "Il testo o i parametri forniti non sono validi",
      },
      network_error: {
        title: "Errore di rete",
        description: "Impossibile connettersi al server",
      },
      unauthorized: {
        title: "Autenticazione richiesta",
        description: "Devi essere connesso all'utilizzo di text-to-speech",
      },
      forbidden: {
        title: "Accesso negato",
        description: "Non hai il permesso di usare text-to-speech",
      },
      not_found: {
        title: "Non trovato",
        description: "La risorsa richiesta non è stata trovata",
      },
      server_error: {
        title: "Errore del server",
        description:
          "Si è verificato un errore durante la conversione del testo in parola",
      },
      unknown_error: {
        title: "Errore sconosciuto",
        description: "Si è verificato un errore imprevisto",
      },
      unsaved_changes: {
        title: "Modifiche non salvate",
        description: "Hai modifiche non salvate",
      },
      conflict: {
        title: "Conflitto",
        description: "Si è verificato un conflitto",
      },
      noTtsProviderConfigured:
        "Nessun fornitore di testo-a-speech è configurato. Aggiungi OPENAI_API_KEY, EDEN_AI_API_KEY  o ELEVENLABS_API_KEY, oppure collega un provider di inferenza di sistema.",
      notConfigured:
        "La chiave {{label}} API non è configurata. Aggiungi {{envKey}} = <your-key> al tuo file.env. Ottieni la tua chiave a {{url}}",
      conversionFailed: "La sintesi vocale è fallita: {{error}}",
      unsupportedLanguage: "Nessuna voce disponibile supporta questa lingua.",
      providerUnavailable:
        "Il provider vocale non è temporaneamente disponibile. Nessun credito è stato addebitato. Riprova tra poco o scegli un'altra voce.",
      noText: "Nessun testo fornito",
      noAudioUrl: "Nessun audio URL ricevuto dal fornitore",
      audioFetchFailed:
        "Incapace di creare il file audio. Per favore prova di nuovo.",
      providerError: "Errore del provider: {{error}}",
      internalError: "Errore del server interno",
      unsupportedProvider: "provider TTS non supportato per voce: {{voiceId}}",
      creditsFailed: "Non è riuscito a dedurre i crediti: {{error}}",
      balanceCheckFailed:
        "Non è possibile controllare il saldo di credito. Per favore prova di nuovo.",
      insufficientCredits:
        "Crediti insufficienti per la sintesi vocale. Saldo: {{balance}}, minimo richiesto: {{minimum}}. Ricarica per continuare.",
    },
    success: {
      title: "Operazione riuscita",
      description: "Testo convertito in parola con successo",
      conversionComplete: "Sintesi del discorso completata con successo",
    },
  },
  languages: {
    en: "Inglese",
    de: "Tedesco",
    pl: "Polacco",
    es: "Spagnolo",
    sk: "Slovacco",
    hi: "Hindi",
    pt: "Portoghese",
    id: "Indonesiano",
    fr: "Francese",
    it: "Italiano",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan legge ad alta voce in 10 lingue, tra cui il tedesco, con il modello vocale aperto Qwen3.",
      orpheusTara:
        "Tara legge in inglese con un ritmo espressivo ed effetti vocali.",
      openaiAlloy:
        "Lega OpenAI - Voce bilanciata e neutrale per contenuti professionali",
      openaiNova:
        "OpenAI Nova - Caldo, voce amichevole ideale per applicazioni di conversazione",
      openaiOnyx:
        "OpenAI Onyx - voce profonda e autorevole per contenuti formali",
      openaiEcho: "OpenAI Echo - Chiaro, voce articolata con ritmo naturale",
      openaiShimmer:
        "OpenAI Shimmer - Voce espressiva e dinamica per coinvolgere contenuti",
      openaiFable: "OpenAI Fable - voce espressiva, narrante",
      elevenlabsRachel:
        "ElevenLabs Rachel - Voce femminile naturale con gamma emotiva",
      elevenlabsJosh:
        "ElevenLabs Josh - Voce maschile naturale con il tono conversazione",
      elevenlabsBella:
        "ElevenLabs Bella - Voce femminile caldo con consegna morbida",
      elevenlabsAdam:
        "ElevenLabs Adam - Voce maschio professionale per la creazione di contenuti",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo - Stessa voce su v4 Turbo. Metà del prezzo, risposte quasi istantanea.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo - Stessa voce su v4 Turbo. Metà del prezzo, risposte quasi istantanea.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo - Stessa voce su v4 Turbo. Metà del prezzo, risposte quasi istantanea.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo - Stessa voce su v4 Turbo. Metà del prezzo, risposte quasi istantanea.",
      kokoroBella:
        "Kokoro Bella - Modello 82M in peso aperto, voce femminile americana calda. Senza censura.",
      kokoroSarah:
        "Kokoro Sarah - Modello a peso aperto 82M, voce femminile americana chiara. Senza censura.",
      kokoroNicole:
        "Kokoro Nicole - Modello a peso aperto 82M, voce femminile soft low-key. Senza censura.",
      kokoroAdam:
        "Kokoro Adam - Modello a peso aperto 82M, voce maschile americana costante. Senza censura.",
      kokoroMichael:
        "Kokoro Michael - Modello di 82M a peso aperto, voce maschile americana sicura. Senza censura.",
      kokoroEmma:
        "Kokoro Emma - Modello 82M a peso aperto, voce femminile britannica. Senza censura.",
      kokoroGeorge:
        "Kokoro George - Modello di 82M a peso aperto, voce maschile britannica. Senza censura.",
      voxtralPaul:
        "Voxtral Mini legge testi inglesi con la voce neutra di Paul.",
      pollyInes: "Voce naturale di Amazon Polly in portoghese europeo.",
      pollyCamila: "Voce naturale di Amazon Polly in portoghese brasiliano.",
      inworldMaite:
        "Una voce in portoghese brasiliano per narrazioni e testi di tutti i giorni.",
      inworldAshley:
        "Inworld Ashley - Veloce, a basso costo voce femminile con consegna vivace.",
      inworldCraig:
        "Inworld Craig - Veloce, a basso costo voce maschile inglese.",
      xaiEve:
        "xAI Eve - Voce femminile espressiva con controlli di emozione in linea.",
      geminiZephyr:
        "Gemini Zephyr - Voce femminile brillante, 100+ lingue, istruzioni di consegna.",
      geminiPuck:
        "Gemini Puck - Voce maschile, 100+ lingue, istruzioni di consegna.",
      elevenlabsV4Voice:
        "Voce ElevenLabs v4. Qualità da studio con respiro naturale ed emozione in oltre 70 lingue.",
      elevenlabsV4TurboVoice:
        "Voce ElevenLabs v4 Turbo. Naturale come v4, risponde più in fretta e costa la metà.",
      elevenlabsV3Voice:
        "Voce ElevenLabs v3 per raccontare storie. Tag audio come [whispers], [sighs] o [laughs] guidano l'emozione in oltre 70 lingue.",
      minimaxSpeechVoice:
        "Voce di personaggio MiniMax Speech 2.8 HD. Interpretazione espressiva per narrazione, audiolibri e gioco di ruolo.",
      maiVoice:
        "Voce madrelingua Microsoft MAI-Voice 2.1. Qualità da studio, costante sui testi lunghi, legge nella propria lingua.",
      geminiVoice:
        "Voce Gemini. Legge oltre 100 lingue e segue indicazioni sull'interpretazione.",
      openaiMiniVoice:
        "Voce OpenAI GPT-4o mini TTS. Timbro naturale, multilingue, prezzo basso per carattere.",
      kokoroVoice:
        "Voce Kokoro. Modello aperto da 82M con il prezzo per carattere più basso. Senza censura.",
      xaiVoice:
        "Voce xAI. Parlato espressivo in oltre 20 lingue, emozioni regolabili direttamente nel testo.",
      orpheusVoice:
        "Voce Orpheus. Modello aperto da 3B con ritmo inglese naturale ed effetti come risate e sospiri.",
      qwen3Voice:
        "Voce Qwen3 TTS. Modello aperto che legge 10 lingue, italiano compreso.",
      deepgramAuraVoice:
        "Voce Deepgram Aura-2. Parlato chiaro e risposta rapida, pensata per il tempo reale. Legge nella propria lingua.",
      inworldMaxVoice:
        "Voce Inworld TTS 1.5 Max. Il modello di punta di Inworld: resa naturale ed espressiva, nella lingua della voce.",
      voxtralVoice:
        "Voce Mistral Voxtral con uno stato d'animo fisso, indicato nel nome. Quella neutra per i testi lunghi, le altre per scene e dialoghi.",
    },
    names: modelTranslations.names,
  },
};
