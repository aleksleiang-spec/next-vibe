import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic online: jaki checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: jakie wagi kryją się pod nazwą, co dokumentuje karta, hostowane fp8 a lokalny GGUF i format czatu na przykładzie.",
    category: "Przewodnik po modelach",
    imageAlt: "GLM 4.7 Flash Heretic: model bazowy, wagi Heretic i GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash bez cenzury, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, abliteracja heretic, szablon czatu glm 4.7 flash, format promptu glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelach",
    readTime: "8 min czytania",
    title: "GLM 4.7 Flash Heretic online. Wiedz, jaki checkpoint dostajesz.",
    subtitle:
      "Jedna nazwa, kilka różnych modeli na Hugging Face. Tu znajdziesz dokładny łańcuch wag, to, co o nich udokumentowano, różnice między wersją hostowaną a lokalnym plikiem i format promptu.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic to wersja bez cenzury, abliterowana, modelu GLM-4.7-Flash od Z.ai. Gdy wpiszesz tę nazwę na Hugging Face, dostaniesz długą listę repozytoriów o tej samej nazwie. Tylko część z nich to model, który faktycznie uruchamia usługa hostingowa.",
    p2: "Ten przewodnik ustala dokładny checkpoint, oddziela to, co dokumentuje karta, od tego, czego nikt nie zmierzył, i pokazuje format czatu na niewinnym przykładzie. Każdy fakt odsyła do źródła pierwotnego na końcu strony.",
  },
  checkpoint: {
    title: "Dokładny checkpoint",
    intro:
      "Łańcuch tworzą trzy repozytoria. Daty to daty utworzenia na Hugging Face, sprawdzone {{checked}}.",
    colStep: "Etap",
    colRepo: "Repo",
    colCreated: "Utworzono",
    colWhat: "Co to jest",
    base: {
      step: "Baza",
      what: "Oryginał od Z.ai. Karta opisuje go jako model mixture of experts 30B-A3B na licencji MIT.",
    },
    heretic: {
      step: "Wagi Heretic",
      what: "Wersja abliterowana, zrobiona w Heretic v1.1.0. Safetensors w BF16.",
    },
    gguf: {
      step: "Pliki GGUF",
      what: "Te same wagi jako GGUF z tego samego konta: od Q4_K_M do BF16.",
    },
    params:
      "Jeden szczegół wart uwagi: Hugging Face liczy 31,22 mld parametrów dla repo bazowego i 29,94 mld dla repo Heretic. Karta nie wyjaśnia tej różnicy. Jeśli zależy ci na pełnej zgodności z bazą, zapytaj autora, zanim na tym oprzesz.",
    lookalikesTitle: "Nazwy, które wyglądają tak samo, a to inne modele",
    lookalikes: {
      sameName:
        "Inne repozytoria GLM-4.7-Flash-heretic na innych kontach. Ta sama nazwa, możliwe, że inne parametry abliteracji. Sprawdź tabelę parametrów na każdej karcie.",
      expanded:
        'Wariant "Grande" opisany jako 42B-A3B. Inny, większy model innego autora.',
      distill:
        'Modele Gemma 3 i Qwen3-VL z "GLM-4.7-Flash-Heretic" w nazwie. Zupełnie inne modele bazowe, oznaczone jako destylaty GLM 4.7 Flash.',
    },
    callout:
      "Pewnym identyfikatorem jest repo, nie nazwa: Olafangensan/GLM-4.7-Flash-heretic. Dostawca hostingu, który podaje źródło, wskazuje to repo albo serwuje coś innego.",
  },
  online: {
    title: 'Co znaczy "online" w przypadku tego modelu',
    intro:
      "Venice wymienia ten model w swoim publicznym API modeli i podaje jego źródło. Odczyt z tego API z dnia {{checked}}:",
    veniceId:
      "ID modelu olafangensan-glm-4.7-flash-heretic, źródło: huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. To checkpoint opisany wyżej.",
    venicePrecision:
      "Kwantyzacja według listy: fp8. Hostowany model działa w 8-bitowym zapisie zmiennoprzecinkowym, a nie w BF16 z repo ani w Q4_K_M, które załadowałoby domowe GPU.",
    veniceContext: "Kontekst: 200 000 tokenów, do 24 000 tokenów na odpowiedź.",
    veniceReasoning:
      "Rozumowanie obsługiwane, z poziomami none, low, medium i high. Domyślnie: low.",
    oursTitle: "Na {{appName}}",
    oursName:
      "Na liście jako {{name}}, w naszym katalogu oznaczony jako abliterowany.",
    oursContext: "Okno kontekstu w naszym rejestrze: {{tokens}} tokenów.",
    oursProviders: "Trasy: {{providers}}.",
    oursLegacy:
      "Oznaczony jako legacy: nadal działa, ale nie należy już do naszych bieżących rekomendacji.",
    oursLegacySuccessor:
      "Oznaczony jako legacy: nadal działa, ale naszą bieżącą rekomendacją w tej linii jest {{successor}}.",
    oursCurrent: "Aktualny model w naszym katalogu.",
    unavailable:
      "Ten model nie jest teraz dostępny w tej instancji {{appName}}.",
    modelLink: "{{name}}: kontekst, cena za wiadomość i dostawcy",
    compareLink: "{{name}} i {{successor}} obok siebie",
  },
  documented: {
    title: "Co jest udokumentowane, a co nie",
    intro: "Różnica między twierdzeniem ze źródłem a twierdzeniem bez niego.",
    yesTitle: "Udokumentowane na karcie modelu",
    yes: {
      base: "Model bazowy: zai-org/GLM-4.7-Flash, z linkiem.",
      tool: "Narzędzie i wersja: Heretic v1.1.0, otwartoźródłowe narzędzie do abliteracji. Jego repozytorium na GitHubie jest już zarchiwizowane.",
      params:
        "Parametry abliteracji w tabeli, więc da się porównać inny przebieg.",
      evals:
        "Odmowy: 15 na 100 promptów testowych, wobec 50 w oryginale. Dywergencja KL względem oryginału: 0,0039. Oba wyniki zmierzone własnymi miernikami Heretic, to nie jest niezależny benchmark.",
      license: "Licencja: MIT, tak jak w bazie.",
    },
    noTitle: "Nigdzie nieudokumentowane, z tego, co znaleźliśmy",
    no: {
      benchmarks:
        "Benchmarki wersji Heretic. Karta powtarza pod własną częścią kartę oryginału, więc widoczne tam wyniki AIME, GPQA i SWE-bench dotyczą oryginału.",
      creative:
        "Jakość pisania. Venice opisuje model jako zoptymalizowany pod twórczą swobodę. To opis dostawcy, a nie pomiar.",
      hosted:
        "Czy hosting w fp8 zmienia odpowiedzi w porównaniu z BF16. Nikt nie opublikował takiego porównania dla tego modelu.",
    },
  },
  format: {
    title: "Format promptu na niewinnym przykładzie",
    intro:
      "Online wysyłasz listę wiadomości. Lokalnie runner zamienia ją w jeden ciąg znaków według szablonu czatu. To samo wejście, dwa widoki.",
    input: "Podaj trzy tytuły opowiadania o latarniku.",
    inputLabel:
      'Przykładowe wejście (w kodzie poniżej po angielsku): "{{input}}"',
    codeMessages: "Co wysyłasz do hostowanego API (wiadomości w stylu OpenAI)",
    messagesNote:
      "Szablon nakłada za ciebie dostawca. Specjalnych tokenów nigdy nie wpisujesz sam.",
    codeRendered: "Co szablon tworzy lokalnie (myślenie włączone)",
    codeRenderedNoThink: "Z wyłączonym myśleniem",
    prefix:
      "[gMASK]<sop> otwiera każdy prompt. Runner dodaje go z szablonu, więc nie wpisuj go do wiadomości.",
    roles:
      "<|system|>, <|user|> i <|assistant|> oznaczają kolejne role. Między nimi nie ma łamań wierszy ani tokenów końca.",
    think:
      "Szablon kończy prompt znacznikiem <think>, żeby model najpierw rozumował, albo </think>, gdy myślenie jest wyłączone.",
    same: "chat_template.jinja w repo Heretic jest bajt w bajt taki sam jak w modelu bazowym (po 3120 bajtów), a metadane GGUF zawierają ten sam szablon. Abliteracja nie zmieniła formatu.",
    noOutput:
      "Celowo nie pokazujemy tu odpowiedzi modelu. Wpisz to wejście w hostowany model albo w swój lokalny build i porównaj sam.",
  },
  choose: {
    title: "Hostowany czy lokalny: jak zdecydować",
    intro: "Rozstrzyga pięć pytań.",
    hardware:
      "Sprzęt: najmniejszy GGUF w repo, Q4_K_M, to plik 18,1 GB. Bez GPU z 24 GB albo Maca z podobną ilością wspólnej pamięci praktyczniejszy jest hosting.",
    context:
      "Kontekst: hostowany daje 200 000 tokenów. Lokalnie każdy dodatkowy token kontekstu to pamięć ponad 18,1 GB.",
    precision:
      "Precyzja: hostowany działa w fp8, typowa konfiguracja lokalna w 4 bitach. Odpowiedzi mogą się różnić mimo tych samych wag.",
    privacy:
      "Prywatność: lokalnie każdy prompt zostaje na twoim komputerze. Przy hostingu prompty trafiają do dostawcy, który uruchamia model.",
    legacy:
      "Świeżość: istnieją nowsze abliterowane modele GLM. Jeśli nie masz powodu, by chcieć akurat tego checkpointu, najpierw porównaj go z aktualnym.",
  },
  next: {
    title: "Powiązane poradniki",
    intro: "Każdy odpowiada na inne pytanie.",
    gguf: "Wybór kwantyzacji GGUF i sprawdzenie karty modelu",
    ollama: "Model bez cenzury w Ollama krok po kroku",
    methods: "Modele abliterowane a bez cenzury: co abliteracja zmienia w LLM",
    hosted: "Darmowy czat z abliterowaną AI online: modele z kontekstem i ceną",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Czym jest GLM 4.7 Flash Heretic?",
      a: "Abliterowaną wersją GLM-4.7-Flash od Z.ai, zrobioną narzędziem Heretic (v1.1.0) i opublikowaną jako Olafangensan/GLM-4.7-Flash-heretic. Odmów jest mniej, format czatu się nie zmienił, a karta podaje dywergencję KL 0,0039 względem oryginału.",
    },
    online: {
      q: "Gdzie mogę używać GLM 4.7 Flash Heretic online?",
      a: "Venice wymienia go z tym repo jako źródłem, a {{appName}} udostępnia go w czacie po jednorazowym potwierdzeniu, że masz 18 lat, bez pobierania.",
    },
    same: {
      q: "Czy wersja hostowana to ten sam model co GGUF do pobrania?",
      a: "Ten sam checkpoint, inna precyzja. Venice podaje fp8, pliki GGUF to od Q4_K_M do BF16. Licz się z drobnymi różnicami w odpowiedziach.",
    },
    format: {
      q: "Jakiego szablonu czatu używa GLM 4.7 Flash Heretic?",
      a: "Szablonu GLM-4.7-Flash bez zmian: [gMASK]<sop>, potem role <|system|>, <|user|> i <|assistant|>, z <think> albo </think> po ostatnim znaczniku asystenta.",
    },
    refusals: {
      q: "Czy GLM 4.7 Flash Heretic jeszcze czegoś odmawia?",
      a: "Karta podaje 15 odmów na 100 promptów testowych, zmierzonych własnym miernikiem Heretic. To mniej niż 50 w oryginale, ale nie zero. Sami tego nie testowaliśmy.",
    },
    successor: {
      q: "Czy jest nowszy model, którego warto użyć?",
      a: "Na {{appName}} aktualną rekomendacją w tej linii jest {{successor}}. Porównaj oba obok siebie, zanim się przesiądziesz.",
    },
  },
  sources: {
    title: "Źródła",
    intro:
      "Tylko źródła pierwotne. Każdy link otworzyliśmy i każdą liczbę odczytaliśmy {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: karta modelu bazowego, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: karta, parametry abliteracji, odmowy, dywergencja KL",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: pliki i uwagi",
    tool: "Heretic na GitHubie: narzędzie do abliteracji i jego mierniki",
    venice: "Dokumentacja Venice: lista modeli tekstowych",
    veniceApi:
      "Publiczne API modeli Venice: ID, źródło, fp8, kontekst, ustawienia rozumowania",
    template: "chat_template.jinja w repo Heretic",
    search: "Wyniki wyszukiwania GLM-4.7-Flash-heretic na Hugging Face",
  },
  cta: {
    title: "Wypróbuj dokładnie ten checkpoint w przeglądarce",
    subtitle:
      "Przykładowe wejście jest już wpisane. Jednorazowe potwierdzenie 18+ na {{appName}}, bez pobierania.",
    start: "Otwórz czat z przykładem",
    successor: "Zobacz {{successor}}",
    models: "Porównaj wszystkie modele",
  },
};
