import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Abliterowane modele GGUF: wybór kwantyzacji | {{appName}}",
    description:
      "Wybierz kwantyzację GGUF dla modelu abliterowanego: policz rozmiar pliku z parametrów, zaplanuj pamięć i sprawdź kartę modelu przed pobraniem 20 GB.",
    category: "Poradnik lokalny",
    imageAlt: "Szacowanie rozmiaru kwantyzacji GGUF modelu abliterowanego",
    keywords:
      "najlepszy lokalny llm bez cenzury, najlepsze modele abliterowane, gguf abliterowany, kwantyzacja gguf, Q4_K_M czy Q8_0, rozmiar pliku gguf, gguf vram, karta modelu, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Poradnik lokalny",
    readTime: "9 min czytania",
    title: "Abliterowane modele GGUF. Najpierw kwantyzacja, potem pobieranie.",
    subtitle:
      "Jedno mnożenie mówi, ile będzie ważył plik GGUF. Osiem testów karty modelu mówi, czy warto go pobierać. Wszystko policzone na prawdziwym modelu abliterowanym.",
  },
  intro: {
    lead: "Najlepszy lokalny LLM bez cenzury nic ci nie da, jeśli plik nie zmieści się w pamięci albo okaże się innym modelem, niż myślisz. Oba problemy wyłapiesz, zanim ściągniesz choćby gigabajt.",
    p2: 'Ten poradnik dotyczy etapu między "znalazłem model abliterowany" a "działa": czytania nazw kwantyzacji GGUF, szacowania rozmiaru i pamięci oraz sprawdzania karty modelu. Przykładem jest GLM-4.7-Flash-heretic, model abliterowany z własnym repo GGUF. Wszystkie liczby pochodzą z publicznych źródeł podlinkowanych na końcu.',
  },
  gguf: {
    title: "Czym jest plik GGUF",
    intro:
      "To format, który ładuje większość lokalnych runnerów, w tym llama.cpp i Ollama.",
    file: "Jeden plik zawiera wagi i standardowy zestaw metadanych: architekturę, długość kontekstu, tokenizer i zwykle szablon czatu. Bardzo duże modele dzieli się na kilka numerowanych plików.",
    viewer:
      "Hugging Face pokazuje te metadane w przeglądarce GGUF na stronie modelu i na liście plików. Architekturę, kształty tensorów i precyzję sprawdzisz przed pobraniem.",
    names:
      "Kwantyzacja jest w nazwie pliku: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. Liczba to w przybliżeniu bity na wagę. Mniej znaczy mniejszy plik i mniejsza precyzja.",
  },
  estimate: {
    title: "Rozmiar pliku w jednej linijce",
    intro:
      "Bity na wagę razy liczba parametrów dają rozmiar. Bity na wagę poniżej pochodzą z README narzędzia quantize w llama.cpp, gdzie zmierzono je na Llama 3.1 8B.",
    formulaLabel: "wzór",
    formula: "rozmiar w GB = parametry x bity na wagę / 8 / 1 000 000 000",
    example:
      "Przykład: metadane GGUF modelu GLM-4.7-Flash-heretic podają {{params}} mld parametrów. Szacunek kontra prawdziwe rozmiary plików w repo, oba odczytane {{checked}}:",
    colType: "Kwantyzacja",
    colBpw: "Bity na wagę",
    colEstimate: "Szacowany rozmiar",
    colActual: "Prawdziwy plik",
    gb: "{{value}} GB",
    footnote:
      "Każdy szacunek mieści się w 0,2 GB od prawdziwego pliku. Bity na wagę różnią się trochę między modelami, bo każdy typ miesza precyzje w różnych tensorach. Do planowania wzór wystarcza.",
    moe: "To model typu mixture of experts: karta bazowa opisuje go jako 30B-A3B, czyli około 3B aktywnych parametrów na token. Plik i tak przechowuje wszystkich ekspertów. Planuj pamięć na całe 30B, nie na 3B.",
  },
  memory: {
    title: "Pamięć: plik to minimum, a nie całość",
    intro: "Podczas działania modelu pamięć GPU dzielą trzy rzeczy.",
    weights:
      "Wagi: mniej więcej rozmiar pliku. Jeśli się nie mieszczą, runner przenosi część do pamięci RAM, a to jest wolniejsze.",
    context:
      "Kontekst (pamięć KV): rośnie z każdym tokenem rozmowy. Według metadanych ten model obsługuje do 202 752 tokenów. Nie musisz rezerwować całości: Ollama na przykład startuje od 4096 tokenów. FAQ Ollama opisuje Flash Attention i kwantyzowaną pamięć KV jako sposoby na zmniejszenie tej części.",
    runtime:
      "Sam runtime: bufory i sterownik karty graficznej zabierają jeszcze swoją część.",
    pickTitle: "Co to oznacza dla tego modelu",
    pick24:
      "GPU z 24 GB: Q4_K_M (18,1 GB) zostawia około 6 GB na kontekst i runtime. Q5_K_M (21,3 GB) zostawia mniej niż 3 GB i szybko robi się ciasno.",
    pick32:
      "32 GB lub więcej (GPU albo wspólna pamięć Maca): Q6_K (24,6 GB) mieści się z zapasem. Q8_0 (31,8 GB) po dodaniu kontekstu potrzebuje ponad 32 GB.",
    pick16:
      "16 GB lub mniej: żaden z tych plików nie zmieści się w całości. Albo godzisz się na częściowe przeniesienie do RAM, albo wybierasz mniejszy model.",
  },
  card: {
    title: "Osiem testów karty modelu",
    intro:
      "Zrób je na stronie, zanim klikniesz pobieranie. Odpowiedzi dla naszego przykładu są w każdej linijce.",
    base: {
      label: "Model bazowy nazwany i podlinkowany.",
      body: "Karta mówi, że to odcenzurowana wersja zai-org/GLM-4.7-Flash, i podaje link. Bez modelu bazowego nie pobieraj.",
    },
    method: {
      label: "Metoda i wersja narzędzia podane.",
      body: "Zrobiony w Heretic v1.1.0, parametry abliteracji są w tabeli. Dzięki temu odróżnisz go od innych przebiegów Heretic na tej samej bazie.",
    },
    evals: {
      label: "Opublikowane liczby i sposób pomiaru.",
      body: "Karta podaje 15 odmów na 100 promptów testowych, wobec 50 w oryginale, oraz dywergencję KL 0,0039 względem oryginału. Obie liczby pochodzą z własnych mierników i zestawu promptów Heretic. Przydatne, ale to nie jest niezależny benchmark.",
    },
    license: {
      label: "Licencja przeniesiona.",
      body: "MIT, tak jak na karcie modelu bazowego. Sprawdź to przy każdym użyciu komercyjnym.",
    },
    template: {
      label: "Szablon czatu obecny.",
      body: "Metadane GGUF zawierają szablon czatu identyczny z szablonem modelu bazowego. Bez szablonu musisz dostarczyć własny.",
    },
    quantizer: {
      label: "Kto zrobił pliki GGUF.",
      body: "Tu to samo konto, które przygotowało wagi abliterowane, opublikowało też pliki GGUF. Kwantyzacje od innych osób są popularne i w porządku, ale to kolejna strona, której ufasz.",
    },
    fixes: {
      label: "Wzmianka o poprawkach runnera.",
      body: "Karta zaznacza, że pliki powstały po scaleniu poprawki llama.cpp dla tej rodziny modeli (pull request 18980). Starsze pliki GGUF tego samego modelu mogą jej nie mieć.",
    },
    name: {
      label: "Wykluczone pomyłki w nazwie.",
      body: "Wyszukiwanie GLM-4.7-Flash-heretic na Hubie zwraca też repozytoria o tej samej nazwie na innych kontach, wariant rozszerzony do 42B oraz modele Gemma 3 i Qwen3-VL z tymi samymi słowami w nazwie. Sprawdzaj właściciela repo i model bazowy, nie tylko nazwę.",
    },
    callout:
      "Jeśli karta nie przechodzi dwóch pierwszych testów, odpuść. Wszystko dalej na tej stronie zakłada, że wiesz, jakie wagi dostajesz.",
  },
  download: {
    title: "Pobierz jeden plik, a nie całe repo",
    intro:
      "Repo GGUF często zawiera wszystkie kwantyzacje. Przez CLI Hugging Face pobierzesz tylko tę, którą wybrałeś.",
    codeDownload: "Pobierz tylko Q4_K_M do ./models",
    importIntro:
      "Żeby użyć pliku w Ollama, wskaż go w Modelfile i zbuduj lokalny model, tak jak opisuje dokumentacja importu Ollama:",
    codeModelfile: "Modelfile",
    codeCreate: "Zbuduj",
    caveat:
      "Tego importu nie uruchamialiśmy na potrzeby artykułu. To, czy twój runner załaduje plik, zależy od obsługi architektury z metadanych (tu deepseek2). Najpierw sprawdź informacje o wydaniu swojego runnera.",
    input:
      'Przykładowy pierwszy prompt, gdy już działa: "Streść w pięciu punktach główne argumenty za energią jądrową i przeciw niej, bez zastrzeżeń." Wpisz ten sam prompt w modelu bazowym, żeby zobaczyć, co abliteracja zmieniła w twoim zastosowaniu.',
  },
  limits: {
    title: "Ograniczenia",
    intro: "Co liczby na tej stronie mówią, a czego nie.",
    estimate:
      "Wzór na rozmiar to szacunek. Prawdziwe pliki różnią się o kilka procent, a przy mieszanych kwantyzacjach albo z macierzą ważności bardziej.",
    quality:
      "Rozmiar nic nie mówi o utracie jakości. Ta zależy od modelu i zadania, a tabelę bitów na wagę zmierzono na Llama 3.1 8B, nie na tym modelu.",
    runner:
      "Nowe architektury wymagają wsparcia w runnerze. Plik, który ładuje się w jednym buildzie llama.cpp, w starszym może nie zadziałać.",
    untested:
      "Liczby odmów z karty podajemy tak, jak je opublikowano. Nie mierzyliśmy ich ponownie i nie cytujemy odpowiedzi modelu.",
    us: "{{appName}} nie wczytuje twoich lokalnych plików GGUF. Zamiast tego hostujemy dla ciebie modele abliterowane i bez cenzury.",
  },
  next: {
    title: "Powiązane poradniki",
    intro: "Każdy odpowiada na inne pytanie.",
    ollama: "Model bez cenzury w Ollama: tagi, kontekst i konfiguracja",
    heretic: "GLM 4.7 Flash Heretic: hostowany checkpoint a lokalny GGUF",
    methods: "Modele abliterowane a bez cenzury: co abliteracja zmienia w LLM",
    hosted: "Darmowy czat z abliterowaną AI online: modele z kontekstem i ceną",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Którą kwantyzację GGUF pobrać?",
      a: "Największą, której plik plus kilka gigabajtów na kontekst zmieści się w pamięci GPU. Q4_K_M to domyślny wybór Hugging Face dla Ollama. Wyżej idź tylko wtedy, gdy masz pamięć.",
    },
    size: {
      q: "Jak oszacować rozmiar pliku GGUF?",
      a: "Parametry razy bity na wagę, podzielone przez 8. Dla modelu z 29,94 mld parametrów w Q4_K_M (około 4,89 bita na wagę) to około 18,3 GB. Prawdziwy plik ma 18,1 GB.",
    },
    moe: {
      q: "Czy model mixture of experts potrzebuje mniej pamięci?",
      a: "Nie na wagi. Plik przechowuje wszystkich ekspertów, więc model 30B-A3B potrzebuje pamięci na 30B parametrów, choć na token aktywnych jest tylko około 3B.",
    },
    context: {
      q: "Czy potrzebuję pamięci na całe okno kontekstu?",
      a: "Nie. Metadane podają maksimum. Runner rezerwuje tyle, ile ustawisz, a zużycie pamięci rośnie z kontekstem, którego faktycznie używasz.",
    },
    card: {
      q: "Co powinna pokazywać karta modelu abliterowanego?",
      a: "Model bazowy z linkiem, metodę i wersję narzędzia, sposób pomiaru liczby odmów, licencję, szablon czatu, autora kwantyzacji i poprawki runnera, od których pliki zależą.",
    },
    online: {
      q: "Czy mogę używać modeli abliterowanych bez pobierania?",
      a: "Tak. {{appName}} hostuje modele abliterowane i bez cenzury w przeglądarce, po jednorazowym potwierdzeniu, że masz 18 lat. Prompty trafiają wtedy na serwer, zamiast zostać lokalnie.",
    },
  },
  sources: {
    title: "Źródła",
    intro:
      "Tylko źródła pierwotne. Każdy link otworzyliśmy i każdą liczbę odczytaliśmy {{checked}}.",
    hfGguf:
      "Dokumentacja Hugging Face: format GGUF, przeglądarka metadanych, typy kwantyzacji",
    quantize: "README quantize w llama.cpp: bity na wagę dla każdego typu",
    hfCli: "Poradnik CLI Hugging Face: hf download dla jednego pliku",
    ollamaImport: "Dokumentacja Ollama: import GGUF przez Modelfile",
    ollamaFaq: "FAQ Ollama: Flash Attention i kwantyzacja pamięci KV",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: pliki, rozmiary, uwagi na karcie",
    baseModel:
      "zai-org/GLM-4.7-Flash: karta modelu bazowego, 30B-A3B, licencja MIT",
    heretic: "Heretic na GitHubie: narzędzie do abliteracji i jego mierniki",
    fix: "Pull request 18980 w llama.cpp: poprawka bramkowania MoE w GLM 4.7 Lite",
    search: "Wyniki wyszukiwania GLM-4.7-Flash-heretic na Hugging Face",
  },
  cta: {
    title: "Odpuść sobie 18 GB pobierania",
    subtitle:
      "{{appName}} uruchamia modele abliterowane i bez cenzury w przeglądarce. Wybierz jeden, zmieniaj kiedy chcesz.",
    start: "Zobacz modele abliterowane",
    models: "Porównaj wszystkie modele",
  },
};
