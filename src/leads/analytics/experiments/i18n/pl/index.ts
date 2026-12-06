import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "Wszystkie eksperymenty",
      modelStarterV1: "Startowe prompty modeli (v1)",
      pricingGuestSignupV1: "Karta gościa na cenniku (v1)",
      lowCreditPackNudgeV1: "Podpowiedź pakietu przy niskim saldzie (v1)",
      guestCreditWallV1: "Pomoc przy limicie kredytów gościa (v1)",
    },
    gateStatus: {
      underpowered: "Za mała próba",
      instrumentationAlert: "Alert pomiaru",
      winner: "Zwycięzca",
      retire: "Zakończ",
      keepRunning: "Kontynuuj",
    },
  },
  get: {
    title: "Eksperymenty wzrostu",
    titleShort: "Eksperymenty",
    description:
      "Dzienne i łączne wyniki aktywnych eksperymentów: ekspozycje ludzi, kliknięcia CTA, dojrzałe konwersje, test SRM i 95% przedziały ufności.",
    fields: {
      experiment: {
        label: "Eksperyment",
        description: "Filtruj jeden eksperyment lub sprawdź oba razem.",
      },
      startedAt: {
        label: "Czas startu (UTC)",
        description:
          "Znacznik czasu ISO-8601 UTC. Domyślnie wdrożenie z 2026-11-28 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Czas startu (UTC)",
      queriedAt: "Czas zapytania (UTC)",
      experiments: "Podsumowanie eksperymentów",
      daily: "Zestawienie dzienne (UTC)",
    },
    errors: {
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Zaloguj się jako administrator, aby zobaczyć wyniki.",
      },
      validation: {
        title: "Nieprawidłowe parametry",
        description:
          "Podaj poprawny filtr eksperymentu i czas startu ISO-8601.",
      },
      server: {
        title: "Błąd raportu",
        description: "Nie udało się obliczyć raportu eksperymentów.",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Nieoczekiwany błąd podczas wczytywania wyników.",
      },
      network: {
        title: "Błąd sieci",
        description: "Nie można połączyć się z serwerem.",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Wymagane uprawnienia administratora.",
      },
      notFound: {
        title: "Brak danych",
        description: "Brak danych eksperymentów dla tego zapytania.",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Zastosuj lub odrzuć zmiany filtrów.",
      },
      conflict: {
        title: "Konflikt",
        description: "Dane uległy zmianie. Odśwież raport.",
      },
    },
    success: {
      title: "Załadowano eksperymenty",
      description: "Obliczono metryki eksperymentów wzrostu.",
    },
  },
  widget: {
    loading: "Wczytywanie metryk eksperymentów...",
    empty: "Brak ekspozycji od {{startedAt}}.",
    summaryTitle: "Porównanie wariantów",
    dailyTitle: "Rozbicie dzienne (UTC)",
    colExperiment: "Eksperyment",
    colArm: "Wariant",
    colDay: "Dzień UTC",
    colRaw: "Surowe",
    colHuman: "Ludzie",
    colCrossovers: "Przejścia",
    colClicks: "Kliknięcia CTA",
    colMature24h: "Dojrzałe 24h",
    colModelUse24h: "Użycie modelu 24h",
    colChat24h: "Pierwszy czat 24h",
    colMature7d: "Dojrzałe 7d",
    colSignups7d: "Rejestracje (7d / obs.)",
    colPaidObs: "Płatności (obs.)",
    colPackBuyers: "Kupujący pakiety (7d / obs.)",
    colPackNetUsd: "Pakiety netto USD",
    colPackRefunds: "Zwroty pakietów",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Zmiana {{lift}} (95% PU {{low}} do {{high}})",
    noLiftYet: "Brak dojrzałej próby",
  },
};
