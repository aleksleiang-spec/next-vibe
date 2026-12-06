import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Export",
  },
  get: {
    title: "Exporter la conversation",
    titleShort: "Exporter",
    description:
      "Téléchargez une conversation en JSON (chaque message, chaque appel d'outil avec son résultat, le modèle et l'horodatage) et en transcription Markdown lisible. Les clés et identifiants sont retirés.",
    threadId: {
      label: "Conversation",
      description: "La conversation à exporter",
    },
    rootFolderId: {
      label: "Dossier",
      description:
        "Dossier racine de la conversation. Les conversations en navigation privée s'exportent depuis ce navigateur.",
    },
    response: {
      title: "Titre",
      messageCount: "Messages",
      json: "Export JSON",
      jsonFilename: "Nom du fichier JSON",
      markdown: "Transcription Markdown",
      markdownFilename: "Nom du fichier Markdown",
    },
    errors: {
      validation: {
        title: "Requête invalide",
        description: "Vérifiez l'ID de la conversation et réessayez",
      },
      unauthorized: {
        title: "Connexion requise",
        description: "Connectez-vous pour exporter cette conversation",
      },
      forbidden: {
        title: "Accès refusé",
        description:
          "Vous ne pouvez exporter que les conversations que vous pouvez lire",
      },
      notFound: {
        title: "Conversation introuvable",
        description: "Cette conversation a été supprimée ou n'a jamais existé",
      },
      network: {
        title: "Erreur réseau",
        description: "L'export n'a pas pu joindre le serveur",
      },
      server: {
        title: "Échec de l'export",
        description: "Impossible d'exporter la conversation. Réessayez.",
      },
      unknown: {
        title: "Erreur inattendue",
        description: "L'export s'est arrêté sans prévenir. Réessayez.",
      },
      unsavedChanges: {
        title: "Modifications non enregistrées",
        description: "Enregistrez ou annulez d'abord vos modifications",
      },
      conflict: {
        title: "Conflit",
        description: "La conversation a changé pendant l'export. Réessayez.",
      },
    },
    success: {
      title: "Export prêt",
      description: "Votre conversation est prête à être téléchargée",
    },
  },
  markdown: {
    untitled: "Conversation sans titre",
    threadId: "ID de la conversation",
    folder: "Dossier",
    created: "Créée le",
    updated: "Dernière activité",
    exported: "Exportée le",
    messages: "Messages",
    model: "Modèle",
    toolCall: "Appel d'outil",
    arguments: "Entrée",
    result: "Résultat",
    error: "Erreur",
    roles: {
      user: "Vous",
      assistant: "Assistant",
      system: "Système",
      tool: "Outil",
      error: "Erreur",
    },
    folders: {
      private: "Privé",
      shared: "Partagé",
      public: "Public",
      incognito: "Navigation privée",
      background: "Arrière-plan",
      remote: "Distant",
    },
  },
  widget: {
    intro:
      "Le JSON contient tout, y compris les appels d'outils et les horodatages. Le Markdown se lit comme le chat.",
    downloadJson: "Télécharger le JSON",
    downloadMarkdown: "Télécharger le Markdown",
    messageCount: "{{count}} messages",
  },
  menu: {
    export: "Exporter",
    exportJson: "JSON (toutes les données)",
    exportMarkdown: "Markdown (lisible)",
    sendToSupport: "Envoyer au support",
  },
  support: {
    dialogTitle: "Envoyer cette conversation au support",
    dialogDescription:
      "« {{title}} » est jointe. Dites-nous ce qui n'a pas marché, ou envoyez-la telle quelle.",
    preparing: "Ajout de la conversation...",
  },
};
