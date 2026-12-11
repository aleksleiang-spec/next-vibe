import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Riconcilia NOWPayments",
    titleShort: "Riconcilia cripto",
    description:
      "Rilegge da NOWPayments i pagamenti cripto non conclusi e li completa con lo stesso percorso di un IPN firmato.",
    tag: "Pagamenti",
    container: {
      title: "Riconcilia NOWPayments",
      description:
        "Gli ordini con un ID pagamento salvato vengono verificati su NOWPayments",
    },
    fields: {
      lookbackDays: {
        label: "Retrospettiva (giorni)",
        description: "Solo ordini degli ultimi giorni",
      },
      limit: {
        label: "Ordini max",
        description: "Limite di pagamenti letti per esecuzione",
      },
      dryRun: {
        label: "Simulazione",
        description: "Conta soltanto, non modificare nulla",
      },
    },
    response: {
      checkedCount: "Ordini verificati",
      updatedCount: "Ordini aggiornati",
      failedCount: "Richieste fallite",
      dryRun: "Simulazione",
    },
    errors: {
      unauthorized: {
        title: "Non autorizzato",
        description: "Accedi come amministratore",
      },
      forbidden: {
        title: "Vietato",
        description: "Solo gli amministratori possono riconciliare i pagamenti",
      },
      server: {
        title: "Errore del server",
        description: "Impossibile riconciliare i pagamenti NOWPayments",
      },
      unknown: {
        title: "Errore sconosciuto",
        description: "Qualcosa è andato storto",
      },
      validation: {
        title: "Input non valido",
        description: "Controlla i valori di giorni e limite",
      },
    },
    success: {
      title: "Pagamenti riconciliati",
      description:
        "Gli ordini cripto non conclusi sono stati verificati su NOWPayments",
    },
  },
  task: {
    name: "Riconcilia NOWPayments",
    description:
      "Ogni ora: gli ordini cripto non conclusi con un ID pagamento salvato vengono riletti da NOWPayments",
  },
};
