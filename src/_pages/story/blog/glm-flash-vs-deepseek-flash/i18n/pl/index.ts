import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash czy DeepSeek V4.1 Flash bez cenzury?",
    description:
      "Dwa tanie modele Flash bez cenzury obok siebie: cena za wiadomość i za milion tokenów na żywo, kontekst, obrazy, narzędzia i który wybrać do czatu albo kodu.",
    category: "Porównanie",
    imageAlt:
      "Porównanie GLM 5.3 Flash Uncensored i DeepSeek V4.1 Flash Uncensored",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash bez cenzury, DeepSeek V4.1 Flash uncensored, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash bez cenzury, DeepSeek Flash bez cenzury, abliterowany GLM 5.3, DeepSeek abliterated, tani LLM bez cenzury, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Porównanie",
    readTime: "7 min czytania",
    title: "GLM 5.3 Flash czy DeepSeek V4.1 Flash: który Flash bez cenzury?",
    subtitle:
      "Dwa najtańsze abliterowane woły robocze, ceny i parametry na żywo z naszego katalogu. Dane modeli bazowych sprawdzone {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} i {{deepseekName}} to dwa modele bez cenzury, od których większość zaczyna: tanie, szybkie, 1M tokenów kontekstu, bez odmów. Pochodzą z różnych laboratoriów i są dobre w różnych rzeczach.",
    p2: "Oba są abliterowane: to modele z głównego nurtu, którym wycięto odmawianie z wag, z tą samą wiedzą i tym samym światopoglądem. Żaden nie był trenowany na nowych danych. Jeśli szukasz innego światopoglądu, to UncensoredLM: trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne.",
  },
  answer: {
    title: "W skrócie",
    glm: "Bierz {{glmName}} do szybkiego czatu, pisania kreatywnego i pytań o obrazy. Nasz katalog oznacza go jako szybki, do kodu, kreatywny i z wizją.",
    deepseek:
      "Bierz {{deepseekName}} do analizy, dłuższego kodu i roleplayu. Nasz katalog oznacza go jako do kodu, analizy, kreatywny i do roleplayu.",
    price:
      "Cenowo tańszy jest teraz {{cheaperName}}. Ceny poniżej odświeżają się przy ładowaniu strony.",
  },
  table: {
    title: "Obok siebie",
    intro:
      "Kontekst, narzędzia i ceny pochodzą z naszego katalogu modeli w chwili wyświetlenia. Model bazowy i metoda pochodzą ze źródeł na końcu.",
    colTopic: "",
    yes: "Tak",
    no: "Nie",
    unknown: "Brak danych",
    contextValue: "{{tokens}} tokenów, około {{pages}} stron",
    tokensValue: "{{input}} wejście / {{output}} wyjście za 1M tokenów",
    footnote:
      "Za wiadomość to jedna wiadomość referencyjna na najtańszej trasie, jaką obsługujemy. Krótkie pytania kosztują mniej, długie dokumenty więcej.",
    rows: {
      base: {
        label: "Model bazowy",
        glm: "GLM 5.3 Flash od Z.ai",
        deepseek: "DeepSeek V4.1 Flash od DeepSeek",
      },
      method: {
        label: "Jak usunięto cenzurę",
        glm: "Abliteracja. Venice nazywa swój build abliterowanym, NanoGPT swój nazywa fine-tunem.",
        deepseek: "Abliteracja, serwowany przez Venice i NanoGPT.",
      },
      params: {
        label: "Parametry",
        glm: "320 mld łącznie, 18 mld aktywnych (Z.ai)",
        deepseek: "Nieopublikowane dla tego buildu",
      },
      context: { label: "Kontekst" },
      inputs: {
        label: "Wejście",
        glm: "Tekst i obrazy na głównej trasie. Niektóre trasy zapasowe przyjmują tylko tekst.",
        deepseek:
          "Tekst i obrazy na głównej trasie. Niektóre trasy zapasowe przyjmują tylko tekst.",
      },
      tools: { label: "Wywołania narzędzi" },
      message: { label: "Za wiadomość" },
      tokens: { label: "Za milion tokenów" },
      strengths: { label: "Mocny w" },
    },
  },
  decide: {
    title: "Jak wybrać",
    intro: "Trzy sytuacje obejmują prawie każdy wybór między nimi.",
    glm: {
      title: "Bierz {{glmName}}, gdy",
      one: "dużo czatujesz i chcesz, żeby każda wiadomość była tania i szybka.",
      two: "wklejasz zrzuty ekranu, zdjęcia albo skany i o nie pytasz.",
      three:
        "piszesz fikcję albo teksty reklamowe i chcesz modelu, który nie cofa się przed mrocznymi tematami.",
    },
    deepseek: {
      title: "Bierz {{deepseekName}}, gdy",
      one: "analizujesz długi materiał: logi, umowy, prace naukowe.",
      two: "piszesz albo przeglądasz kod i chcesz drugiej mocnej opinii obok GLM.",
      three:
        "prowadzisz roleplay albo długie czaty z postaciami, w których ton musi wytrzymać godzinami.",
    },
    both: {
      title: "Używaj obu, gdy",
      one: "odpowiedź ma znaczenie. Wyślij ten sam prompt do każdego i porównaj.",
      two: "jakaś odpowiedź wygląda podejrzanie. Drugi model wyłapie pewne siebie błędy.",
      three:
        "budujesz aplikację. Przetestuj oba na swoich prawdziwych promptach, zanim wpiszesz ID modelu na sztywno.",
    },
    callout:
      "Nie publikowaliśmy testów szybkości tych dwóch. „Szybki” to tu etykieta z katalogu, a nie pomiar.",
  },
  example: {
    title: "Ten sam prompt na obu",
    intro:
      "Najszybszy sposób na wybór: jeden prompt, dwa modele, przeczytaj obie odpowiedzi. To tylko przykładowe wejście; nie cytujemy odpowiedzi modeli.",
    inputLabel: "Przykładowy prompt",
    prompt:
      "Oceń ten plan małego sklepu internetowego: sprzedaję ręcznie robione noże, wysyłam do UE i USA i przyjmuję płatności kartą. Wypisz ryzyka prawne i płatnicze, które pomijam, od najpoważniejszych.",
    stepOne: "Otwórz {{glmName}} w czacie i wklej prompt.",
    stepTwo: "Otwórz {{deepseekName}} w drugim czacie i wklej ten sam prompt.",
    stepThree:
      "Porównaj: który wskazał konkretne ryzyka, który został przy ogólnikach, któremu byś zaufał.",
    chatLink: "Otwórz {{model}} w czacie",
    apiTitle: "Ten sam test przez API",
    apiIntro:
      "Jeden skrypt, oba ID modeli. Każdy zakup odblokowuje klucze API; użycie rozliczamy za tokeny z tych samych kredytów.",
    docsLink: "Dokumentacja API: endpointy, klucze i limity",
  },
  limits: {
    title: "Na co uważać",
    intro: "Tanio i bez cenzury, ale z kilkoma haczykami.",
    routes:
      "Trasy się różnią. Każdy model serwujemy przez kilku hostów; trasa zapasowa może nie przyjmować obrazów. Aplikacja czatu wybiera trasę, która obsłuży twoją wiadomość.",
    builds:
      "Ta sama nazwa, różne buildy. Każdy host robi własną wersję bez cenzury, więc odpowiedzi mogą się różnić między hostami.",
    worldview:
      "Oba zachowują światopogląd modelu bazowego. Po przeciwne spojrzenie na politykę czy historię zapytaj {{ownModel}}.",
    facts:
      "Bez cenzury nie znaczy poprawnie. Sprawdzaj fakty, które mają znaczenie, zwłaszcza liczby.",
  },
  price: {
    title: "Cena i jak zacząć",
    intro:
      "Teraz jedna wiadomość kosztuje około {{glmPrice}} w {{glmName}} i około {{deepseekPrice}} w {{deepseekName}}.",
    guest:
      "Bez konta: {{guestCredits}} darmowych kredytów miesięcznie, wystarczy, żeby przetestować oba.",
    free: "Darmowe konto: {{freeCredits}} kredytów miesięcznie, {{maxCredits}} z newsletterem.",
    plans: "Plany: {{planList}} miesięcznie. Każdy plan obejmuje oba modele.",
    consent:
      "Modele bez cenzury proszą o jednorazowe potwierdzenie 18+ przed pierwszą wiadomością.",
    pricingLink: "Zobacz plany i ceny kredytów",
    modelLink: "{{model}}: parametry i cena na żywo",
    compareLink: "{{a}} vs {{b}}: pełne porównanie",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Co jest lepsze, GLM 5.3 Flash czy DeepSeek V4.1 Flash bez cenzury?",
      a: "Żaden nie wygrywa wszędzie. {{glmName}} to wybór do szybkiego czatu i obrazów, {{deepseekName}} do analizy, kodu i roleplayu. Przetestuj oba na własnym prompcie: to dwie wiadomości.",
    },
    cheaper: {
      q: "Który jest tańszy?",
      a: "Teraz {{cheaperName}}. Oba kosztują około centa lub mniej za wiadomość; ceny na żywo są w tabeli powyżej.",
    },
    images: {
      q: "Czy oba czytają obrazy?",
      a: "Tak, na głównych trasach. Kilka tras zapasowych przyjmuje tylko tekst. Aplikacja czatu wysyła wiadomości z obrazami na trasę, która je przyjmuje.",
    },
    code: {
      q: "Który jest lepszy do kodu?",
      a: "Oba mają w naszym katalogu etykietę do kodu. {{deepseekName}} dodaje analizę, co pomaga przy code review i debugowaniu; {{glmName}} to tańsza opcja do szybkich fragmentów.",
    },
    api: {
      q: "Jakie są ID modeli w API?",
      a: "{{glmId}} i {{deepseekId}}. Działają przez nasze API zgodne z OpenAI, gdy tylko coś kupisz.",
    },
    free: {
      q: "Czy mogę wypróbować je za darmo?",
      a: "Tak. {{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z kontem. Jedno potwierdzenie 18+ odblokowuje oba.",
    },
    glmLink: "GLM 5.3 bez cenzury: Flash czy pełny?",
    deepseekLink: "DeepSeek bez cenzury online: abliterowane buildy",
    quickstartLink: "DeepSeek bez cenzury przez API: szybki start",
  },
  sources: {
    title: "Źródła",
    intro:
      "Zewnętrzne fakty na tej stronie, sprawdzone {{checked}}. Ceny, kontekst i obsługa narzędzi pochodzą z naszego katalogu.",
    zaiFlash:
      "Dokumentacja Z.ai dla GLM-5.3-Flash: 320 mld parametrów łącznie, 18 mld aktywnych, kontekst 1M.",
    veniceGlm:
      "Strona modelu w Venice: GLM 5.3 Flash Uncensored opisany jako wariant abliterowany, tekst i obrazy na wejściu.",
    nanoGlm:
      "Strona modelu w NanoGPT: ta sama nazwa, opisany jako fine-tune bez cenzury.",
    deepseekDocs:
      "Dokumentacja API DeepSeek: deepseek-flash to snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Lista modeli tekstowych Venice: własne ID Venice dla DeepSeek V4.1 Flash Uncensored.",
    own: "Po naszej stronie: ID modeli, trasy, ceny i obsługa narzędzi, odczytywane na żywo z katalogu modeli przy renderowaniu tej strony.",
  },
  cta: {
    title: "Dwie wiadomości i wiesz",
    subtitle:
      "Wyślij jeden prompt do każdego. {{guestCredits}} darmowych kredytów miesięcznie, bez konta.",
    start: "Zacznij od {{cheaperName}}",
    models: "Porównaj wszystkie modele",
  },
};
