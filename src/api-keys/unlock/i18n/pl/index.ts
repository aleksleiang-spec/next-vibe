import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Dostęp do API",
  enums: {
    unlockSource: {
      noCardPayment: "Brak płatności kartą",
      waitingPeriod: "Okres oczekiwania minął",
      verified: "Dokument sprawdzony",
      admin: "Konto administratora",
      locked: "Ograniczony",
    },
    verificationStatus: {
      pending: "Czeka na sprawdzenie",
      approved: "Zatwierdzona",
      rejected: "Odrzucona",
    },
    verificationKind: {
      idCheck: "Weryfikacja dokumentu",
      appeal: "Prośba o ponowne sprawdzenie",
    },
    unlockHold: {
      rejectedCheck: "Weryfikacja odrzucona",
      awaitingCardPayment: "Po zwrocie: czeka na nową płatność kartą",
    },
    documentType: {
      passport: "Paszport",
      idCard: "Dowód osobisty",
      drivingLicence: "Prawo jazdy",
    },
    rejectReason: {
      nameMismatch:
        "imię i nazwisko nie zgadzają się z danymi z płatności kartą",
      unreadable: "zdjęcie jest zbyt rozmazane albo ucięte, żeby je odczytać",
      notAnId:
        "plik nie przedstawia paszportu, dowodu osobistego ani prawa jazdy",
      expired: "dokument stracił ważność",
      other: "na tym zdjęciu nie dało się tego potwierdzić",
    },
    decision: {
      approve: "Zatwierdź",
      reject: "Odrzuć",
    },
  },
  errors: {
    validation: {
      title: "Sprawdź dane",
      description: "Brakuje niektórych pól albo są nieprawidłowe.",
    },
    unauthorized: {
      title: "Najpierw się zaloguj",
      description:
        "Zaloguj się, żeby zobaczyć albo odblokować swój dostęp do API.",
    },
    server: {
      title: "Coś nie działa po naszej stronie",
      description: "Nie udało się tego dokończyć. Spróbuj za minutę.",
    },
    unknown: {
      title: "Nieoczekiwany błąd",
      description: "Coś poszło nie tak. Spróbuj ponownie.",
    },
    network: {
      title: "Brak połączenia",
      description: "Sprawdź połączenie i spróbuj ponownie.",
    },
    forbidden: {
      title: "Brak uprawnień",
      description: "Twoje konto nie może tego zrobić.",
    },
    notFound: {
      title: "Nie znaleziono",
      description: "Nie znaleźliśmy tego konta ani tej weryfikacji.",
    },
    conflict: {
      title: "Teraz się nie da",
      description:
        "To koliduje z aktualnym stanem. Odśwież stronę i spróbuj ponownie.",
    },
    unsaved: {
      title: "Niezapisane zmiany",
      description: "Najpierw wyślij albo odrzuć zmiany.",
    },
  },
  status: {
    title: "Odblokowanie API",
    titleShort: "Odblokowanie API",
    description:
      "Dlaczego korzystanie z API jest ograniczone, kiedy się odblokuje i jak odblokować je od razu, weryfikując dokument tożsamości.",
    response: {
      status: "Status odblokowania",
    },
    success: {
      title: "Status wczytany",
      description: "Twój status odblokowania API jest aktualny.",
    },
    widget: {
      lockedTitle: "Na razie z API korzystasz w ograniczonym zakresie",
      why: "Kradzionymi kartami opróżnia się kredyty AI przez API, a każde obciążenie zwrotne kosztuje nas dodatkowo opłatę. Dlatego kredyty opłacone kartą odblokowują pełne API {{days}} dni po twojej pierwszej płatności kartą albo od razu, gdy sprawdzimy twój dokument tożsamości.",
      meanwhile:
        "W czacie twoje kredyty działają jak zwykle. API może pobrać do {{cap}} kredytów dziennie. To wystarczy, żeby przetestować integrację.",
      usedToday: "Kredyty API wykorzystane dziś: {{spent}} z {{cap}}",
      resets: "Dzienny limit odnawia się o północy UTC.",
      trusted:
        "Do tego {{credits}} kredytów z płatności kryptowalutami lub prezentów, które API może wykorzystać w całości.",
      unlocksAt: "Odblokuje się automatycznie {{date}} ({{remaining}}).",
      remainingDays: "pozostało dni: {{count}}",
      remainingHours: "pozostało godzin: {{count}}",
      whyNoId:
        "Kradzionymi kartami opróżnia się kredyty AI przez API, a każde obciążenie zwrotne kosztuje nas dodatkowo opłatę. Dlatego kredyty opłacone kartą odblokowują pełne API {{days}} dni po twojej pierwszej płatności kartą.",
      afterRefund:
        "Płatność na tym koncie została zwrócona albo zakwestionowana. Pełne API odblokuje się {{days}} dni po twojej następnej płatności kartą. Płatności kryptowalutą działają w API od razu.",
      rejectedHold:
        "Twoja weryfikacja została odrzucona, więc to konto nie odblokuje się samo. Możesz poprosić nas o ponowne sprawdzenie tej decyzji.",
      appealPending:
        "Prośba wysłana {{date}}. Przeczyta ją człowiek z naszego zespołu, zwykle w ciągu jednego dnia roboczego. Wynik wyślemy ci mailem.",
      appealRejected: "Sprawdziliśmy twoją prośbę i nie możemy odblokować API.",
      appealRejectedReason:
        "Sprawdziliśmy twoją prośbę i nie możemy odblokować API: {{reason}}.",
      appealHint:
        "Uważasz, że się pomyliliśmy? Napisz w kilku zdaniach dlaczego. Każdą prośbę czyta człowiek z naszego zespołu.",
      appealCta: "Poproś o ponowne sprawdzenie",
      appealLater: "Kolejną prośbę możesz wysłać od {{date}}.",
      idCheckSoon: "Weryfikacja dokumentu już wkrótce.",
      code: "Twój kod do selfie:",
      codeHow:
        "Napisz ten kod ręcznie na kartce. Potem zrób selfie, trzymając dokument i kartkę tak, żeby twarz, dokument i kod były czytelne. Przykład: kartka z napisem {{example}} obok paszportu.",
      codeExpires: "Ważny do {{date}}. Potem dostaniesz nowy kod.",
      pending:
        "Weryfikacja wysłana {{date}}. Sprawdzi ją nasza asystentka AI Thea, zwykle w ciągu jednego dnia roboczego. Wynik wyślemy ci e-mailem.",
      rejected: "Twoja weryfikacja dokumentu została odrzucona: {{reason}}.",
      verifyCta: "Odblokuj teraz weryfikacją dokumentu",
      unlockedTitle: "Pełny dostęp do API",
      source: {
        noCardPayment:
          "Na tym koncie nie ma płatności kartą, więc nie ma czego odblokowywać.",
        waitingPeriod:
          "Odblokowane: od twojej pierwszej płatności kartą minęło ponad {{days}} dni.",
        verified: "Odblokowane dzięki zatwierdzonej weryfikacji dokumentu.",
        appeal: "Odblokowane po sprawdzeniu twojej prośby.",
        admin: "Konto administratora: bez ograniczeń.",
      },
      loading: "Wczytywanie statusu API…",
    },
  },
  submit: {
    title: "Odblokuj API weryfikacją dokumentu",
    titleShort: "Weryfikacja dokumentu",
    description:
      "Wyślij zdjęcie paszportu, dowodu osobistego albo prawa jazdy. Porównamy imię i nazwisko z danymi z płatności kartą i odblokujemy API.",
    intro:
      "Wyślij zdjęcie paszportu, dowodu osobistego albo prawa jazdy. Porównamy imię i nazwisko z danymi z twojej płatności kartą. Jeśli się zgadzają, pełne API odblokuje się od razu.",
    privacy: {
      title: "Co dzieje się z twoim zdjęciem",
      aiReview:
        "Sprawdza je nasza asystentka AI Thea, nie człowiek. Porównuje imię i nazwisko z twoją płatnością kartą, a twarz ze zdjęciem w dokumencie, sprawdza odręczny kod i decyduje automatycznie.",
      provider:
        "W tym celu zdjęcia trafiają do naszego dostawcy AI, firmy Anthropic (USA). Bez zewnętrznych usług weryfikacji.",
      human:
        "Odrzucone? Złóż tutaj wniosek o ponowne rozpatrzenie, a decyzję sprawdzi człowiek.",
      noStorage:
        "Zdjęcie nigdy nie trafia do naszej aplikacji ani bazy danych. Leży tylko w naszej skrzynce do weryfikacji, dopóki nie podejmiemy decyzji.",
      deletion:
        "Usuwamy je w chwili, gdy Thea podejmie decyzję, bez względu na wynik. Zachowujemy decyzję, jej datę, twoją zgodę i odcisk (skrót) pliku.",
      redact:
        "Możesz zakryć numer dokumentu. Czytelne muszą być tylko imię i nazwisko oraz zdjęcie.",
      linkPrefix: "Wszystkie szczegóły:",
      link: "Polityka prywatności, weryfikacja tożsamości dla API",
    },
    fields: {
      documentType: {
        label: "Dokument",
        description: "Jaki dokument jest na zdjęciu.",
      },
      document: {
        label: "Zdjęcie dokumentu",
        description:
          "JPG, PNG, WebP, HEIC lub PDF, do 8 MB. Strona z imieniem, nazwiskiem i zdjęciem.",
        validation: {
          required: "Dodaj zdjęcie dokumentu.",
          tooLarge: "Plik jest większy niż 8 MB.",
        },
      },
      selfie: {
        label: "Selfie z dokumentem i kodem",
        description:
          "Ty z dokumentem obok kartki, na której ręcznie napisano twój jednorazowy kod ze strony z kluczami API. JPG, PNG, WebP albo HEIC, do 8 MB.",
        validation: {
          required: "Dodaj selfie z dokumentem i kodem.",
        },
      },
      consent: {
        label:
          "Zgadzam się, żeby asystentka AI Thea sprawdziła zdjęcie mojego dokumentu i dane moich płatności kartą i automatycznie zdecydowała, czy odblokować mój dostęp do API. W tym celu zdjęcia przetwarza dostawca AI Anthropic (USA). Mogę poprosić o sprawdzenie przez człowieka.",
        description:
          "Wymagane (art. 6 ust. 1 lit. a i art. 22 ust. 2 lit. c RODO). Usuwane zaraz po decyzji. Zgodę możesz w każdej chwili wycofać.",
        validation: {
          required: "Zaznacz pole, żeby Thea mogła sprawdzić twój dokument.",
        },
      },
      biometricConsent: {
        label:
          "Zgadzam się, żeby Thea porównała moją twarz na selfie ze zdjęciem w moim dokumencie. Mogą to być dane biometryczne.",
        description:
          "Wymagane, osobna zgoda (art. 9 ust. 2 lit. a RODO). Selfie usuwamy zaraz po decyzji.",
        validation: {
          required:
            "Zaznacz pole, żeby Thea mogła porównać selfie z dokumentem.",
        },
      },
    },
    response: {
      verificationId: "Weryfikacja",
      status: "Status",
    },
    backButton: "Wstecz",
    submitButton: {
      label: "Wyślij do sprawdzenia",
      loading: "Wysyłanie…",
    },
    success: {
      title: "Weryfikacja wysłana",
      description:
        "Sprawdzi ją nasza asystentka AI, zwykle w ciągu jednego dnia roboczego. Wynik wyślemy ci e-mailem.",
    },
    done: "Gotowe. Nasza asystentka AI sprawdzi dokument, zwykle w ciągu jednego dnia roboczego, a wynik wyślemy ci e-mailem. Zdjęcia usuwamy, gdy tylko podejmie decyzję.",
    errors: {
      alreadyUnlocked:
        "Twój dostęp do API jest już odblokowany. Weryfikacja nie jest potrzebna.",
      alreadyPending:
        "Weryfikacja jest już wysłana. Poczekaj na wynik, zanim wyślesz kolejną.",
      badDocument:
        "Nie możemy odczytać tego pliku. Wyślij JPG, PNG, WebP, HEIC lub PDF do 8 MB.",
      badSelfie:
        "Nie możemy odczytać selfie. Wyślij JPG, PNG, WebP lub HEIC do 8 MB.",
      mailFailed:
        "Nie udało się przekazać twojej weryfikacji do sprawdzenia. Nic nie zostało zapisane. Spróbuj za kilka minut.",
      disabled:
        "Weryfikacja dokumentu będzie dostępna wkrótce. Do tego czasu API odblokuje się po okresie oczekiwania.",
      useAppeal:
        "Twoja weryfikacja została odrzucona. Zamiast wysyłać nową, poproś o ponowne sprawdzenie.",
      selfieRequired:
        "Dodaj selfie z dokumentem i ręcznie napisanym kodem. Potrzebujemy obu zdjęć.",
      codeExpired:
        "Twój kod wygasł. Odśwież stronę, żeby dostać nowy kod, i zrób selfie jeszcze raz.",
    },
  },
  appeal: {
    title: "Poproś o ponowne sprawdzenie weryfikacji",
    titleShort: "Ponowne sprawdzenie",
    description:
      "Weryfikacja odrzucona? Napisz, dlaczego mamy spojrzeć jeszcze raz. Przeczyta to człowiek z naszego zespołu i wyśle ci wynik mailem.",
    intro:
      "Napisz, dlaczego mamy spojrzeć jeszcze raz, na przykład gdy karta należy do kogoś z twojego domu. Przeczyta to człowiek z naszego zespołu, zwykle w ciągu jednego dnia roboczego.",
    privacy: {
      decision:
        "Twój wniosek czyta człowiek, czyli operator serwisu, i to on decyduje. Thea może przygotować porównanie; w tym celu zdjęcia trafiają do naszego dostawcy AI, firmy Anthropic (USA).",
      deletion:
        "Zdjęcia usuwamy w chwili podjęcia decyzji. Zachowujemy decyzję, jej datę, twoją zgodę i odcisk (skrót) pliku.",
    },
    fields: {
      message: {
        label: "Twoja wiadomość",
        description: "Od 10 do 1000 znaków. Co powinniśmy wiedzieć?",
        placeholder: "Karta należy do mojej partnerki, dzielimy to konto.",
        validation: {
          tooShort: "Napisz co najmniej 10 znaków.",
          tooLong: "Zmieść się w 1000 znakach.",
        },
      },
      documentType: {
        label: "Dokument (opcjonalnie)",
        description: "Jaki dokument jest na nowym zdjęciu.",
      },
      document: {
        label: "Nowe zdjęcie dokumentu (opcjonalnie)",
        description:
          "JPG, PNG, WebP, HEIC albo PDF, do 8 MB. Tylko jeśli nowe zdjęcie coś wnosi.",
      },
      consent: {
        label:
          "Zgadzam się, żeby unbottled.ai sprawdziło ten dokument i dane moich płatności kartą na potrzeby mojego wniosku. Decyzję podejmuje człowiek; asystentka AI Thea może przygotować porównanie, więc zdjęcia przetwarza też dostawca AI Anthropic (USA).",
        description: "Wymagane tylko, gdy dodajesz zdjęcie.",
      },
    },
    response: {
      verificationId: "Prośba o sprawdzenie",
      status: "Status",
    },
    backButton: "Wstecz",
    submitButton: {
      label: "Wyślij prośbę",
      loading: "Wysyłanie...",
    },
    success: {
      title: "Prośba wysłana",
      description:
        "Przeczyta ją człowiek z naszego zespołu, zwykle w ciągu jednego dnia roboczego. Wynik wyślemy ci mailem.",
    },
    done: "Mamy to. Człowiek z naszego zespołu przeczyta twoją prośbę, zwykle w ciągu jednego dnia roboczego, i wyśle ci wynik mailem.",
    errors: {
      notRejected:
        "O ponowne sprawdzenie można poprosić tylko po odrzuconej weryfikacji.",
      alreadyPending:
        "Masz już prośbę, która czeka na decyzję. Poczekaj na wynik, zanim wyślesz kolejną.",
      cooldown: "Kolejną prośbę możesz wysłać od {{date}}.",
      documentDisabled:
        "Przesyłanie zdjęć nie jest jeszcze dostępne. Wyślij wiadomość bez zdjęcia.",
      documentTypeRequired: "Wybierz, jaki dokument jest na zdjęciu.",
      mailFailed:
        "Nie udało się przekazać twojej prośby. Nic nie zostało zapisane. Spróbuj ponownie za kilka minut.",
    },
  },
  review: {
    list: {
      title: "Weryfikacje do sprawdzenia",
      titleShort: "Weryfikacje",
      description:
        "Weryfikacje od osób płacących kartą, które chcą pełnego API przed końcem okresu oczekiwania. Zdjęcia są w mailu do weryfikacji.",
      response: {
        pending: "Czeka na decyzję",
      },
      success: {
        title: "Lista wczytana",
        description: "Te weryfikacje czekają na decyzję.",
      },
      widget: {
        empty: "Brak weryfikacji do sprawdzenia.",
        submitted: "Wysłano {{date}}",
        selfie: "dołączone selfie",
        sameDocument: "Identyczny plik z innych kont: {{count}}",
        approve: "Zatwierdź",
        reject: "Odrzuć",
        noDocument: "bez dokumentu",
        message: "Wiadomość: {{message}}",
        code: "kod {{code}}",
      },
    },
    decide: {
      title: "Rozstrzygnij weryfikację",
      titleShort: "Decyzja",
      description:
        "Zatwierdź albo odrzuć weryfikację. Mail ze zdjęciami zostaje usunięty zaraz potem.",
      fields: {
        verificationId: {
          label: "Weryfikacja",
          description: "ID z tematu maila do weryfikacji.",
        },
        decision: {
          label: "Decyzja",
          description: "Zatwierdzenie od razu odblokowuje API.",
        },
        rejectReason: {
          label: "Powód (przy odrzuceniu)",
          description:
            "Wymagany przy weryfikacji dokumentu, opcjonalny przy prośbie o ponowne sprawdzenie. Użytkownik zobaczy go w mailu z wynikiem.",
        },
      },
      response: {
        status: "Status",
        decidedAt: "Data decyzji",
        documentDeleted: "Mail do weryfikacji usunięty",
      },
      backButton: "Wstecz",
      submitButton: {
        label: "Zapisz decyzję",
        loading: "Zapisywanie…",
      },
      success: {
        title: "Decyzja zapisana",
        description: "Użytkownik dostanie maila z wynikiem.",
      },
      widget: {
        deleted: "Mail ze zdjęciami został usunięty.",
        notDeleted:
          "Nie udało się usunąć maila do weryfikacji. Usuń go teraz ręcznie ze skrzynki.",
      },
      errors: {
        reasonRequired: "Wybierz powód odrzucenia.",
        notPending:
          "Ta weryfikacja nie istnieje albo została już rozstrzygnięta.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Twój dostęp do API jest odblokowany",
      greeting: "Cześć {{name}},",
      body: "Sprawdziliśmy twój dokument. Dostęp do API jest odblokowany: bez dziennego limitu, twoje kredyty działają w API w pełni.",
    },
    rejected: {
      subject: "Twoja weryfikacja nie przeszła",
      greeting: "Cześć {{name}},",
      body: "Nie mogliśmy zatwierdzić twojej weryfikacji: {{reason}}.",
      next: "Na stronie z kluczami API możesz poprosić o ponowne sprawdzenie tej decyzji. Twoje kredyty dalej działają w czacie, a API zachowuje dzienny limit.",
    },
    appealApproved: {
      subject: "Twój dostęp do API jest odblokowany",
      greeting: "Cześć {{name}},",
      body: "Sprawdziliśmy twoją prośbę. Dostęp do API jest odblokowany: bez dziennego limitu, twoje kredyty działają w API w pełni.",
    },
    appealRejected: {
      subject: "Twoja prośba o ponowne sprawdzenie nie przeszła",
      greeting: "Cześć {{name}},",
      body: "Sprawdziliśmy twoją prośbę i nie możemy odblokować dostępu do API.",
      reason: "Powód: {{reason}}.",
      next: "Kolejną prośbę możesz wysłać od {{date}} na stronie z kluczami API. Twoje kredyty dalej działają w czacie, a API zachowuje dzienny limit.",
    },
    deleted: "Po tej decyzji usunęliśmy zdjęcie twojego dokumentu.",
    link: "Twoje klucze API: {{url}}",
  },
};
