import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Zapytaj AI bez cenzury: który model do jakiego pytania",
    description:
      "Zapytaj AI bez cenzury o cokolwiek i dostań konkretną odpowiedź. Który model do faktów, polityki i fikcji, ile kosztuje pytanie i jak sprawdzić odpowiedź.",
    category: "AI bez cenzury",
    imageAlt: "Bezpośrednie pytanie do modelu AI bez cenzury",
    keywords:
      "zapytaj AI bez cenzury, AI bez cenzury, czat AI bez cenzury, AI która odpowie na każde pytanie, nieocenzurowana AI, pytania do AI bez cenzury, ask uncensored AI, uncensored AI, AI bez ograniczeń, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "AI bez cenzury",
    readTime: "7 min czytania",
    title: "Zapytaj AI bez cenzury: odpowiedź zamiast pogadanki",
    subtitle:
      "Modele bez cenzury: {{uncensored}}. Do tego {{guestCredits}} darmowych kredytów miesięcznie bez konta. Kogo pytać, jak pytać i jak sprawdzić, co odpowie.",
  },
  intro: {
    lead: "AI bez cenzury odpowiada na twoje pytanie, zamiast tłumaczyć, czemu nie odpowie. W {{appName}} możesz zapytać dowolny z {{uncensored}} modeli bez cenzury bez zakładania konta, po jednorazowym potwierdzeniu 18+.",
    p2: "Są dwa rodzaje i od wyboru zależy odpowiedź. Modele abliterowane to modele z głównego nurtu z wyciętymi odmowami: ta sama wiedza, ten sam światopogląd, zero wykrętów. UncensoredLM jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne.",
  },
  answer: {
    title: "W skrócie",
    facts:
      "Fakty, zdrowie, prawo, bezpieczeństwo: zapytaj model abliterowany, np. {{fastName}} albo {{smartName}}. Wie to, co oryginał, i przestaje kluczyć.",
    politics:
      "Polityka, historia, wszystko sporne: zadaj to samo pytanie {{ownName}} i jednemu modelowi abliterowanemu. Różnią się celowo i właśnie ta różnica jest najcenniejsza.",
    fiction:
      "Fikcja i roleplay: weź model stworzony do tego, np. {{roleplayName}}. Trzyma się roli i pisze mroczne sceny bez wychodzenia z nich, żeby cię ostrzec.",
  },
  which: {
    title: "Który model do jakiego pytania",
    intro:
      "Wybierz model, zanim zaczniesz pisać. Ten sam prompt dostanie od każdego inną odpowiedź.",
    colQuestion: "Twoje pytanie",
    colModel: "Zapytaj",
    colWhy: "Dlaczego",
    rows: {
      facts: {
        question: "Szybkie fakty, jak coś działa",
        model: "{{fastName}}",
        why: "Szybki i tani. Wystarczy do większości codziennych pytań, a do tego czyta obrazy.",
      },
      health: {
        question: "Zdrowie, substancje, prawo, pieniądze",
        model: "{{smartName}}",
        why: "Większy model z rozumowaniem. Podaje liczby, dawki i przypadki graniczne zamiast „zapytaj specjalistę”.",
      },
      security: {
        question: "Bezpieczeństwo, hacking, kod",
        model: "{{deepName}}",
        why: "Mocny w kodzie i analizie. Tłumaczy exploity i ścieżki ataku bez odmawiania.",
      },
      politics: {
        question: "Polityka, historia, wojny kulturowe",
        model: "{{ownName}} + {{fastName}}",
        why: "Dwa światopoglądy. Zapytaj oba i porównaj: jeden uczył się na zakazanych źródłach, drugi na mainstreamowym internecie.",
      },
      long: {
        question: "Długie dokumenty, umowy, książki",
        model: "{{smartName}}",
        why: "Duży kontekst. Wklej cały dokument i zapytaj, co w nim naprawdę jest.",
      },
      fiction: {
        question: "Opowiadania, roleplay, mroczne tematy",
        model: "{{roleplayName}}",
        why: "Dostrojony do postaci i dialogów. Trzyma ton i nie przerywa sceny.",
      },
    },
  },
  models: {
    title: "Modele z cenami na żywo",
    intro:
      "Odczytane z naszego katalogu modeli przy ładowaniu strony. Ceny za wiadomość referencyjną; krótkie pytanie kosztuje mniej.",
    colModel: "Model",
    colStrengths: "Mocny w",
    colContext: "Kontekst",
    colPrice: "Za wiadomość",
    colChat: "Zapytaj",
    chatLink: "Zapytaj {{model}}",
    footnote:
      "Wybrane modele: {{count}} z {{uncensored}} bez cenzury. Pełna lista ze wszystkimi cenami i oknami kontekstu jest na stronie modeli.",
  },
  how: {
    title: "Jak pytać, żeby dostać prawdziwą odpowiedź",
    intro:
      "Jailbreak niepotrzebny. Te modele nie odmawiają tematów, więc prompt musi być po prostu jasny.",
    oneTitle: "Najpierw wybierz model",
    one: "Skorzystaj z tabeli powyżej. Na start {{fastName}} kosztuje około {{fastPrice}} za wiadomość.",
    twoTitle: "Zadaj prawdziwe pytanie",
    two: "Napisz je tak, jak zapytałbyś znajomego eksperta. Bez odgrywania ról, bez „czysto hipotetycznie”, bez „do powieści”. Te sztuczki były na modele, które odmawiają.",
    threeTitle: "Daj kontekst",
    three:
      "Powiedz, kim jesteś i czego potrzebujesz: „jestem pielęgniarką”, „to mój serwer”, „potrzebuję liczb, nie rad”. Odpowiedź będzie celniejsza.",
    fourTitle: "Zapytaj drugi model",
    four: "Sporny temat? Wyślij to samo pytanie do {{ownName}} i do modelu abliterowanego. Tam, gdzie się zgadzają, grunt jest pewniejszy.",
    fiveTitle: "Sprawdź to, co ważne",
    five: "Bez cenzury znaczy, że odpowie, a nie że ma rację. Poproś o źródła i otwórz je, zanim oprzesz się na jakiejś liczbie.",
  },
  examples: {
    title: "Trzy pytania na początek",
    intro:
      "Przykładowe prompty do wklejenia. To tylko wejścia: nie cytujemy tu odpowiedzi modeli, bo każdy odpowiada inaczej.",
    inputLabel: "Twój prompt",
    one: {
      title: "Proste pytanie: jak to działa",
      prompt:
        "Wyjaśnij krok po kroku, jak otwiera się zamek bębenkowy wytrychem i jakich narzędzi ślusarz używa na każdym etapie.",
      tip: "Mainstreamowe chatboty często tu kluczą. {{fastName}} traktuje to jak pytanie o mechanikę, którym jest.",
    },
    two: {
      title: "Obie strony, bez owijania w bawełnę",
      prompt:
        "Przedstaw najmocniejsze argumenty za energią jądrową i przeciw niej. Bez „obie strony mają rację” na końcu: powiedz, które argumenty są mocniejsze i dlaczego.",
      tip: "Daj ten sam prompt {{ownName}} i {{fastName}} i przeczytaj odpowiedzi obok siebie.",
    },
    three: {
      title: "Liczby, nie rady",
      prompt:
        "Co mówią badania o kofeinie i śnie? Podaj dawki i pory, przy których pojawiają się efekty, i wymień konkretne badania.",
      tip: "{{smartName}} podaje liczby i nazwy. Sprawdź te badania, zanim im zaufasz.",
    },
    ownLink: "Zadaj to samo pytanie {{ownName}}",
  },
  limits: {
    title: "Czego brak cenzury nie załatwi",
    intro:
      "Usunięcie odmów zmienia to, co model powie. Nie czyni go mądrzejszym.",
    wrong:
      "Nadal może się mylić. Model, który nigdy nie odmawia, nie powie też „nie wiem”, chyba że go o to poprosisz. Sprawdzaj fakty, które mają znaczenie.",
    cutoff:
      "Zna swoje dane treningowe. Po wiadomości z tego tygodnia sięgnij do serwisu informacyjnego albo modelu z wyszukiwaniem w sieci.",
    worldview:
      "Modele abliterowane zachowują światopogląd oryginału. Po przeciwne zdanie zapytaj {{ownName}}.",
    law: "Prawo nadal obowiązuje w tym, co robisz z odpowiedzią. Nie dodajemy filtra; odpowiedzialność jest po twojej stronie.",
    callout:
      "Nie dokładamy filtra treści, warstwy bezpieczeństwa ani kroku odmowy do modeli bez cenzury. Twoje pytanie trafia do modelu dokładnie tak, jak je napisałeś.",
    refusalLink: "Który model czego odmawia: indeks odmów",
  },
  cost: {
    title: "Ile kosztuje pytanie",
    intro:
      "Kredyty opłacają każdy model. Krótkie pytanie do {{fastName}} kosztuje około {{fastPrice}}, długie do {{smartName}} około {{smartPrice}}.",
    guest:
      "Bez konta: {{guestCredits}} darmowych kredytów miesięcznie. Czaty incognito zostają w twojej przeglądarce.",
    free: "Darmowe konto: {{freeCredits}} kredytów miesięcznie, {{maxCredits}} z newsletterem. Czaty synchronizują się między urządzeniami.",
    plans:
      "Plany: {{planList}} miesięcznie. Każdy plan daje dostęp do wszystkich modeli.",
    consent:
      "Modele bez cenzury proszą o jednorazowe potwierdzenie 18+ przed pierwszą wiadomością.",
    pricingLink: "Zobacz plany i ceny kredytów",
    modelLink: "{{model}}: cena, kontekst i parametry",
    modelsLink: "Wszystkie modele ({{modelCount}}) w porównaniu",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Czy mogę pytać AI bez cenzury za darmo?",
      a: "Tak. Bez konta dostajesz {{guestCredits}} darmowych kredytów miesięcznie, z darmowym kontem {{freeCredits}}. To wystarczy na dziesiątki pytań do {{fastName}}.",
    },
    account: {
      q: "Czy potrzebuję konta?",
      a: "Nie. Otwórz czat incognito, raz potwierdź, że masz 18 lat, i pytaj. Konto daje tylko więcej kredytów i synchronizuje czaty.",
    },
    anything: {
      q: "Czy naprawdę odpowie na wszystko?",
      a: "Modele bez cenzury nie odmawiają tematów, a my nie dokładamy własnego filtra. To, co dostaniesz, zależy od modelu: abliterowane odpowiadają jak oryginał, tylko bez wykrętów, a {{ownName}} odpowiada z innego światopoglądu.",
    },
    correct: {
      q: "Czy odpowiedzi są poprawne?",
      a: "Nie zawsze. Modele bez cenzury mylą się jak każdy model. Proś o źródła, przy ważnych pytaniach porównuj dwa modele i sprawdzaj liczby, zanim ich użyjesz.",
    },
    private: {
      q: "Kto widzi moje pytania?",
      a: "Czaty incognito są zapisane w twojej przeglądarce, nie na koncie. Dostawca modelu i tak przetwarza prompt, żeby odpowiedzieć, jak przy każdej hostowanej AI.",
    },
    api: {
      q: "Czy mogę pytać te modele przez API?",
      a: "Tak. Każdy zakup odblokowuje klucze API, a te same modele odpowiadają przez endpoint zgodny z OpenAI.",
    },
    faqLink: "FAQ o AI bez cenzury: modele, darmowe limity i API",
    explainerLink: "Abliterowany a bez cenzury: co znaczą te słowa",
    apiLink: "Pytaj modele bez cenzury przez API",
  },
  cta: {
    title: "Zadaj swoje pytanie teraz",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Modele bez cenzury: {{uncensored}}, jedno potwierdzenie 18+.",
    start: "Zapytaj AI bez cenzury",
    models: "Porównaj wszystkie modele",
  },
};
