import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Abrechnung",
  },
  post: {
    title: "Anbieterkosten abgleichen",
    titleShort: "Anbieterkosten",
    description:
      "Holt die echten OpenRouter-Kosten für Anfragen, die vor ihrer Kostenmeldung endeten (gestoppt, fehlgeschlagen, neu gesendet), und markiert, welche Anfragen im Credit-Ledger stehen. Nutzern wird hier nichts berechnet.",
    container: {
      title: "Anbieterkosten abgleichen",
      description: "Offene Generierungskosten abfragen",
    },
    fields: {
      batchSize: {
        label: "Max. Anfragen",
        description: "Höchstzahl der Anfragen pro Lauf",
      },
      dryRun: {
        label: "Probelauf",
        description:
          "Fällige Anfragen nur zählen, nichts abfragen, nichts ändern",
      },
    },
    response: {
      claimed: "Fällige Anfragen",
      settled: "Kosten bekannt",
      lookedUp: "Bei OpenRouter abgefragt",
      retrying: "Später erneut",
      notFound: "Nie berechnet",
      failed: "Abfrage aufgegeben",
      ledgered: "Im Ledger",
      absorbedCostUsd: "Kosten außerhalb des Ledgers ($)",
      executionTimeMs: "Laufzeit (ms)",
    },
    success: {
      title: "Kosten abgeglichen",
      description: "Offene Generierungskosten abgefragt",
    },
  },
  errors: {
    failed: "Abgleich der Anbieterkosten fehlgeschlagen: {{error}}",
    server: {
      title: "Abgleichsfehler",
      description: "Der Abgleich der Anbieterkosten ist fehlgeschlagen",
    },
  },
  task: {
    name: "Anbieterkosten abgleichen",
    description:
      "Alle 10 Minuten: holt die echten OpenRouter-Kosten für Anfragen, die ohne Kostenmeldung endeten",
  },
};
