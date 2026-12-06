import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Narzędzia AI",
  backToChat: "Powrót do czatu",
  description:
    "Zarządzaj dostępnymi narzędziami AI. Przypnij narzędzia, aby zawsze były w kontekście.",
  openFullPage: "Otwórz pełną stronę",
  modal: {
    title: "Narzędzia AI",
    description:
      "Zarządzaj dostępnymi narzędziami AI. Przypnij narzędzia, aby zawsze były w kontekście.",
  },
  widget: {
    tools: "Narzędzia",
    overrideForSlot: "Nadpisz ustawienia narzędzi dla tego slotu",
    inheritedDefaults:
      "Teraz używane są odziedziczone domyślne ustawienia. Włącz to, aby je dostosować.",
    customToolsConfigured: "Dla tego slotu skonfigurowano własne narzędzia.",
    deselectAll: "Odznacz wszystko",
    selectAll: "Zaznacz wszystko",
    reset: "Resetuj",
    pinnedToContext: "przypięte do kontekstu",
    requiresConfirmation: "wymaga potwierdzenia",
    loadingTools: "Ładowanie narzędzi...",
  },
  guest: {
    description: "Zarządzaj kontem, sprawdzaj saldo kredytów i twórz z AI.",
    signIn: "Zaloguj się, by zobaczyć swoje narzędzia",
    publicTools: "Dostępne bez logowania",
  },
  loadError: {
    title: "Nie udało się wczytać panelu",
    message:
      "Nie udało się sprawdzić sesji. Odśwież stronę, a jeśli problem wróci, zaloguj się ponownie.",
    reload: "Odśwież",
    signIn: "Zaloguj się",
  },
};
