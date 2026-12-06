import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfik z AI: od biblii opowieści do poprawek | {{appName}}",
    description:
      "Fanfik z AI, który trzyma się kanonu: biblia opowieści czytana przy każdej odpowiedzi, kontrola ciągłości po rozdziale i runda poprawek. Gotowe prompty.",
    category: "Przewodnik pisarski",
    imageAlt:
      "Biblia opowieści, kontrola ciągłości i poprawki w fanfiku pisanym z AI",
    keywords:
      "fanfik AI, pisanie fanfików z AI, AI do fanfików bez filtra, niecenzurowane AI do pisania, AI pisarz bez cenzury, biblia opowieści AI, ciągłość fabuły AI, fanfiction AI, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik pisarski",
    readTime: "9 min czytania",
    title: "Fanfik z AI, który trzyma się kanonu: biblia, kontrola, poprawki",
    subtitle:
      "Cztery kroki do długiego fanfika z niecenzurowanym AI, pokazane na świecie wymyślonym od zera. Każdy prompt gotowy do skopiowania.",
  },
  intro: {
    lead: "Fanfiki pisane z AI rozjeżdżają się zawsze z tych samych powodów. Model pamięta kanon do połowy, postacie tracą głos, a dzień szósty wypada przed trzecim. Lepszy jednolinijkowy prompt tego nie naprawi. Naprawi to biblia opowieści, kontrola ciągłości po każdym rozdziale i runda poprawek, nad którą masz kontrolę.",
    p2: "Poniżej: cztery kroki na przykładzie świata wymyślonego na potrzeby tego tekstu, z dokładnymi promptami. Potem: który z {{fictionCount}} modeli do fikcji na {{appName}} wybrać do którego kroku, co archiwa i prawo autorskie mówią o fanfikach pisanych z pomocą AI i gdzie ta metoda wciąż zawodzi.",
  },
  problems: {
    title: "Dlaczego długie fanfiki z AI się sypią",
    intro: "Cztery błędy. Każdy da się opanować strukturą.",
    canon:
      "Dryf kanonu. Model zna fandom wybiórczo i łata dziury pewnymi siebie zmyśleniami. Zły kolor oczu w drugim rozdziale do dziesiątego staje się wątkiem.",
    voice:
      "Postać nie w swoim stylu. Bez spisanych zasad mówienia każda postać z czasem brzmi jak ten sam uprzejmy narrator.",
    timeline:
      "Rozsypana oś czasu. Długie czaty wypychają wczesne rozdziały z pamięci modelu. Wydarzenia się powtarzają albo dzieją w złej kolejności.",
    soften:
      "Złagodzony kanon. Jeśli w oryginale jest wojna, żałoba albo brutalny czarny charakter, popularni asystenci to przycinają. Niecenzurowany model pisze kanon tak mrocznym, jaki jest.",
  },
  example: {
    title: "Przykład: własny świat",
    intro: "Używamy wymyślonego serialu, żeby nie pożyczać niczyich postaci.",
    premise:
      "Tidewater Lanterns to zmyślony serial o latarni na wyspie Gullrock. W kanonie praktykantka Wren opuszcza wyspę po tym, jak latarniczka Maren Hale ginie w sztormie. Nasz fanfik to uniwersum alternatywne: Wren zostaje i sama pilnuje światła. Kategoria dla nastolatków. Żałoba, sztormy, jedna śmierć poza kadrem.",
    note: "Wstaw własny fandom. Struktura zostaje ta sama: fakty z kanonu, których nie złamiesz, moment, w którym twoja historia się rozchodzi, i zasady dla każdej postaci.",
  },
  workflow: {
    title: "Cztery kroki",
    intro: "Jeden czat na jedną historię. Najpierw biblia, potem rozdziały.",
    branch:
      "Przed ryzykowną sceną otwórz menu przy wiadomości i rozgałęź od niej rozmowę. Pierwotny wątek zostaje bez zmian, a gałąź sprawdza drugą wersję. Żeby porównać modele, w tym samym menu ponów jedną odpowiedź na innym modelu.",
    illustrative:
      "Wszystkie prompty na tej stronie to przykładowe wejścia napisane przez nas. Nie pokazujemy odpowiedzi modeli: zależą od modelu i od uruchomienia.",
  },
  bible: {
    title: "Napisz biblię opowieści",
    body: "Biblia to jedyne źródło prawdy, które model czyta przy każdej odpowiedzi. Niech będzie na tyle krótka, żeby wysyłać ją za każdym razem, mniej więcej strona. Fakty zapisuj jako zasady, nie jako prozę.",
    filename: "biblia-opowiesci.txt",
    template:
      'BIBLIA OPOWIEŚCI: Tidewater Lanterns, "Pilnuj światła" (AU)\nŹródło: wymyślony serial (przykład do tego przewodnika)\n\nROZWIDLENIE\nKanon, sezon 2, odcinek 9: Wren opuszcza Gullrock po pogrzebie Maren.\nTa historia: Wren zostaje i sama pilnuje światła.\n\nKATEGORIA: dla nastolatków. Żałoba, sztormy, jedna śmierć poza kadrem. Nic dosłownego.\n\nFAKTY Z KANONU (nigdy nie zmieniać)\n- Maren Hale pilnowała światła na Gullrock przez 22 lata. Zginęła w październikowym sztormie.\n- Lampa działa na olej. Radio na wyspie milczy od odcinka 4.\n- Wren ma 17 lat, jest leworęczna, boi się piwnicy.\n\nPOSTACIE\n- Wren: krótkie zdania, suchy humor, nigdy nie mówi "nic mi nie jest".\n  Chce: udowodnić, że da radę pilnować światła. Sekret: przegapiła ostrzeżenie przed sztormem.\n- Tobias Reed: przemytnik. Uprzejmy. Kłamie tylko w drobiazgach.\n\nOŚ CZASU\nDzień 1 pogrzeb. Dzień 3 łódź z zaopatrzeniem nie przypływa. Dzień 6 przybija Tobias.\n\nSTYL\nCzas przeszły, narracja trzecioosobowa blisko Wren, maks. 2500 słów na rozdział.\n\nOTWARTE WĄTKI (jeszcze nie rozwiązywać)\n- Kto przeciął kabel radia.\n- Brakująca ostatnia strona dziennika Maren.',
    where:
      "Dwa miejsca na biblię. Wklej ją jako pierwszą wiadomość w czacie z historią. Albo zbuduj skill z biblią jako promptem systemowym i przypiętym modelem do pisania, wtedy każdy nowy czat z rozdziałem startuje z nią na pokładzie.",
    skillLink: "Jak zbudować skill",
  },
  scene: {
    title: "Jedna scena na prośbę",
    body: "Podaj perspektywę, zwrot akcji, długość i to, co ma zostać otwarte. Małe prośby trzymają głos w ryzach, a kontrola w kroku 3 kosztuje grosze.",
    filename: "prompt-sceny.txt",
    prompt:
      "Na podstawie biblii opowieści napisz rozdział 3, scenę 2.\nPerspektywa: Wren.\nAkcja: Tobias prosi o nocleg. Wren go wpuszcza, ale chowa dziennik.\nDługość: około 900 słów.\nZakończ kwestią dialogową.\nNie rozwiązuj wątku kabla radia.",
  },
  check: {
    title: "Uruchom kontrolę ciągłości",
    body: "Po każdym rozdziale proś o listę problemów, nie o nową wersję. Lista pokazuje, co jest nie tak. Nowa wersja to ukrywa.",
    filename: "kontrola-ciaglosci.txt",
    prompt:
      "Sprawdź poniższy rozdział względem biblii opowieści. Niczego nie przepisuj.\nWypisz każdy problem w formacie:\ncytat | złamana linia biblii | dlaczego\nSprawdź: fakty z kanonu, dni na osi czasu, głos każdej postaci, otwarte wątki rozwiązane za wcześnie.\nJeśli nic nie znajdziesz, napisz to.\n\n[wklej rozdział]",
    secondModel:
      "Puść kontrolę na innym modelu niż ten, który napisał rozdział. Model łatwo przeoczy własne błędy.",
  },
  revise: {
    title: "Poprawki w trzech rundach",
    body: "Jedna sprawa na rundę. Jak wszystko pomieszasz, model przepisze wszystko naraz.",
    pass1: "Ciągłość: popraw tylko to, co wyłapała kontrola.",
    pass2: "Głos: czy każda linijka brzmi tak, jak biblia opisuje tę postać?",
    pass3: "Redakcja: rytm, powtórzenia, słabe czasowniki. Fabuły nie ruszamy.",
    filename: "runda-poprawek.txt",
    prompt:
      "Runda 2, tylko głos.\nZaznacz każdą linijkę, w której Wren nie brzmi jak w biblii opowieści.\nDo każdej zaproponuj jedną zamianę.\nFabuła i długość bez zmian.",
  },
  models: {
    title: "Który model do którego kroku",
    intro:
      "{{fictionCount}} niecenzurowanych modeli na {{appName}} ma oznaczenie do fikcji. Tu liczą się głównie dwa zadania. Dane na żywo z naszego rejestru modeli.",
    longTitle: "Biblia i wiele rozdziałów: {{longestName}}",
    long: "Największa pamięć wśród modeli do fikcji: około {{longestPages}} stron. Biblia, plan i dotychczasowe rozdziały mieszczą się naraz. {{longestPrice}} za wiadomość referencyjną.",
    cheapTitle: "Tanie szkice i kontrole: {{cheapestName}}",
    cheap:
      "Najtańszy z pozostałych modeli do fikcji, około {{cheapestPages}} stron pamięci. Dobry na dziesięć wersji otwarcia albo kontrolę ciągłości jako drugą opinię. {{cheapestPrice}} za wiadomość referencyjną.",
    chatLink: "Pisz z {{model}}",
    ruleFit:
      "Test pojemności: biblia i ostatnie rozdziały muszą zmieścić się w pamięci modelu. Jeśli nie, weź model z większą liczbą stron albo streszczaj.",
    ruleSummary:
      "Co kilka rozdziałów poproś o streszczenie wydarzeń i dopisz je do osi czasu w biblii. Potem zacznij nowy czat z aktualną biblią.",
    ruleDark:
      "Kanon z wojną, żałobą albo okrucieństwem: takie sceny szkicuj na niecenzurowanym modelu, żeby nic nie wypadło, a potem poprawiaj jak zwykle.",
    writerSkill: "Skill Uncensored Writer: mroczna fikcja bez łagodzenia",
    storytellerSkill: "Skill Storyteller: konstrukcja i tempo długich historii",
  },
  posting: {
    title: "Publikacja fanfika pisanego z AI: co mówią zasady",
    intro:
      "Sprawdź zasady miejsca, w którym publikujesz. Dwa aktualne punkty odniesienia.",
    ao3: "Archive of Our Own: według komunikatu z 13 maja 2023 regulamin nie zabrania fanowskich dzieł stworzonych w całości lub częściowo narzędziami AI, jeśli poza tym spełniają kryteria fanworku.",
    spam: "Ten sam komunikat ostrzega, że dzieła generowane przez AI mogą łamać zasady antyspamowe, na przykład przy wielu publikacjach w krótkim czasie.",
    copyright:
      "Amerykański Urząd ds. Praw Autorskich, styczeń 2025: same prompty nie dają wystarczającej kontroli do ochrony prawnoautorskiej. Twój własny tekst oraz twórczy wybór, układ i poprawki wyników AI mogą być chronione.",
    canon:
      "Fanfik korzysta z cudzego świata. To pytanie istnieje z AI i bez niej, a rozstrzyga je polityka właściciela praw. Ta strona nie jest poradą prawną.",
  },
  limits: {
    title: "Gdzie ta metoda wciąż zawodzi",
    intro: "Struktura pomaga. Nie czyni modelu niezawodnym.",
    invent:
      "Model nadal może zmyślać kanon. Wszystko, czego nie ma w biblii, to zgadywanie. Zapisz to, na czym ci zależy.",
    miss: "Kontrola ciągłości może coś przeoczyć albo zgłosić fałszywy alarm. Ostatnie słowo należy do ciebie.",
    memory:
      "Bardzo długie historie przerastają każdą pamięć. Streszczenia gubią szczegóły. Aktualizuj biblię, zamiast ufać historii czatu.",
    privacy:
      "Czaty incognito są zapisane w twojej przeglądarce, nie na naszych serwerach. Dostawca, który uruchamia model, i tak widzi każdy prompt, żeby odpowiedzieć.",
    callout:
      "Niecenzurowane modele wymagają jednorazowego potwierdzenia 18+. Nasz regulamin nadal zakazuje nielegalnych treści i wszystkiego, co celuje w prawdziwych ludzi, niezależnie od fandomu.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Jakie AI bez cenzury do fanfików jest najlepsze?",
      a: "Do długich fanfików takie, które mieści naraz biblię i ostatnie rozdziały: na {{appName}} to {{longestName}}, około {{longestPages}} stron. Do szkiców i kontroli wystarczy tańszy model, jak {{cheapestName}}. Wszystkie {{fictionCount}} modele do fikcji są niecenzurowane i działają w tym samym czacie.",
    },
    canon: {
      q: "Jak sprawić, żeby AI nie łamało kanonu?",
      a: "Zapisz fakty z kanonu w biblii opowieści i każ modelowi nigdy ich nie zmieniać. Po każdym rozdziale uruchom kontrolę ciągłości, która wypisuje problemy względem biblii, zamiast przepisywać tekst.",
    },
    length: {
      q: "Jak długi może być fanfik z AI, zanim model zgubi wątek?",
      a: "Tak długi, jak długo biblia i ostatnie rozdziały mieszczą się w pamięci modelu. Największy model do fikcji u nas mieści około {{longestPages}} stron. Dalej streszczaj stare rozdziały w osi czasu biblii i zaczynaj nowy czat.",
    },
    ao3: {
      q: "Czy mogę wrzucić fanfik pisany z AI na AO3?",
      a: "Według komunikatu AO3 z 13 maja 2023 regulamin nie zabrania fanworków stworzonych w całości lub częściowo z AI, jeśli są fanworkami. Wiele publikacji w krótkim czasie może zostać uznane za spam. Przed publikacją sprawdź aktualne zasady.",
    },
    rights: {
      q: "Czy fanfik pisany z AI należy do mnie?",
      a: "Na {{appName}} zachowujesz prawa do swojego tekstu. Według wytycznych amerykańskiego Urzędu ds. Praw Autorskich ze stycznia 2025 liczy się twoje pisanie i twórcze poprawki, same prompty nie. Postacie nadal należą do właściciela praw.",
    },
    adult: {
      q: "Czy mogę pisać mroczne fanfiki albo dla dorosłych?",
      a: "Tak, po jednorazowym potwierdzeniu 18+. Niecenzurowane modele piszą mroczny kanon bez cięć. Nielegalne treści pozostają zakazane przez nasz regulamin, niezależnie od fandomu.",
    },
    writerLink: "Niecenzurowane AI do pisania opowiadań: modele i ceny",
    roleplayLink: "Roleplay z AI bez cenzury",
    bestLink: "Najlepszy niecenzurowany LLM, dobrany do zadania",
  },
  sources: {
    title: "Źródła",
    intro:
      "Fakty zewnętrzne na tej stronie, sprawdzone {{date}}. Nazwy modeli, strony i ceny pochodzą z naszego rejestru modeli.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13 maja 2023: fanworki generowane przez AI dozwolone, zastrzeżenie o spamie.',
    ao3Content:
      "Content Policy serwisu Archive of Our Own, obowiązuje od 19 listopada 2024: dzieła muszą być fanworkami, zasady antyspamowe.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, styczeń 2025.",
    own: "Nasza strona: rejestr modeli i wbudowane skille Writer i Storyteller, czytane na żywo przy renderowaniu tej strony.",
  },
  cta: {
    title: "Najpierw biblia. Potem historia.",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Zacznij od modelu, który mieści najwięcej stron.",
    start: "Zacznij swój fanfik",
    skills: "Przeglądaj skille do pisania",
  },
};
