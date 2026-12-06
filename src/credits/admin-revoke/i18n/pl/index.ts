import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "kredyty",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Zwrot za oszukańczy zakup",
      chargeback: "Chargeback",
      duplicateGrant: "Podwójne przyznanie",
      correction: "Korekta",
    },
  },
  post: {
    title: "Odbierz kredyty",
    titleShort: "Odbierz kredyty",
    description:
      "Zabierz kredyty z konta: całą resztę jednego pakietu albo konkretną kwotę, pobieraną najpierw z najnowszych pakietów. Saldo nigdy nie spadnie poniżej 0. Każde cofnięcie trafia do księgi i do dziennika audytu.",
    fields: {
      userId: {
        label: "ID konta",
        description: "Konto, z którego odbierasz kredyty",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID pakietu",
        description:
          "Odbiera wszystko, co zostało w tym pakiecie. Zostaw puste, jeśli chcesz odebrać kwotę.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Kwota",
        description:
          "Ile kredytów odebrać, zaczynając od najnowszych pakietów. Zostaw puste, gdy podajesz ID pakietu.",
        placeholder: "500",
      },
      reason: {
        label: "Powód",
        description: "Zapisywany w księdze i w dzienniku audytu",
      },
      note: {
        label: "Notatka",
        description:
          "Opcjonalny kontekst do audytu, np. numer zwrotu lub zgłoszenia",
        placeholder: "Zwrot Whop r_123",
      },
    },
    response: {
      revokedCredits: "Odebrano",
      requestedCredits: "Żądano",
      unrecoveredCredits: "Już wydane",
      balanceAfter: "Saldo po operacji",
      packs: "Opróżnione pakiety",
      packId: "Pakiet",
      revoked: "Odebrano",
      remaining: "Zostało w pakiecie",
      message: "Wynik",
    },
    widget: {
      hint: "Podaj ID pakietu, żeby go opróżnić, albo kwotę, żeby pobrać ją najpierw z najnowszych pakietów. Prowizje z poleceń są ruszane tylko wtedy, gdy wskażesz ich pakiet.",
      submit: "Odbierz kredyty",
      back: "Wstecz",
      done: "Odebrano {{revoked}} z {{requested}} kredytów. Saldo teraz: {{balance}}.",
      partial:
        "{{unrecovered}} kredytów zostało już wydanych i nie da się ich odzyskać.",
      nothing: "Nie ma czego odbierać: pakiety są już puste.",
    },
  },
  errors: {
    validation: {
      title: "Nieprawidłowe dane",
      description: "Sprawdź ID konta, ID pakietu i kwotę",
    },
    unauthorized: {
      title: "Nie zalogowano",
      description: "Zaloguj się jako admin, żeby odbierać kredyty",
    },
    forbidden: {
      title: "Tylko dla adminów",
      description: "Tylko admini mogą odbierać kredyty",
    },
    notFound: {
      title: "Nie znaleziono",
      description: "Konto lub pakiet nie istnieje",
    },
    conflict: {
      title: "Konflikt",
      description: "Saldo właśnie się zmieniło. Spróbuj ponownie.",
    },
    server: {
      title: "Błąd serwera",
      description: "Nie udało się odebrać kredytów",
    },
    network: {
      title: "Błąd sieci",
      description: "Żądanie nie dotarło do serwera",
    },
    unknown: {
      title: "Nieznany błąd",
      description: "Coś poszło nie tak",
    },
    unsavedChanges: {
      title: "Niezapisane zmiany",
      description: "Najpierw zapisz albo odrzuć zmiany",
    },
    chooseOne: "Podaj ID pakietu albo kwotę, nie oba naraz",
    userNotFound: "Konto {{userId}} nie istnieje",
    packNotFound: "Pakiet {{packId}} nie należy do tego konta",
    noActor: "Za tym cofnięciem nie stoi zalogowany admin",
  },
  success: {
    title: "Kredyty odebrane",
    description: "Księga i saldo są zaktualizowane",
  },
};
