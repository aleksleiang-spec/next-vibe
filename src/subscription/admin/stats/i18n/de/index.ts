import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  get: {
    title: "Abo-Übersicht",
    titleShort: "Abo-Übersicht",
    description:
      "Sehen Sie, wie viele Abos aktiv, in der Testphase oder mit einer Zahlung im Rückstand sind.",
    form: {
      title: "Statistik-Dashboard",
      description: "Geschäftskennzahlen",
    },
    timePeriodOptions: {
      title: "Zeitraum",
      description: "Zeitraum konfigurieren",
    },
    timePeriod: { label: "Zeitraum", description: "Gruppierungsintervall" },
    dateRangePreset: {
      label: "Datumsbereich",
      description: "Vordefinierter Zeitraum",
    },
    response: {
      revenueStats: {
        title: "Umsatz",
        description: "Umsatzkennzahlen",
        mrr: { label: "MRR" },
        arr: { label: "ARR" },
        totalRevenue: { label: "Gesamtumsatz" },
        avgOrderValue: { label: "Ø Bestellwert" },
      },
      subscriptionStats: {
        title: "Abonnements",
        description: "Abo-Zahlen",
        activeCount: { label: "Aktiv" },
        trialingCount: { label: "Testphase" },
        pastDueCount: { label: "Überfällig" },
        canceledCount: { label: "Gekündigt" },
        churnRate: { label: "Abwanderungsrate" },
      },
      intervalStats: {
        title: "Abrechnungsintervalle",
        description: "Monatlich vs. jährlich",
        monthlyCount: { label: "Monatlich" },
        yearlyCount: { label: "Jährlich" },
        yearlyRevenuePct: { label: "% Jahresumsatz" },
      },
      creditStats: {
        title: "Credits",
        description: "Credit-Kennzahlen",
        totalPurchased: { label: "Gekauft" },
        spentFromFree: { label: "Aus dem Gratiskontingent" },
        totalSpent: { label: "Verbraucht" },
        packsSold: { label: "Pakete verkauft" },
        avgPackSize: { label: "Ø Paketgröße" },
      },
      referralStats: {
        title: "Empfehlungen",
        description: "Empfehlungsprogramm",
        totalReferrals: { label: "Gesamt" },
        conversionRate: { label: "Konversion" },
        totalEarned: { label: "Verdient" },
        pendingPayouts: { label: "Ausstehend" },
      },
      growthMetrics: {
        title: "Wachstum",
        description: "Umsatz- und Abo-Trends",
        revenueChart: {
          label: "Umsatzverlauf",
          description: "Umsatztrend",
        },
        subscriptionChart: {
          label: "Abo-Wachstum",
          description: "Aktive Abos",
        },
      },
      businessInsights: {
        title: "Einblicke",
        description: "Generierte Kennzahlen",
        generatedAt: { label: "Erstellt am" },
      },
    },
    errors: {
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Anmeldung erforderlich",
      },
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Parameter",
      },
      forbidden: {
        title: "Zugriff verweigert",
        description: "Admin-Zugang erforderlich",
      },
      server: {
        title: "Abo-Zahlen konnten nicht geladen werden",
        description: "Aktualisieren Sie die Abo-Übersicht.",
        detail: "Statistikauswertung fehlgeschlagen: {{error}}",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Ein unerwarteter Fehler ist aufgetreten",
      },
      conflict: { title: "Konflikt", description: "Datenkonflikt" },
      network: {
        title: "Netzwerkfehler",
        description: "Verbindung fehlgeschlagen",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Statistiken nicht verfügbar",
      },
      unsavedChanges: {
        title: "Ungespeicherte Änderungen",
        description: "Es gibt ungespeicherte Änderungen",
      },
    },
    success: { title: "Erfolg", description: "Statistiken generiert" },
  },
  widget: {
    loading: "Abo-Zahlen werden geladen",
    paidPacks: "Bezahlte Pakete: Abo + gekauft",
    canceledShare: "Anteil gekündigt, gesamt",
    spentSplit:
      "{{packs}} aus Paketen (wie bei Credit-Paketen) · {{free}} aus Gratiskontingenten",
    creditsSold: "Verkaufte Credits",
    creditsSoldHint:
      "Abo- und gekaufte Pakete. Gutschriften und Empfehlungsprovisionen ausgenommen.",
    pastDueHint: "Zahlung fehlgeschlagen, zählt noch als Abonnent",
    yearlyShare: "Jahrespläne",
    yearlyShareHint:
      "Anteil aktiver, Test- und überfälliger Abos mit jährlicher Abrechnung",
    showLegacy: "Alten Umsatz-Überblick zeigen",
    hideLegacy: "Alten Umsatz-Überblick ausblenden",
    approxUsd: "ca. USD",
    openLabel: "Öffnen:",
    linkSubscriptions: "Abo-Liste",
    linkPurchases: "Credit-Pakete",
    linkReferrals: "Empfehlungen",
    apply: "Anwenden",
    sectionSubscriptions: "Abos",
    sectionSubscriptionsHint: "Aktueller Stand aller Abos",
    activePaid: "Aktive Abos",
    activePaidHint: "Testabos und überfällige Abos sind hier ausgenommen.",
    churnHint:
      "Gekündigte von aktiven, Test-, überfälligen und gekündigten Abos. Keine monatliche Churn-Rate.",
    sectionCredits: "Credits",
    purchasedHint: "Credits in Paketen von Konten",
    spentHint: "Durch Nutzung verbrauchte Credits",
    sectionReferrals: "Empfehlungen",
    sectionLegacy: "Alter Umsatz-Überblick",
    sectionLegacyHint:
      "Ersetzt durch den Umsatzbericht. Umgerechnet in ca. USD.",
    revenueReportTitle: "Zahlungseingänge",
    revenueReportHint:
      "Hier sehen Sie Zahlungseingänge nach Währung, Datum und Art. Öffnen Sie eine Summe, um die einzelnen Zahlungen zu prüfen.",
    openRevenueReport: "Umsatzbericht öffnen",
    refresh: "Aktualisieren",
    filters: "Filter",
  },
  stats: {
    timePeriod: {
      day: "Tag",
      week: "Woche",
      month: "Monat",
      quarter: "Quartal",
      year: "Jahr",
    },
    dateRange: {
      today: "Heute",
      yesterday: "Gestern",
      last7Days: "Letzte 7 Tage",
      last30Days: "Letzte 30 Tage",
      last90Days: "Letzte 90 Tage",
      thisWeek: "Diese Woche",
      lastWeek: "Letzte Woche",
      thisMonth: "Dieser Monat",
      lastMonth: "Letzter Monat",
      thisQuarter: "Dieses Quartal",
      lastQuarter: "Letztes Quartal",
      thisYear: "Dieses Jahr",
      lastYear: "Letztes Jahr",
      custom: "Benutzerdefiniert",
    },
  },
};
