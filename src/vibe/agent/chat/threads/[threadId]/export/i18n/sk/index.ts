import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Export",
  },
  get: {
    title: "Exportovať konverzáciu",
    titleShort: "Exportovať",
    description:
      "Stiahni si konverzáciu ako JSON (každá správa, každé volanie nástroja s výsledkom, model a čas) a ako čitateľný prepis v Markdowne. Kľúče a prístupové údaje odstránime.",
    threadId: {
      label: "Konverzácia",
      description: "Konverzácia, ktorú chceš exportovať",
    },
    rootFolderId: {
      label: "Priečinok",
      description:
        "Hlavný priečinok konverzácie. Inkognito konverzácie sa exportujú z tohto prehliadača.",
    },
    response: {
      title: "Názov",
      messageCount: "Správy",
      json: "Export JSON",
      jsonFilename: "Názov súboru JSON",
      markdown: "Prepis v Markdowne",
      markdownFilename: "Názov súboru Markdown",
    },
    errors: {
      validation: {
        title: "Neplatná požiadavka",
        description: "Skontroluj ID konverzácie a skús to znova",
      },
      unauthorized: {
        title: "Treba sa prihlásiť",
        description: "Prihlás sa, aby si mohol exportovať túto konverzáciu",
      },
      forbidden: {
        title: "Bez prístupu",
        description: "Exportovať môžeš len konverzácie, ktoré môžeš čítať",
      },
      notFound: {
        title: "Konverzácia sa nenašla",
        description: "Táto konverzácia bola zmazaná alebo nikdy neexistovala",
      },
      network: {
        title: "Chyba siete",
        description: "Export sa nespojil so serverom",
      },
      server: {
        title: "Export zlyhal",
        description: "Konverzáciu sa nepodarilo exportovať. Skús to znova.",
      },
      unknown: {
        title: "Neočakávaná chyba",
        description: "Export sa nečakane zastavil. Skús to znova.",
      },
      unsavedChanges: {
        title: "Neuložené zmeny",
        description: "Najprv ulož alebo zahoď zmeny",
      },
      conflict: {
        title: "Konflikt",
        description: "Konverzácia sa počas exportu zmenila. Skús to znova.",
      },
    },
    success: {
      title: "Export je pripravený",
      description: "Konverzáciu si môžeš stiahnuť",
    },
  },
  markdown: {
    untitled: "Konverzácia bez názvu",
    threadId: "ID konverzácie",
    folder: "Priečinok",
    created: "Vytvorené",
    updated: "Posledná aktivita",
    exported: "Exportované",
    messages: "Správy",
    model: "Model",
    toolCall: "Volanie nástroja",
    arguments: "Vstup",
    result: "Výsledok",
    error: "Chyba",
    roles: {
      user: "Ty",
      assistant: "Asistent",
      system: "Systém",
      tool: "Nástroj",
      error: "Chyba",
    },
    folders: {
      private: "Súkromné",
      shared: "Zdieľané",
      public: "Verejné",
      incognito: "Inkognito",
      background: "Na pozadí",
      remote: "Vzdialené",
    },
  },
  widget: {
    intro:
      "JSON obsahuje všetko, aj volania nástrojov a časy. Markdown sa číta ako chat.",
    downloadJson: "Stiahnuť JSON",
    downloadMarkdown: "Stiahnuť Markdown",
    messageCount: "Správy: {{count}}",
  },
  menu: {
    export: "Exportovať",
    exportJson: "JSON (všetky dáta)",
    exportMarkdown: "Markdown (na čítanie)",
    sendToSupport: "Poslať podpore",
  },
  support: {
    dialogTitle: "Poslať túto konverzáciu podpore",
    dialogDescription:
      "„{{title}}“ je priložená. Napíš nám, čo sa pokazilo, alebo ju pošli bez komentára.",
    preparing: "Prikladáme konverzáciu...",
  },
};
