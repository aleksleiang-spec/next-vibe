import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Údržba",
  },
  post: {
    title: "Čistenie súborov z režimu inkognito a od hostí",
    titleShort: "Uchovávanie súborov",
    description:
      "Súbory z rozhovorov inkognito a z nástrojov použitých v režime hosťa sa odstránia po štyroch mesiacoch. Rovnaká lehota platí pre súbory vytvorené v režime inkognito po prihlásení.",
    container: {
      title: "Čistenie súborov z režimu inkognito a od hostí",
      description: "Zobraziť náhľad plánovaného čistenia",
    },
    fields: {
      batchSize: {
        label: "Limit odstránených súborov",
        description:
          "Najvyšší počet súborov odstránených pri jednom spustení. Zvyšné počkajú na ďalšie spustenie.",
      },
      dryRun: {
        label: "Skúšobný beh",
        description:
          "Spočíta všetky súbory a bajty určené na odstránenie bez ich odstránenia",
      },
    },
    response: {
      cutoff: "Hranica uchovávania",
      namespacesScanned: "Skontrolované menné priestory",
      storedThreadNamespaces: "Preskočené uložené vlákna",
      filesScanned: "Skontrolované súbory",
      eligibleFiles: "Súbory na odstránenie",
      eligibleBytes: "Bajty na odstránenie",
      filesDeleted: "Odstránené súbory",
      bytesDeleted: "Odstránené bajty",
      skippedTooNew: "Ponechané: lehota ešte neuplynula",
      skippedUserOwned: "Ponechané: patria účtu",
      skippedUnowned: "Ponechané: bez vlastníka",
      skippedAccountLead: "Ponechané: súbory zo Štúdia prepojené s účtom",
      deferred: "Odložené na ďalšie spustenie",
      failed: "Zlyhalo",
      rowsDeleted: "Odstránené záznamy štúdia",
      scanComplete: "Kontrola dokončená",
      executionTimeMs: "Čas vykonania (ms)",
    },
    success: {
      title: "Čistenie dokončené",
      description: "Kontrola lehôt uchovávania je hotová",
    },
  },
  errors: {
    scheduledOnly:
      "Súbory môže odstrániť iba naplánovaná úloha v produkčnom prostredí.",
    failed: "Čistenie súborov zlyhalo: {{error}}",
    server: {
      title: "Chyba čistenia",
      description: "Čistenie súborov zlyhalo",
    },
  },
  task: {
    name: "Čistenie súborov z režimu inkognito a od hostí",
    description:
      "Každý deň odstráni súbory z rozhovorov inkognito a z nástrojov použitých v režime hosťa, ktorým uplynula lehota.",
  },
};
