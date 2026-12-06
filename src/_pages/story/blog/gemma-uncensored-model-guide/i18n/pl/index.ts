import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 bez cenzury: oryginał a buildy | {{appName}}",
    description:
      "Google nie wydaje Gemmy 4 bez cenzury. Czym buildy abliterowane, heretic i fine-tuny różnią się od oryginału, które działają u nas i jedno zadanie dla każdego.",
    category: "Przewodnik po modelach",
    imageAlt:
      "Oryginalne wagi Gemma 4 obok niezależnie zmienionych buildów bez cenzury",
    keywords:
      "Gemma 4 bez cenzury, Gemma bez cenzury, Gemma 4 uncensored, abliterowana Gemma 4, Gemma 4 abliterated, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma bez cenzury online, Gemma 4 bez odmów, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelach",
    readTime: "7 min czytania",
    title: "Gemma 4 bez cenzury: co daje Google, co zmieniają inni",
    subtitle:
      "Każda Gemma bez cenzury to czyjś build na otwartych wagach Google. Jak je rozróżnić, które działają u nas ({{count}}) i zadanie dla każdego.",
  },
  intro: {
    lead: "Google nie publikuje nieocenzurowanej Gemmy 4. Każda „Gemma 4 uncensored”, jaką znajdziesz, to przeróbka otwartych wag Google przez kogoś innego, a te buildy różnią się bardziej, niż sugerują nazwy.",
    p2: "Ten przewodnik oddziela model bazowy od zmienionych buildów, pokazuje, jak sprawdzić, czym naprawdę jest pobierany plik, i wymienia nieocenzurowane buildy Gemmy, których użyjesz w {{appName}} bez GPU, każdy z przykładowym zadaniem.",
  },
  base: {
    title: "Co daje Google",
    intro: "Pięć rozmiarów według karty modelu Gemma 4 od Google.",
    colSize: "Rozmiar",
    colParams: "Parametry",
    colContext: "Kontekst",
    colInputs: "Wejście",
    params: {
      effective: "{{count}} mld efektywnie",
      dense: "{{count}} mld",
      moe: "{{count}} mld łącznie, {{active}} mld aktywnych",
    },
    inputs: {
      audio: "Tekst, obraz, dźwięk",
      image: "Tekst, obraz",
    },
    license:
      "Licencja: Apache 2.0. Strona warunków korzystania z Gemmy odsyła w przypadku Gemmy 4 do licencji Apache 2.0, która pozwala udostępniać zmienione wagi.",
    checkpoints:
      "Checkpointy: każdy rozmiar jest w wersji pretrenowanej i dostrojonej do instrukcji. Aplikacje czatu używają tej drugiej.",
    safety:
      "Bezpieczeństwo: według karty Gemma 4 powstała z zespołami bezpieczeństwa Google i ogranicza nieuzasadnione odmowy. To, co Google uznaje za uzasadnione, oryginał nadal odrzuca.",
    cutoff: "Wiedza: dane treningowe kończą się w styczniu 2025.",
  },
  modified: {
    title: "Oryginalne wagi a zmienione",
    intro:
      "Trzy popularne sposoby, w jakie niezależni twórcy zmieniają Gemmę 4. Wszystkie zaczynają od wag Google.",
    abliteratedTitle: "Abliterowane",
    abliterated:
      "Kierunek w aktywacjach modelu, który wywołuje odmowy, zostaje usunięty z wag. Wiedza i styl zostają blisko oryginału. Przykład na Hugging Face: abliterowane buildy huihui-ai dla Gemmy 4 26B A4B i 12B.",
    hereticTitle: "Heretic",
    heretic:
      "Buildy z „heretic” w nazwie to inny sposób usuwania odmów. E2EE Gemma 4 26B A4B Uncensored w Venice linkuje otwarte wagi coder3101/gemma-4-26B-A4B-it-heretic. Metody Venice nie podaje.",
    finetuneTitle: "Fine-tuny",
    finetune:
      "Model trenowany dalej na nowych danych, co zmienia ton i nacisk, nie tylko odmowy. Przykład: Artemis v1.1 od TheDrummer, fine-tune Gemmy 4 31B do pisania i roleplayu.",
    checkTitle: "Jak sprawdzić, czym jest pobierany model",
    checkPublisher:
      "Wydawca: własne repozytoria Google to model bazowy. Wszystko z innego konta to przeróbka.",
    checkBase:
      "Pole modelu bazowego: karta pochodnej na Hugging Face zwykle podaje checkpoint Gemmy 4, od którego wyszła. Brak modelu bazowego, brak zaufania.",
    checkMethod:
      "Metoda w nazwie lub karcie: „abliterated”, „heretic” albo nazwa fine-tunu. Samo „uncensored” nic nie mówi o tym, jak.",
    checkHost:
      "Modele w chmurze: strona modelu u dostawcy powinna linkować otwarte wagi. Bez linku nie sprawdzisz buildu.",
    explainerLink: "Modele abliterowane a nieocenzurowane: wyjaśnienie",
  },
  choices: {
    title: "Nieocenzurowane buildy Gemmy w {{appName}}: {{count}}",
    intro:
      "Na żywo z naszego katalogu, plus model, na który przejdziesz, gdy Gemma nie wystarczy.",
    colModel: "Model",
    colId: "ID modelu",
    colContext: "Kontekst",
    colStrengths: "Mocne strony",
    colTools: "Wywołania narzędzi",
    colPrice: "Za wiadomość",
    colChat: "Wypróbuj",
    chatLink: "Czatuj z {{model}}",
    yes: "Tak",
    no: "Nie",
    footnote:
      "Cena jednej wiadomości referencyjnej z naszą marżą {{markup}}%. Etykieta pod nazwą pokazuje, jak build pozbawiono cenzury, o ile to wiemy.",
    gemma:
      "Gemma 4 26B A4B bez odmów, udostępniana przez Venice. Czyta obrazy, wywołuje narzędzia, długi kontekst. Tania i szybka do codziennych pytań: {{gemmaPrice}} za wiadomość referencyjną.",
    gemmaStatus:
      "Status: Venice nie wymienia już tego ID w publicznej liście modeli, ale przez nasze połączenie model nadal odpowiada. Gdy przestanie, wycofamy go i przekierujemy jego czaty do {{stepUpName}}. Venice wymienia teraz E2EE Gemma 4 26B A4B Uncensored z kontekstem 64K, którego nie oferujemy.",
    artemis:
      "Fine-tune Gemmy 4 31B od TheDrummer do fikcji i roleplayu. Trzyma się postaci i pisze mroczne sceny oraz treści dla dorosłych. U nas tylko tekst. {{artemisPrice}} za wiadomość referencyjną.",
  },
  task: {
    title: "Przykład: jedno zadanie na build",
    intro:
      "Przykładowe wejścia. Pokazują, który build pasuje do zadania, a nie co odpowie.",
    imageTitle: "Odczytaj zdjęcie: {{gemmaName}}",
    imageSteps:
      "Otwórz czat z modelem, dołącz zdjęcie odręcznie zapisanego przepisu i wyślij:",
    imagePrompt:
      "Przepisz tę kartkę słowo w słowo. Potem przelicz każdą ilość na gramy lub mililitry i podaj wynik w tabeli.",
    imageWhy:
      "Zadanie wymaga obrazu na wejściu, a z dwóch buildów obrazy u nas czyta tylko {{gemmaName}}.",
    chatLink: "Czatuj z {{model}}",
    storyTitle: "Napisz mroczną scenę: {{artemisName}}",
    storyPrompt:
      "Napisz scenę otwierającą opowieść grimdark fantasy: dezerter wraca do wioski, którą kiedyś spalił. 400 słów, czas teraźniejszy, bez szczęśliwego zakończenia.",
    storyWhy:
      "Fikcja w mrocznym tonie to dokładnie to, do czego trenowano ten fine-tune. Link otwiera czat z wpisanym promptem.",
    storyLink: "Otwórz {{model}} z tym promptem",
    leave:
      "Zrezygnuj z Gemmy, gdy zadanie wymaga wieloetapowego rozumowania albo kodu. Nasz katalog wskazuje rozumowanie jako słaby punkt Gemmy. {{stepUpName}} też jest bez cenzury i zbudowany do tego.",
  },
  local: {
    title: "Nieocenzurowana Gemma u siebie",
    intro:
      "Gemma 4 jest na tyle mała, że ruszy w domu. Same wagi przy 4 bitach, bez pamięci na kontekst:",
    small:
      "E2B i E4B: około {{q4Small}} GB lub mniej. Mieści się na wielu laptopach. huihui-ai publikuje abliterowany E2B.",
    mid: "12B: około {{q4Mid}} GB. Karta graficzna ze średniej półki. huihui-ai publikuje abliterowany build.",
    large:
      "26B A4B: około {{q4Moe}} GB, 31B: około {{q4Dense}} GB. Karta z 16 do 24 GB.",
    callout:
      "Hugging Face ma setki abliterowanych repozytoriów Gemmy 4. Przed pobraniem sprawdź wydawcę, model bazowy i metodę.",
    noGpuLink: "Nieocenzurowany LLM online, bez GPU",
  },
  compare: {
    title: "Obok siebie",
    intro: "Dwa buildy Gemmy i Gemma kontra model o poziom wyżej.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Czego nieocenzurowana Gemma nie zmienia",
    intro: "Odmowy to jedna warstwa. To zostaje.",
    cutoff:
      "Stara wiedza. Dane treningowe kończą się w styczniu 2025. Zmiana wag nie dodaje nic nowszego.",
    reasoning:
      "Przeciętne rozumowanie. Małe, szybkie modele oddają głębię za tempo. Do trudnej logiki weź model rozumujący.",
    worldview:
      "Perspektywa Google zostaje. Bez odmów skrzywienie danych treningowych pozostaje na miejscu. Jeśli chcesz innego spojrzenia: {{ownModel}} jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, przez co ma przeciwne poglądy polityczne.",
    community:
      "Buildy społeczności przychodzą i znikają. Dostawca może usunąć build bez ostrzeżenia; sprawdź stronę modelu, zanim na nim oprzesz projekt.",
    callout:
      "Modele nieocenzurowane odblokowujesz jednorazowym potwierdzeniem 18+. Co zrobisz z odpowiedziami, to twoja decyzja.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Czy istnieje oficjalna Gemma 4 bez cenzury?",
      a: "Nie. Google publikuje Gemmę 4 pretrenowaną i dostrojoną do instrukcji, obie z jego zabezpieczeniami. Każda nieocenzurowana Gemma 4 to przeróbka kogoś innego.",
    },
    difference: {
      q: "Czym różni się bazowa Gemma 4 od buildu bez cenzury?",
      a: "Model bazowy odmawia tego, co Google uznaje za szkodliwe. W buildzie abliterowanym lub heretic zachowanie odmowy usunięto z wag; fine-tune trenuje się dalej na nowych danych, co zmienia też ton.",
    },
    which: {
      q: "Którą nieocenzurowaną Gemmę wybrać?",
      a: "{{gemmaName}} do codziennych pytań i obrazów, {{artemisName}} do fikcji i roleplayu. Do rozumowania lub kodu przejdź na {{stepUpName}}.",
    },
    legal: {
      q: "Czy wolno modyfikować Gemmę 4?",
      a: "Gemma 4 jest wydana na licencji Apache 2.0, która pozwala na modyfikację i dalszą dystrybucję na jej warunkach. Osobne warunki korzystania z Gemmy od Google dotyczą innych modeli Gemma, nie Gemmy 4.",
    },
    local: {
      q: "Czy mogę uruchomić Gemmę 4 bez cenzury lokalnie?",
      a: "Tak. E4B potrzebuje przy 4 bitach około {{q4Small}} GB wag, 12B około {{q4Mid}} GB. Buildy społeczności pobieraj dopiero po sprawdzeniu wydawcy i modelu bazowego.",
    },
    free: {
      q: "Czy mogę wypróbować za darmo?",
      a: "Tak. {{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z darmowym kontem, {{maxCredits}} z newsletterem.",
    },
    directoryLink: "Wszystkie modele abliterowane z kontekstem i ceną",
    roleplayLink: "Nieocenzurowany roleplay: modele i konfiguracja",
    bestLink: "Najlepszy nieocenzurowany LLM, dobrany do zadania",
  },
  sources: {
    title: "Źródła",
    intro:
      "Źródła pierwotne, sprawdzone {{checked}}. Ceny i ID w {{appName}} pochodzą z naszego katalogu na żywo.",
    card: "Google: karta modelu Gemma 4 (rozmiary, kontekst, licencja, bezpieczeństwo)",
    terms: "Google: warunki korzystania z Gemmy (Gemma 4 odsyła do Apache 2.0)",
    veniceList: "Venice.ai: lista modeli tekstowych",
    veniceE2ee: "Venice.ai: strona modelu Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: wpis TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face: społecznościowe abliterowane buildy Gemmy 4",
  },
  cta: {
    title: "Gemma 4. Bez odmów.",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Zacznij od {{gemmaName}}.",
    start: "Czatuj z Gemmą bez cenzury",
    models: "Porównaj wszystkie modele",
  },
};
