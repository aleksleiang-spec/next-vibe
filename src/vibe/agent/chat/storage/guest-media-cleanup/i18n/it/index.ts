import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Manutenzione",
  },
  post: {
    title: "Pulizia dei file in incognito e degli ospiti",
    titleShort: "Conservazione dei file",
    description:
      "I file delle chat in incognito e degli strumenti usati come ospite vengono eliminati dopo quattro mesi. La scadenza vale anche per i file in incognito creati dopo aver effettuato l’accesso.",
    container: {
      title: "Pulizia dei file in incognito e degli ospiti",
      description: "Correre o visualizzare in anteprima la pulizia",
    },
    fields: {
      batchSize: {
        label: "Max delezioni",
        description:
          "Limite superiore di file cancellati per eseguire. Il resto aspetta la prossima corsa.",
      },
      dryRun: {
        label: "Simulazione",
        description:
          "Contare e registrare ciò che sarebbe cancellato, eliminare nulla",
      },
    },
    response: {
      cutoff: "Taglio",
      namespacesScanned: "Spazi di nome scansionati",
      storedThreadNamespaces: "Filetti salvati saltati",
      filesScanned: "File scansionati",
      eligibleFiles: "File da eliminare",
      eligibleBytes: "Byte da eliminare",
      filesDeleted: "File cancellati",
      bytesDeleted: "Bytes cancellato",
      skippedTooNew: "Kept: ritenzione interna",
      skippedUserOwned: "Kept: di proprietà del conto",
      skippedUnowned: "Kept: nessun proprietario",
      skippedAccountLead: "Conservati: file di Studio associati a un account",
      deferred: "Deferito alla prossima corsa",
      failed: "Sfigato",
      rowsDeleted: "Record di Studio eliminati",
      scanComplete: "Scansione completata",
      executionTimeMs: "Tempo di esecuzione (ms)",
    },
    success: {
      title: "Pulizia fatta",
      description: "Controllo dei tempi di conservazione completato",
    },
  },
  errors: {
    scheduledOnly:
      "Solo l’attività pianificata in produzione può eliminare i file.",
    failed: "Impossibile completare la pulizia dei file: {{error}}",
    server: {
      title: "Errore di pulizia",
      description: "Impossibile completare la pulizia dei file",
    },
  },
  task: {
    name: "Pulizia dei file in incognito e degli ospiti",
    description:
      "Ogni giorno elimina i file scaduti delle chat in incognito e degli strumenti usati come ospite.",
  },
};
