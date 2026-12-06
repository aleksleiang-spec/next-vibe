import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Údržba",
  },
  post: {
    title: "Súbory odstránených chatov",
    titleShort: "Čistenie súborov chatov",
    description:
      "Nájde súbory, ktorých chat už neexistuje, a odstráni ich. Pri chatoch označených ako odstránené vždy, nepriradené len na výslovnú žiadosť.",
    container: {
      title: "Súbory odstránených chatov",
      description: "Skontrolovať alebo odstrániť zvyšné súbory",
    },
    fields: {
      dryRun: {
        label: "Skúšobný beh",
        description: "Spočítať osirelé súbory bez odstránenia",
      },
      includeUntracked: {
        label: "Zahrnúť nepriradené",
        description:
          "Odstrániť aj súbory účtu v priečinkoch, na ktoré neodkazuje žiadny chat, výsledok Studia ani úloha API",
      },
      minAgeDays: {
        label: "Minimálny vek (dni)",
        description: "Nepriradené súbory musia byť aspoň takto staré",
      },
      maxNamespaces: {
        label: "Max. priečinkov na beh",
        description: "Po tomto počte priečinkov prestať odstraňovať",
      },
    },
    response: {
      namespacesScanned: "Skontrolované priečinky",
      storedThreads: "Existujúce chaty",
      tombstonedOrphans: "Odstránené chaty so súbormi",
      untrackedOrphans: "Nepriradené priečinky",
      skipped: "Preskočené priečinky",
      filesMatched: "Osirelé súbory",
      bytesMatched: "Osirelé bajty",
      namespacesDeleted: "Vyprázdnené priečinky",
      filesDeleted: "Odstránené súbory",
      bytesDeleted: "Odstránené bajty",
      failed: "Zlyhané",
      limitReached: "Limit dosiahnutý",
      scanComplete: "Kontrola dokončená",
      executionTimeMs: "Trvanie (ms)",
    },
    success: {
      title: "Čistenie hotové",
      description: "Čistenie súborov chatov skončilo",
    },
  },
  errors: {
    failed: "Čistenie súborov chatov zlyhalo: {{error}}",
    server: {
      title: "Chyba čistenia",
      description: "Čistenie súborov chatov zlyhalo",
    },
  },
  task: {
    name: "Súbory odstránených chatov",
    description:
      "Denné odstraňovanie súborov chatov odstránených na tejto inštancii",
  },
};
