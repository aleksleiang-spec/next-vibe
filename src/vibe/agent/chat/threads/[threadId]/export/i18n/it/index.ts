import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Esporta",
  },
  get: {
    title: "Esporta conversazione",
    titleShort: "Esporta",
    description:
      "Scarica una conversazione in JSON (ogni messaggio, ogni chiamata a strumento con il risultato, modello e orario) e come trascrizione Markdown leggibile. Chiavi e credenziali vengono rimosse.",
    threadId: {
      label: "Conversazione",
      description: "La conversazione da esportare",
    },
    rootFolderId: {
      label: "Cartella",
      description:
        "Cartella principale della conversazione. Le conversazioni in incognito si esportano da questo browser.",
    },
    response: {
      title: "Titolo",
      messageCount: "Messaggi",
      json: "Esportazione JSON",
      jsonFilename: "Nome del file JSON",
      markdown: "Trascrizione Markdown",
      markdownFilename: "Nome del file Markdown",
    },
    errors: {
      validation: {
        title: "Richiesta non valida",
        description: "Controlla l'ID della conversazione e riprova",
      },
      unauthorized: {
        title: "Accesso richiesto",
        description: "Accedi per esportare questa conversazione",
      },
      forbidden: {
        title: "Nessun accesso",
        description: "Puoi esportare solo le conversazioni che puoi leggere",
      },
      notFound: {
        title: "Conversazione non trovata",
        description:
          "Questa conversazione è stata eliminata o non è mai esistita",
      },
      network: {
        title: "Errore di rete",
        description: "L'esportazione non ha raggiunto il server",
      },
      server: {
        title: "Esportazione non riuscita",
        description:
          "Non è stato possibile esportare la conversazione. Riprova.",
      },
      unknown: {
        title: "Errore imprevisto",
        description: "L'esportazione si è interrotta all'improvviso. Riprova.",
      },
      unsavedChanges: {
        title: "Modifiche non salvate",
        description: "Prima salva o annulla le modifiche",
      },
      conflict: {
        title: "Conflitto",
        description:
          "La conversazione è cambiata durante l'esportazione. Riprova.",
      },
    },
    success: {
      title: "Esportazione pronta",
      description: "La tua conversazione è pronta da scaricare",
    },
  },
  markdown: {
    untitled: "Conversazione senza titolo",
    threadId: "ID conversazione",
    folder: "Cartella",
    created: "Creata",
    updated: "Ultima attività",
    exported: "Esportata",
    messages: "Messaggi",
    model: "Modello",
    toolCall: "Chiamata a strumento",
    arguments: "Input",
    result: "Risultato",
    error: "Errore",
    roles: {
      user: "Tu",
      assistant: "Assistente",
      system: "Sistema",
      tool: "Strumento",
      error: "Errore",
    },
    folders: {
      private: "Privata",
      shared: "Condivisa",
      public: "Pubblica",
      incognito: "Incognito",
      background: "In background",
      remote: "Remota",
    },
  },
  widget: {
    intro:
      "Il JSON contiene tutto, anche chiamate a strumenti e orari. Il Markdown si legge come la chat.",
    downloadJson: "Scarica JSON",
    downloadMarkdown: "Scarica Markdown",
    messageCount: "{{count}} messaggi",
  },
  menu: {
    export: "Esporta",
    exportJson: "JSON (tutti i dati)",
    exportMarkdown: "Markdown (leggibile)",
    sendToSupport: "Invia all'assistenza",
  },
  support: {
    dialogTitle: "Invia questa conversazione all'assistenza",
    dialogDescription:
      "«{{title}}» è allegata. Dicci cosa non ha funzionato, oppure inviala così com'è.",
    preparing: "Alleghiamo la conversazione...",
  },
};
