import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Manutenzione",
  },
  post: {
    title: "File delle chat eliminate",
    titleShort: "Pulizia file chat",
    description:
      "Trova i file la cui chat non esiste più e li elimina. Sempre per le chat segnate come eliminate, per i file non collegati solo su richiesta esplicita.",
    container: {
      title: "File delle chat eliminate",
      description: "Controlla o elimina i file rimasti",
    },
    fields: {
      dryRun: {
        label: "Prova",
        description: "Conta i file orfani senza eliminarli",
      },
      includeUntracked: {
        label: "Includi non collegati",
        description:
          "Elimina anche i file dell'account in cartelle a cui non punta nessuna chat, nessun risultato Studio e nessun job API",
      },
      minAgeDays: {
        label: "Età minima (giorni)",
        description: "I file non collegati devono avere almeno questa età",
      },
      maxNamespaces: {
        label: "Cartelle max per esecuzione",
        description: "Smetti di eliminare dopo questo numero di cartelle",
      },
    },
    response: {
      namespacesScanned: "Cartelle analizzate",
      storedThreads: "Chat esistenti",
      tombstonedOrphans: "Chat eliminate con file",
      untrackedOrphans: "Cartelle non collegate",
      skipped: "Cartelle saltate",
      filesMatched: "File orfani",
      bytesMatched: "Byte orfani",
      namespacesDeleted: "Cartelle svuotate",
      filesDeleted: "File eliminati",
      bytesDeleted: "Byte eliminati",
      failed: "Non riusciti",
      limitReached: "Limite raggiunto",
      scanComplete: "Analisi completa",
      executionTimeMs: "Durata (ms)",
    },
    success: {
      title: "Pulizia completata",
      description: "Pulizia dei file chat terminata",
    },
  },
  errors: {
    failed: "Pulizia dei file chat non riuscita: {{error}}",
    server: {
      title: "Errore di pulizia",
      description: "Pulizia dei file chat non riuscita",
    },
  },
  task: {
    name: "File delle chat eliminate",
    description:
      "Eliminazione giornaliera dei file delle chat eliminate su questa istanza",
  },
};
