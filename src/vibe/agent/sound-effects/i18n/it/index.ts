import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Effetti sonori",
    audio: "Audio",
    generation: "Generazione",
    ai: "IA",
  },
  post: {
    title: "Genera effetto sonoro",
    titleShort: "Effetto sonoro",
    dynamicTitle: "Suono: {{prompt}}",
    description:
      "Genera un breve effetto sonoro da una descrizione testuale: passi, pioggia, una porta sbattuta, un clic dell'interfaccia, un'esplosione, un'atmosfera. Non per musica o parlato (usa generate_music o la sintesi vocale). Passa durationSeconds (1-30, predefinito 5) e, se vuoi, model e loop. Restituisce audioUrl, durationSeconds e creditCost.",
    form: {
      title: "Effetto sonoro",
      description: "Descrivi il suono e scegli la durata",
    },
    prompt: {
      label: "Descrizione del suono",
      description:
        "Come deve suonare? Indica la fonte, l'ambiente e l'atmosfera, ad esempio pioggia battente su un tetto di lamiera, tuoni in lontananza.",
      placeholder:
        "Pioggia battente su un tetto di lamiera, tuoni in lontananza...",
    },
    model: {
      label: "Modello",
      description:
        "ID del modello di effetti sonori. Lascia vuoto per ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Durata in secondi",
      description:
        "Durata della clip in secondi (1-30). Ogni modello ha un suo massimo; le richieste più lunghe vengono accorciate a quel limite.",
    },
    loop: {
      label: "Loop continuo",
      description:
        "La clip finisce come inizia, così si ripete senza stacchi. Solo ElevenLabs.",
    },
    backButton: {
      label: "Indietro",
    },
    submitButton: {
      label: "Genera suono",
      loadingText: "Generazione...",
    },
    response: {
      audioUrl: "File audio",
      creditCost: "Crediti usati",
      generatedSeconds: "Durata in secondi",
    },
    errors: {
      validation_failed: {
        title: "Controlla i dati",
        description: "Descrivi il suono e scegli una durata da 1 a 30 secondi.",
      },
      network_error: {
        title: "Errore di rete",
        description: "Impossibile raggiungere il servizio di effetti sonori.",
      },
      unauthorized: {
        title: "Accesso richiesto",
        description: "Accedi per generare effetti sonori.",
      },
      forbidden: {
        title: "Non consentito",
        description: "Non hai il permesso di usare questo strumento.",
      },
      not_found: {
        title: "Modello non trovato",
        description: "Questo modello di effetti sonori non esiste.",
      },
      server_error: {
        title: "Errore del server",
        description: "Qualcosa si è rotto durante la generazione del suono.",
      },
      unknown_error: {
        title: "Errore sconosciuto",
        description: "Non è stato possibile generare il suono.",
      },
      unsaved_changes: {
        title: "Modifiche non salvate",
        description: "Salva prima le modifiche.",
      },
      conflict: {
        title: "Conflitto",
        description:
          "Un'altra richiesta ha modificato questo elemento nello stesso momento.",
      },
      providerUnavailable:
        "{{model}} non è disponibile su questo server in questo momento. Scegli un altro modello.",
      promptTooLong:
        "{{model}} accetta al massimo {{limit}} caratteri. Accorcia la descrizione.",
      generationFailed: "Non è stato possibile generare il suono: {{error}}",
      contentRejected:
        "Il provider ha rifiutato questa descrizione. Riformulala e riprova.",
      noAudio:
        "Il provider non ha restituito audio. Non ti è stato addebitato nulla.",
    },
    success: {
      title: "Suono pronto",
      description: "Il tuo effetto sonoro è pronto da ascoltare e scaricare.",
    },
  },
  widget: {
    perSecond: "{{amount}} crediti / s",
    seconds: "{{count}} s",
    range: "Da {{min}} a {{max}} s",
    download: "Scarica",
    creating: "Sto generando il tuo suono...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
