import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "Tutti gli esperimenti",
      modelStarterV1: "Prompt iniziali modello (v1)",
      pricingGuestSignupV1: "Scheda ospite prezzi (v1)",
      lowCreditPackNudgeV1: "Promemoria pacchetto saldo basso (v1)",
      guestCreditWallV1: "Aiuto al limite crediti ospite (v1)",
    },
    gateStatus: {
      underpowered: "Campione insufficiente",
      instrumentationAlert: "Avviso misurazione",
      winner: "Vincitore",
      retire: "Interrompi",
      keepRunning: "Continua",
    },
  },
  get: {
    title: "Esperimenti di crescita",
    titleShort: "Esperimenti",
    description:
      "Lettura giornaliera e cumulata degli esperimenti attivi: esposizioni umane, clic CTA, esiti maturi, verifica SRM e intervalli al 95%.",
    fields: {
      experiment: {
        label: "Esperimento",
        description: "Filtra un singolo test o controllali entrambi.",
      },
      startedAt: {
        label: "Avvio (UTC)",
        description:
          "Timestamp ISO-8601 UTC. Predefinito: rilascio del 2026-11-28 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Avvio (UTC)",
      queriedAt: "Interrogato (UTC)",
      experiments: "Riepilogo esperimenti",
      daily: "Dettaglio giornaliero UTC",
    },
    errors: {
      unauthorized: {
        title: "Non autorizzato",
        description: "Accedi come amministratore per vedere i dati.",
      },
      validation: {
        title: "Parametri non validi",
        description: "Inserisci un filtro valido e una data ISO-8601.",
      },
      server: {
        title: "Errore report",
        description: "Impossibile calcolare il report degli esperimenti.",
      },
      unknown: {
        title: "Errore sconosciuto",
        description: "Errore imprevisto durante il caricamento.",
      },
      network: {
        title: "Errore di rete",
        description: "Server non raggiungibile.",
      },
      forbidden: {
        title: "Accesso negato",
        description: "Richiesti privilegi di amministratore.",
      },
      notFound: {
        title: "Nessun dato",
        description: "Nessun dato trovato per questa richiesta.",
      },
      unsavedChanges: {
        title: "Modifiche non salvate",
        description: "Applica o annulla i filtri.",
      },
      conflict: {
        title: "Conflitto",
        description: "I dati sono cambiati. Aggiorna il report.",
      },
    },
    success: {
      title: "Esperimenti caricati",
      description: "Metriche degli esperimenti calcolate.",
    },
  },
  widget: {
    loading: "Caricamento metriche esperimenti...",
    empty: "Nessuna esposizione registrata dal {{startedAt}}.",
    summaryTitle: "Confronto varianti",
    dailyTitle: "Dettaglio giornaliero (UTC)",
    colExperiment: "Esperimento",
    colArm: "Variante",
    colDay: "Giorno UTC",
    colRaw: "Grezzi",
    colHuman: "Umani",
    colCrossovers: "Incroci",
    colClicks: "Clic CTA",
    colMature24h: "Maturi 24h",
    colModelUse24h: "Uso modello 24h",
    colChat24h: "Prima chat 24h",
    colMature7d: "Maturi 7g",
    colSignups7d: "Iscrizioni (7g / oss.)",
    colPaidObs: "Paganti (oss.)",
    colPackBuyers: "Acquirenti pacchetti (7g / oss.)",
    colPackNetUsd: "Pacchetti netto USD",
    colPackRefunds: "Rimborsi pacchetti",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Variazione {{lift}} (IC 95% {{low}} a {{high}})",
    noLiftYet: "Nessun dato maturo",
  },
};
