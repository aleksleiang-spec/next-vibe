import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Fatturazione",
  },
  post: {
    title: "Riconciliazione costi fornitore",
    titleShort: "Costi fornitore",
    description:
      "Recupera il costo reale OpenRouter delle richieste terminate prima che arrivasse il loro costo (interrotte, fallite, reinviate) e segna quali sono finite nel registro crediti. Agli utenti qui non viene addebitato nulla.",
    container: {
      title: "Riconciliazione costi fornitore",
      description: "Verifica i costi di generazione in sospeso",
    },
    fields: {
      batchSize: {
        label: "Richieste max",
        description: "Numero massimo di richieste gestite per esecuzione",
      },
      dryRun: {
        label: "Prova",
        description:
          "Conta solo le richieste in scadenza, senza verificare né modificare nulla",
      },
    },
    response: {
      claimed: "Richieste in scadenza",
      settled: "Costo noto",
      lookedUp: "Verificate su OpenRouter",
      retrying: "Nuovo tentativo più tardi",
      notFound: "Mai addebitate",
      failed: "Verifica abbandonata",
      ledgered: "Nel registro",
      absorbedCostUsd: "Costo fuori registro ($)",
      executionTimeMs: "Tempo di esecuzione (ms)",
    },
    success: {
      title: "Costi riconciliati",
      description: "Costi di generazione in sospeso verificati",
    },
  },
  errors: {
    failed: "Riconciliazione costi fornitore non riuscita: {{error}}",
    server: {
      title: "Errore di riconciliazione",
      description: "La riconciliazione dei costi fornitore non è riuscita",
    },
  },
  task: {
    name: "Riconciliazione costi fornitore",
    description:
      "Ogni 10 minuti: recupera il costo reale OpenRouter delle richieste terminate senza costo",
  },
};
