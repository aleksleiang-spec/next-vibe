import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Koszty dostawców pokryte przez nas",
  titleShort: "Pokryte przez nas",
  description:
    "Ile dostawcy policzyli za próby generowania, za które nie obciążono żadnego użytkownika, w podziale na dobę UTC i dostawcę.",
  tag: "Finanse",
  fields: {
    days: {
      label: "Dni",
      description: "Pokazane doby UTC łącznie z dzisiejszą (od 1 do 90)",
    },
  },
  response: {
    windowFrom: "Od (UTC)",
    windowTo: "Do (UTC)",
    totalAbsorbedUsd: "Pokryte przez nas",
    totalAttempts: "Nieobciążone próby",
    sharePct: "Udział w koszcie prób",
    unsettledAttempts: "Czekają na sprawdzenie w rejestrze",
    days: "Na dobę i dostawcę",
    models: "Modele, których to dotyczy",
  },
  widget: {
    range: "{{days}} dni",
    loading: "Wczytuję koszty pokryte przez nas",
    window: "Od {{from}} do {{to}} (UTC)",
    shareHint:
      "Koszty pokryte przez nas podzielone przez koszt wszystkich sprawdzonych prób",
    unsettledHint: "Zadanie rozliczeń sprawdza je ok. 2 godziny po zakończeniu",
    columns: {
      day: "Doba (UTC)",
      provider: "Dostawca",
      model: "Model",
      absorbed: "Pokryte przez nas",
      attempts: "Próby",
      share: "Udział",
    },
    compactDay: "{{day}} · {{provider}}",
    compactAttempts: "Próby: {{attempts}} · udział: {{share}}",
    empty: {
      title: "Brak kosztów pokrytych przez nas w tym okresie",
      message:
        "Każda sprawdzona próba trafiła do rejestru użytkownika albo żadnej jeszcze nie zapisano.",
    },
    scope:
      "Pokryte przez nas: dostawca policzył próbę, ale żaden wpis w rejestrze nie obciążył nią użytkownika. Dotyczy przerwań przed pierwszym fragmentem, ponownych wysyłek przez guard, nieudanych zadań multimedialnych i niepoliczonych embeddingów. Kwoty w USD dostawcy, przed naszą marżą. Alerty finansowe i strażnik marży liczą je obok rejestru.",
  },
  success: {
    title: "Wczytano koszty pokryte przez nas",
    description: "Nieobciążone próby dostawców na dobę i dostawcę",
  },
  errors: {
    validation: {
      title: "Sprawdź zakres dni",
      description: "Wybierz od 1 do 90 dni.",
    },
    forbidden: {
      title: "Wymagany dostęp administratora",
      description: "Koszty dostawców widzą tylko administratorzy.",
    },
    server: {
      title: "Nie udało się wczytać kosztów dostawców pokrytych przez nas",
      description: "Wczytaj raport ponownie.",
    },
  },
};
