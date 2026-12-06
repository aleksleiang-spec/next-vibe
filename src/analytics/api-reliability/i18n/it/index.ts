import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Affidabilità",
  },

  get: {
    title: "Affidabilità API",
    titleShort: "Affidabilità API",
    description:
      "Tasso di successo, latenza e tipi di errore delle richieste /v1, per modello e per chiave API.",
    hours: "Periodo (ore)",
    since: "Dal",
    empty: "Nessuna richiesta /v1 in questo periodo.",
    successRateHint:
      "Il tasso di successo non conta gli errori lato client (richiesta non valida, chiave mancante, crediti esauriti).",
    totals: {
      requests: "Richieste",
      ok: "Riuscite",
      successRate: "Tasso di successo",
      p50Ms: "p50 totale",
      p95Ms: "p95 totale",
      ttftP50Ms: "p50 primo token",
      ttftP95Ms: "p95 primo token",
      latency: "p50 / p95 totale",
      firstToken: "p50 / p95 primo token",
      credits: "Crediti addebitati",
    },
    sections: {
      models: "Per modello",
      keys: "Per chiave API",
      errors: "Errori per tipo",
    },
    columns: {
      model: "Modello",
      provider: "Provider",
      key: "Chiave API",
      user: "Account",
      requests: "Richieste",
      successRate: "Successo",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 primo token",
      ttftP95Ms: "p95 primo token",
      retries: "Tentativi ripetuti",
      topErrorClass: "Errore più frequente",
      status: "Stato",
      errorClass: "Tipo",
      errorCode: "Codice",
      count: "Numero",
      credits: "Crediti",
    },
    success: {
      title: "Report caricato",
      description: "Esiti /v1 per il periodo selezionato.",
    },
  },

  cleanup: {
    title: "Elimina i vecchi esiti /v1",
    titleShort: "Pulizia esiti",
    description:
      "Elimina le righe degli esiti delle richieste /v1 più vecchie del periodo di conservazione.",
    taskName: "Pulizia esiti /v1",
    taskDescription:
      "Ogni giorno: elimina le righe degli esiti /v1 oltre il periodo di conservazione.",
    deleted: "Righe eliminate",
    retentionDays: "Conservazione (giorni)",
    success: {
      title: "Pulizia completata",
      description: "Le vecchie righe degli esiti sono state eliminate.",
    },
  },

  capAlert: {
    title: "Avviso limite giornaliero provider",
    titleShort: "Avviso limite",
    description:
      "Avvisa il team ops via mail quando una chiave provider raggiunge l'80% o il 100% del limite di spesa giornaliero. Una mail per provider, soglia e giorno UTC.",
    taskName: "Avviso limite giornaliero provider",
    taskDescription:
      "Ogni 15 minuti: confronta la spesa di oggi registrata nel ledger per ogni provider con il limite giornaliero della sua chiave.",
    alertsSent: "Avvisi inviati",
    providersChecked: "Provider controllati",
    success: {
      title: "Limiti controllati",
      description:
        "La spesa dei provider è stata confrontata con i limiti giornalieri.",
    },
  },

  errors: {
    validation: {
      title: "Dati non validi",
      description: "Controlla i valori e riprova.",
    },
    network: {
      title: "Errore di rete",
      description: "La richiesta non è arrivata al server.",
    },
    unauthorized: {
      title: "Accesso richiesto",
      description: "Accedi come admin per continuare.",
    },
    forbidden: {
      title: "Accesso negato",
      description: "Solo per admin.",
    },
    notFound: {
      title: "Non trovato",
      description: "Nessun risultato.",
    },
    server: {
      title: "Errore del server",
      description: "Impossibile caricare o modificare i dati sugli esiti.",
    },
    unknown: {
      title: "Errore sconosciuto",
      description: "Si è verificato un problema imprevisto.",
    },
    unsavedChanges: {
      title: "Modifiche non salvate",
      description: "Salva o annulla prima le modifiche.",
    },
    conflict: {
      title: "Conflitto",
      description: "Nel frattempo i dati sono cambiati.",
    },
  },
};
