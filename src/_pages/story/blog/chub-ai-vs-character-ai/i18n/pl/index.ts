import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI czy Character.AI: kto wypuści twoje postacie?",
    description:
      "Chub używa otwartych pól kart Tavern i pozwala na NSFW. Character.AI zakazuje pornografii i nie eksportuje kart. Formaty, publikacja, prywatność, przenosiny.",
    category: "Porównanie",
    imageAlt:
      "Chub AI czy Character.AI: przenoszenie postaci, publikacja i prywatność",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI czy Character.AI, eksport postaci Character.AI, pobieranie danych Character.AI, karta postaci Chub, Tavern Card V2, przeniesienie postaci z Character.AI, czat z postaciami bez cenzury, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Porównanie",
    readTime: "8 min czytania",
    title: "Chub AI czy Character.AI: skąd twoje postacie mogą odejść",
    subtitle:
      "Formaty kart, publikacja, zasady dla treści dla dorosłych i prywatność, z dokumentacji i centrum pomocy obu platform, {{date}}.",
  },
  intro: {
    lead: "W jedną postać można włożyć miesiące pracy. Prawdziwe pytanie nie brzmi, która strona lepiej dziś czatuje. Brzmi: czy postać pójdzie z tobą, gdy zmienią się zasady albo ceny.",
    p2: "Chub AI buduje postacie z tych samych pól co otwarty format kart Tavern, który czytają SillyTavern i RisuAI. Character.AI ma własny format i trzyma go u siebie. Ten poradnik porównuje obie platformy pod kątem przenośności, publikacji, treści dla dorosłych i prywatności, z jednym rozpisanym przykładem przeprowadzki postaci.",
  },
  answer: {
    title: "Krótko",
    a: "Chub AI, jeśli chcesz roleplayu dla dorosłych i postaci na otwartych polach kart. Własne modele Mars kosztują {{mars}} miesięcznie, możesz też podpiąć swój klucz API.",
    b: "Character.AI, jeśli chcesz dużej, popularnej aplikacji z głosami i bez konfiguracji, i akceptujesz jej zasady: zero treści pornograficznych i weryfikacja wieku dla każdego.",
    c: "Jeśli liczy się przenośność, trzymaj własną kopię każdej postaci w pliku, niezależnie od platformy.",
  },
  table: {
    title: "Obok siebie",
    intro:
      "Stan na {{date}}, z dokumentacji Chub i centrum pomocy Character.AI.",
    colTopic: "Temat",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Co to jest",
        a: "Platforma postaci i frontend czatu. Nazywa siebie platformą bez cenzury.",
        b: "Popularna aplikacja do czatu z postaciami w przeglądarce, na iOS i Androidzie.",
      },
      adult: {
        label: "Treści dla dorosłych",
        a: "Dozwolone. Każda postać ma ocenę SFW lub NSFW.",
        b: "Treści pornograficzne łamią regulamin i, jak pisze Character.AI, nigdy nie będą wspierane.",
      },
      age: {
        label: "Weryfikacja wieku",
        a: "Dokumentacja nie podaje minimalnego wieku.",
        b: "Każdy użytkownik przechodzi weryfikację wieku przez Persona. Osoby poniżej 18 lat dostają tryb czytania bez czatu z postaciami.",
      },
      models: {
        label: "Modele",
        a: "Modele Mars od Chub albo twój klucz do OpenAI, Anthropic, OpenRouter, Google lub NovelAI, albo lokalny backend Kobold lub Ooba.",
        b: "Własne style czatu Character.AI, np. PipSqueak 2 w każdym planie oraz DeepSqueak i LongSqueak w planach płatnych.",
      },
      price: {
        label: "Cena",
        a: "Za darmo z własnym backendem. Mars: {{mars}} miesięcznie, bez limitu wiadomości.",
        b: "Za darmo, bez limitu wiadomości, z reklamami. lite i c.ai+ dodają stylów premium, pamięci i mniej lub zero reklam. c.ai+ kosztuje {{caiPlus}} rocznie.",
      },
      format: {
        label: "Format postaci",
        a: "Pola kart Tavern: opis, scenariusz, przykładowe dialogi, prompt systemowy, character book. Pola V2 wymagają przełącznika Use V2 Spec.",
        b: "Własny format. Pole Definition mieści do {{definitionChars}} znaków, a ty decydujesz, czy inni je widzą.",
      },
      publish: {
        label: "Publikacja",
        a: "Publiczna, Niepubliczna (tylko z linkiem) lub Prywatna.",
        b: "Publiczna, Niepubliczna (tylko z linkiem) lub Prywatna. Do zmiany w każdej chwili.",
      },
      export: {
        label: "Wyciąganie danych",
        a: "Czaty eksportujesz jako JSONL dla SillyTavern, PNG lub tekst.",
        b: "Wniosek o eksport danych konta. Trwa {{exportWeeks}} tygodnie, a link do pobrania działa {{linkDays}} dni.",
      },
      training: {
        label: "Trening na czatach",
        a: "Polityka prywatności Chub nie wyświetliła się nam, więc nic nie twierdzimy.",
        b: "Treść czatów służy do trenowania modeli. Użytkownicy z EOG i Wielkiej Brytanii mogą to wyłączyć w ustawieniach.",
      },
    },
  },
  cost: {
    title: "Jak wyprowadzić postać",
    intro:
      "Te same trzy kroki działają na obu platformach. Różni się tylko pierwszy.",
    a: "Weź surowy tekst. W Chub otwórz edytor postaci i skopiuj pola definicji albo wyeksportuj czat jako JSONL dla SillyTavern. W Character.AI skopiuj własną Definition albo złóż wniosek o eksport danych i poczekaj {{exportWeeks}} tygodnie.",
    b: "Włóż go do karty. Plik Character Card V2 lub V3 (JSON albo PNG z danymi w środku) czytają SillyTavern, RisuAI i Chub. Imię, opis, osobowość, scenariusz, pierwsza wiadomość i przykładowy dialog przechodzą jeden do jednego.",
    c: "Zachowaj plik. Karta na twoim dysku przetrwa podwyżki, nowe zasady i usunięte konta.",
    math: "Character.AI importuje lorebooki jako JSON lub zwykły tekst do {{lorebookMb}} MB, ale nie opisuje eksportu postaci. Chub opisuje eksport czatu, ale nie pobieranie pliku karty, więc sprawdź stronę postaci, zanim na tym oprzesz plan.",
  },
  example: {
    title: "Przykład: jedna postać, dwie platformy",
    intro:
      "Powiedzmy, że napisałeś taką postać i chcesz ją na obu stronach, plus kopię zapasową:",
    inputLabel: "Przykładowe polecenie użytkownika, nie odpowiedź modelu",
    input:
      "Siostra Ilse, zakonnica archiwistka w zalanym opactwie, wymienia zakazane książki na plotki. Mówi krótko i sucho. Powitanie: Kapiesz mi na rękopisy.",
    aTitle: "W Chub AI",
    aOne: "Create Character, wypełniasz opis, scenariusz, pierwszą wiadomość i przykładowe dialogi, oceniasz SFW lub NSFW.",
    aTwo: "Wybierasz Publiczna, Niepubliczna lub Prywatna, potem Mars albo własny klucz API.",
    aThree:
      "Twoje pola już odpowiadają układowi karty Tavern, więc ten sam tekst trafi prosto do SillyTavern lub RisuAI.",
    bTitle: "W Character.AI",
    bOne: "Tworzysz postać, piszesz powitanie i Definition, wybierasz głos.",
    bTwo: "Definition nie może mieć treści seksualnych: platforma ich nie dopuszcza.",
    bThree:
      "Decydujesz, czy Definition jest widoczna dla innych. Jeśli ją ukryjesz, tylko ty skopiujesz ją później.",
    bFour:
      "Ten sam tekst wklejasz do własnego pliku karty jako kopię zapasową.",
  },
  criteria: {
    title: "Jak wybrać",
    aTitle: "Chub AI pasuje, jeśli",
    aOne: "piszesz fikcję dla dorosłych albo mroczne historie i nie chcesz filtra treści na postaciach.",
    aTwo: "już używasz SillyTavern lub RisuAI i chcesz wszędzie tych samych pól kart.",
    aThree:
      "chcesz sam wybrać model, także przez własny klucz API albo lokalnie.",
    bTitle: "Character.AI pasuje, jeśli",
    bOne: "chcesz dopracowanej aplikacji mobilnej, głosów i ogromnej publiczności dla publicznych postaci.",
    bTwo: "twoje historie mieszczą się w zasadach treści.",
    bThree: "możesz się pogodzić z tym, że postacie zostaną w Character.AI.",
  },
  limits: {
    title: "Czego to porównanie nie powie",
    intro: "Piszemy tylko to, co platformy publikują. Części brakuje.",
    one: "Polityka prywatności i regulamin Chub wyświetlają się tylko przez skrypt w przeglądarce i nie zwróciły nam tekstu, więc czas przechowywania czatów w Chub nie jest tu potwierdzony.",
    two: "Dokumentacja Chub nie opisuje pobierania pliku karty. Wielu użytkowników zgłasza taką opcję na stronach postaci, tego nie sprawdziliśmy.",
    three:
      "Ceny miesięczne i cena lite w Character.AI nie pojawiły się na publicznej stronie planów w czytelnej formie. Podajemy tylko roczną cenę c.ai+.",
    four: "Kopiowanie cudzej publicznej postaci na inną stronę zależy od zgody autora i regulaminów. Swoje postacie przenosisz bez ograniczeń.",
  },
  us: {
    title: "Gdzie pasuje {{appName}}",
    intro:
      "Przenośność z założenia. {{modelCount}} modeli w jednym czacie, {{uncensored}} bez cenzury.",
    cards:
      "Karty do środka: importujesz Character Card V1, V2 lub V3 jako .json albo .png. Lorebooki i skrypty z karty nie są przenoszone, nic z niej się nie uruchamia.",
    models:
      "Character.AI do środka: wklejasz publiczny link do Character.AI lub Talkie. Kopiujemy to, co strona pokazuje publicznie (imię, avatar, powitanie, opis, definicję, tagi), i podpisujemy autora oryginału. Wymaga logowania.",
    privacy:
      "Karty na zewnątrz: każdą swoją postać eksportujesz jako Character Card V2 w PNG i JSON, dla SillyTavern, RisuAI lub Chub.",
    api: "Publikacja: Prywatna, Niepubliczna lub Publiczna, jak na obu platformach. Modele bez cenzury wymagają jednorazowego potwierdzenia 18+, a czaty incognito zostają w przeglądarce.",
    weak: "Gdzie wygrywają inni: biblioteka kart Chub i publiczny katalog Character.AI są dużo większe od naszego, a Character.AI ma bardziej dopracowaną aplikację mobilną.",
    skillsLink: "Przeglądaj postacie i skille",
    buildLink: "Zbuduj albo zaimportuj postać",
    modelLink: "Poradnik: roleplay z AI bez cenzury",
    versusLink: "{{appName}} vs Character.AI: pełne porównanie",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Co jest lepsze: Chub AI czy Character.AI?",
      a: "Do roleplayu dla dorosłych i otwartych formatów kart Chub AI. Do popularnej aplikacji z głosami w ramach surowych zasad Character.AI. Odpowiadają na różne potrzeby.",
    },
    export: {
      q: "Czy mogę wyeksportować postać z Character.AI?",
      a: "Character.AI nie opisuje eksportu karty postaci. Możesz zamówić dane konta, co trwa {{exportWeeks}} tygodnie, albo ręcznie skopiować Definition swojej postaci.",
    },
    move: {
      q: "Jak przenieść postać z Character.AI do Chub lub SillyTavern?",
      a: "Skopiuj imię, powitanie i Definition do nowej karty postaci. Powitanie staje się pierwszą wiadomością, Definition opisem i przykładowym dialogiem. Potem zaimportuj kartę tam, gdzie chcesz.",
    },
    adult: {
      q: "Czy Character.AI pozwala na NSFW?",
      a: "Nie. Centrum pomocy mówi, że treści pornograficzne łamią regulamin i nie będą wspierane. Chub pozwala na postacie NSFW i ocenia każdą jako SFW lub NSFW.",
    },
    private: {
      q: "Czy Character.AI trenuje na moich czatach?",
      a: "Tak, według centrum pomocy treść czatów służy do trenowania modeli. Użytkownicy z EOG i Wielkiej Brytanii mogą wyłączyć Improve the Model for Everyone w ustawieniach.",
    },
  },
  sources: {
    title: "Źródła",
    intro: "Wyłącznie źródła pierwotne, każde czytane {{date}}.",
    items: {
      chubStart: "Dokumentacja Chub: pierwsze kroki.",
      chubApi: "Dokumentacja Chub: połączenia API i cena Mars.",
      chubCreate: "Dokumentacja Chub: tworzenie postaci, widoczność i pola V2.",
      chubLore: "Dokumentacja Chub: lorebooki.",
      chubChat: "Dokumentacja Chub: strona czatu i eksport.",
      chubThirdParty: "Dokumentacja Chub: modele Chub w innych interfejsach.",
      caiNsfw: "Pomoc Character.AI: What about NSFW?",
      caiAge: "Pomoc Character.AI: weryfikacja wieku.",
      caiPlans: "Character.AI: strona planów.",
      caiLite: "Pomoc Character.AI: About (c.ai) lite.",
      caiDefinition: "Pomoc Character.AI: Character Definition.",
      caiSharing: "Pomoc Character.AI: udostępnianie i widoczność.",
      caiDownload: "Pomoc Character.AI: pobieranie danych.",
      caiLorebook: "Pomoc Character.AI: import lorebooków.",
      caiTraining: "Pomoc Character.AI: ustawienia trenowania modeli.",
      cardV2: "Specyfikacja Character Card V2.",
      cardV3: "Specyfikacja Character Card V3 (szkic).",
    },
  },
  cta: {
    title: "Twoje postacie. Twoje pliki.",
    subtitle:
      "Importuj kartę, wybierz model, pisz. {{guestCredits}} darmowych kredytów miesięcznie, bez konta na start.",
    start: "Zacznij roleplay",
    chat: "Otwórz czat incognito",
  },
};
