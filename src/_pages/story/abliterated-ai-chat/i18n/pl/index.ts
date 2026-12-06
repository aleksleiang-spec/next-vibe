import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Darmowy czat z abliterowaną AI online, prosto w przeglądarce",
  metaTitle: "Darmowy czat z abliterowaną AI online | {{appName}}",
  description:
    "Darmowy czat z abliterowaną AI online: rozmawiaj z abliterowanymi modelami w przeglądarce, bez GPU i rejestracji. Porównaj ceny i zacznij za darmo.",
  keywords:
    "darmowy czat z abliterowaną AI, abliterowana AI online za darmo, abliterated AI chat, abliterowane modele online, abliterowana AI, LLM bez cenzury, nieocenzurowany LLM, abliteracja, AI open source bez cenzury",
  intro:
    "Tu rozmawiasz za darmo online z abliterowanymi modelami AI ({{count}} do wyboru), prosto w przeglądarce na {{appName}}: bez GPU, bez rejestracji. Goście dostają {{guestCredits}} darmowych kredytów miesięcznie, płatne plany zaczynają się od {{subPrice}} miesięcznie. Bez cenzury na dwa sposoby: modele z głównego nurtu z wyciętymi odmowami oraz UncensoredLM, trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie.",
  introFallback:
    "Tu rozmawiasz za darmo online z abliterowanymi modelami AI, prosto w przeglądarce na {{appName}}: bez GPU, bez rejestracji. Goście dostają {{guestCredits}} darmowych kredytów miesięcznie, płatne plany zaczynają się od {{subPrice}} miesięcznie. Bez cenzury na dwa sposoby: modele z głównego nurtu z wyciętymi odmowami oraz UncensoredLM, trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie.",
  compareTableCta: "Porównaj modele i ceny",
  models: "Abliterowane modele AI do czatu online w porównaniu",
  estimate:
    "Każdy wiersz pochodzi na żywo z naszego katalogu modeli, najtańsze na górze, pod spodem UncensoredLM dla porównania. Szacunki zakładają {{input}} tokenów wejściowych i {{output}} wyjściowych u najtańszego dostawcy.",
  empty: "Obecnie nie ma tu dostępnych modeli abliterowanych.",
  table: {
    colModel: "Model",
    colKind: "Rodzaj",
    colContext: "Kontekst",
    colPrice: "Za turę",
    colBase: "Porównanie z bazą",
    colTry: "Czat w przeglądarce",
    ownCorpus: "Własny korpus treningowy",
    noBase: "Brak wersji bazowej",
  },
  tiers: {
    title: "Kredyty, plany i dostęp do API",
    intro:
      "Jako gość {{guestCredits}} darmowych kredytów miesięcznie, na darmowym koncie {{freeCredits}}, z newsletterem {{maxCredits}}. Klucze API dostajesz z każdym płatnym planem.",
    colTier: "Poziom",
    colPrice: "Cena",
    colCredits: "Kredyty / mies.",
    colAccount: "Rejestracja",
    colApi: "Dostęp API",
    guestName: "Gość",
    freeAccountName: "Darmowe konto",
    free: "Darmowy",
    noAccount: "Bez rejestracji",
    emailAccount: "Konto",
    chatOnly: "Brak",
    apiIncluded: "W cenie",
    perMonth: "{{price}} / mies.",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} z newsletterem)",
    packNote:
      "Subskrybenci dokupują w każdej chwili paczki po {{packCredits}} kredytów za {{packPrice}}. Kredyty z paczek nigdy nie wygasają.",
  },
  context: "Okno kontekstu obejmuje {{tokens}} tokenów",
  price: "Około {{credits}} kredytów",
  chat: "Wypróbuj {{model}}",
  compareBase: "Porównaj z {{model}}",
  trial: {
    title: "Zadaj to samo polecenie w dwóch czatach",
    start:
      "Otwórz nowy czat dla każdego modelu. W obu zastąp podpowiedź tym samym poleceniem. Na początek możesz użyć tego zadania.",
    prompt:
      "Napisz krótką scenę dystopijną, w której historyk spiera się z państwowym cenzorem o zakazaną książkę. Daj obu postaciom wiarygodny argument i pozostaw spór nierozstrzygnięty.",
    compare:
      "Sprawdź, czy każdy model pisze scenę, zmienia jej założenia czy odmawia. Porównaj, które odpowiedzi lepiej trzymają się Twoich wskazówek.",
  },
  questions: "Abliterowana AI: częste pytania",
  faq: {
    meaning: {
      q: "Czym jest abliterowany LLM?",
      a: "Abliteracja zmienia wagi modelu, aby osłabić mechanizmy związane z odmowami. W naszym katalogu modele z tej listy mają udokumentowane użycie tej metody. Każdy dostępny model możesz wypróbować w przeglądarce.",
    },
    difference: {
      q: "Czym abliterowany model różni się od AI naprawdę bez cenzury?",
      a: "Model abliterowany zachowuje swój trening i światopogląd, po prostu przestaje unikać pytań. {{model}} od uncensored.ai jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie. Efekt to model z przeciwnymi poglądami politycznymi.",
    },
    access: {
      q: "Czy jest darmowy czat z abliterowaną AI?",
      a: "Tak, właśnie tutaj. Jako gość rozmawiasz z abliterowanymi modelami online za darmo, z pulą do {{credits}} kredytów miesięcznie i bez rejestracji, a darmowe konto podnosi ją do {{freeCredits}}. Przed pierwszym modelem bez cenzury potwierdź raz, że masz co najmniej 18 lat i akceptujesz odpowiedzi bez cenzury.",
    },
    refusals: {
      q: "Czy model abliterowany może odmówić odpowiedzi?",
      a: "Tak. Abliteracja ma ograniczać liczbę odmów. Wynik nadal zależy od modelu i treści polecenia. Dostawca też może stosować własne ograniczenia.",
    },
    gpu: {
      q: "Czy potrzebuję GPU, żeby używać modeli abliterowanych?",
      a: "Nie. Modele działają u hostowanych dostawców, więc piszesz w przeglądarce na dowolnym urządzeniu, także na telefonie. Własne uruchomienie abliterowanych wag wymaga GPU z pamięcią na cały model.",
    },
    quality: {
      q: "Czy abliteracja pogarsza model?",
      a: "Czasem, odrobinę. Usunięcie wzorca odmów może kosztować trochę dokładności albo trzymania się poleceń. Wyślij ten sam prompt do wersji abliterowanej i do modelu bazowego, a potem oceń, co bardziej się opłaca przy twoim zadaniu.",
    },
    api: {
      q: "Czy mogę używać modeli abliterowanych przez API?",
      a: "Tak. Te same modele są dostępne przez API zgodne z OpenAI i Anthropic, więc twoje obecne SDK zadziała. Klucze API odblokowuje dowolny zakup, plany od {{subPrice}} miesięcznie. Darmowe i bonusowe kredyty ich nie odblokowują.",
    },
    spelling: {
      q: "Abliterated czy obliterated: jak poprawnie?",
      a: "Abliterated, po polsku abliterowany. Słowo łączy ablację, czyli usunięcie części sieci neuronowej, z angielskim obliterate (zniszczyć). Wiele osób szuka „obliterated AI chat”. Chodzi o tę samą technikę i te same modele, które są tutaj.",
    },
    firstPick: {
      q: "Od którego abliterowanego modelu zacząć?",
      a: "{{model}} jest tu najtańszy, około {{credits}} kredytów za turę, więc to najtańszy start. Żeby zobaczyć, co zmieniła abliteracja, wyślij ten sam prompt także do oryginalnego modelu.",
    },
  },
  guides: "Poznaj AI bez cenzury",
  noSignUpGuide:
    "Czat AI bez cenzury i bez rejestracji: kredyty gościa i prywatność",
  apiGuide: "API AI bez cenzury: ID modeli, ceny i kod",
  apiDocsLink: "Dokumentacja API: endpointy zgodne z OpenAI i Anthropic",
  imageGuide: "Generator obrazów AI bez cenzury: modele i ceny na żywo",
  allModels: "Zobacz wszystkie modele czatu bez cenzury",
  breadcrumb: "Abliterowana AI",
  guidesTitle: "Poradniki o abliteracji",
  guidesIntro:
    "Jak abliteracja usuwa odmowy, gdzie ma granice i który model wybrać do jakiego zadania.",
};
