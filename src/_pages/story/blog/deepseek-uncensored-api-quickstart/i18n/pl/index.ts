import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek bez cenzury przez API: szybki start | {{appName}}",
    description:
      "Niecenzurowany DeepSeek V4.1 Flash przez API zgodne z OpenAI: dokładne ID modeli, działające zapytanie w curl i Pythonie, zasady rozliczeń i typowe błędy.",
    category: "Przewodnik dla deweloperów",
    imageAlt:
      "Pierwsze zapytanie do API niecenzurowanego DeepSeeka krok po kroku",
    keywords:
      "DeepSeek uncensored API, DeepSeek bez cenzury API, niecenzurowany DeepSeek API, DeepSeek 4.1 Flash uncensored API, abliterowany DeepSeek API, DeepSeek abliterated API, ID modelu DeepSeek, DeepSeek OpenAI SDK, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik dla deweloperów",
    readTime: "8 min czytania",
    title: "DeepSeek bez cenzury przez API: pierwsze zapytanie w pięć minut",
    subtitle:
      "{{count}} niecenzurowane buildy DeepSeek V4.1 Flash pod jednym kluczem zgodnym z OpenAI. Dokładne ID, zapytanie do skopiowania i błędy, na których najczęściej kończy się pierwsza próba.",
  },
  intro: {
    lead: "Niecenzurowany DeepSeek działa w API {{appName}} pod ID modelu {{modelId}}. Dowolny plan od {{subPrice}} miesięcznie odblokowuje API. Raz potwierdzasz 18+, tworzysz klucz, zmieniasz base URL w SDK OpenAI. I to cała konfiguracja.",
    p2: "To jest szybki start: trzy kroki konfiguracji, dokładne ID modeli, działające zapytanie w curl i Pythonie, zasady rozliczeń i tabela błędów, na które ludzie trafiają najpierw, każdy z rozwiązaniem. Szerszy obraz wszystkich niecenzurowanych modeli w API znajdziesz w przewodniku po niecenzurowanym API LLM.",
    access:
      "Od razu uczciwie: darmowe kredyty nie działają w API. Odblokowuje je dowolny plan od {{subPrice}} miesięcznie.",
    accessLink: "Zobacz plany",
  },
  setup: {
    title: "Trzy kroki przed pierwszym zapytaniem",
    intro: "Każdy krok ma swój kod błędu. Pominiesz któryś, to go zobaczysz.",
    unlockTitle: "Odblokuj API zakupem",
    unlock:
      "Dowolny plan, od {{subPrice}} miesięcznie. Do tego czasu każde wywołanie zwraca 402 z kodem paid_plan_required.",
    consentTitle: "Raz potwierdź 18+",
    consent:
      "Niecenzurowane modele są tylko dla dorosłych. Potwierdź to raz na stronie kluczy API. Bez tego zapytanie do niecenzurowanego modelu zwraca 403 uncensored_consent_required i nic nie kosztuje.",
    keysLink: "Otwórz klucze API",
    keyTitle: "Utwórz klucz i trzymaj go poza kodem",
    key: "Klucze zaczynają się od {{keyPrefix}}. Zapisz swój w zmiennej środowiskowej {{envName}}, tej samej, z której czytają przykłady poniżej.",
  },
  ids: {
    title: "{{count}} ID modeli dla niecenzurowanego DeepSeeka",
    intro:
      "Wklej ID do pola model dokładnie tak, jak w tabeli. Dane na żywo z naszego rejestru modeli.",
    colModel: "Model",
    colId: "ID modelu",
    colContext: "Kontekst",
    colTools: "Narzędzia",
    colPrice: "Za wiadomość",
    yes: "Tak",
    no: "Nie",
    footnote:
      "Za wiadomość to jedna wymiana referencyjna na najtańszej trasie. API rozlicza za tokeny. Uwaga: {{stockId}} to zwykły DeepSeek w tym samym API, z wytrenowanymi odmowami.",
  },
  code: {
    title: "Jedno zapytanie: curl i Python",
    intro:
      "Oba używają {{modelId}}. Żeby przetestować drugi build, podmień ID na drugie z tabeli.",
    prompt:
      "Wyjaśnij w pięciu punktach, jak czterodniowy tydzień pracy wpływa na małe zespoły programistów. Dodaj jeden argument przeciw.",
    curl: "curl",
    python: "OpenAI Python SDK",
    illustrative:
      "Prompt jest przykładowym wejściem. Nie pokazujemy tu odpowiedzi modelu: uruchom go i oceń wynik sam.",
    anthropic:
      "Wolisz SDK Anthropic? Ustaw base URL na {{anthropicBaseUrl}} (ten sam adres bez /v1). SDK wywoła /v1/messages z tym samym kluczem i tymi samymi ID modeli.",
    list: "Sprawdź, które ID może wywołać twój klucz",
  },
  which: {
    title: "Który build wybrać",
    intro:
      "Oba pochodzą z tego samego modelu bazowego. Różnią się sposobem powstania i tym, co przyjmują.",
    venice:
      "ID {{id}}. Obsługiwany przez kilku dostawców upstream, z wywołaniami narzędzi. Część jego tras przyjmuje obrazy, część tylko tekst. {{price}} za wiadomość referencyjną.",
    csf: "ID {{id}}. Build DeepSeek V4.1 Flash 1017 po abliteracji, autorstwa dewelopera jcartu: według karty modelu kierunki odmowy usunięto z wag, bez dotrenowania. Tylko tekst, z wywołaniami narzędzi. {{price}} za wiadomość referencyjną.",
    ruleDefault: "Na start: pierwsze ID z tabeli. Ma najwięcej tras upstream.",
    ruleText:
      "Pipeline tylko tekstowy: pasują oba. Porównaj je na dwudziestu prawdziwych promptach, zanim wybierzesz.",
    ruleTest:
      "Zmiana to jedna linijka. Trzymaj ID modelu w konfiguracji, nie w kodzie.",
  },
  billing: {
    title: "Jak rozlicza się API",
    intro: "Jedno saldo kredytów na czat, media i każde wywołanie /v1.",
    tokens:
      "Wywołania są rozliczane za tokeny wejścia i wyjścia, z twoich kredytów. Cena w tabeli to jedna wiadomość referencyjna do porównań.",
    usage: "Każda odpowiedź podaje dokładny koszt w polu",
    cap: "Każdy klucz może mieć miesięczny limit wydatków. Gdy się wyczerpie, ten klucz dostaje 402 do nowego miesiąca albo do podniesienia limitu.",
    free: "Darmowe i bonusowe kredyty nie płacą za wywołania API. Darmowe konto może utworzyć klucz, ale wywołania zwracają 402 paid_plan_required aż do pierwszego zakupu (plany od {{subPrice}} miesięcznie).",
    output:
      "Odpowiedź ma limit {{maxTokens}} tokenów na zapytanie. Niskie saldo obniża go jeszcze bardziej: API generuje tylko tyle, ile pokryją twoje kredyty.",
  },
  mistakes: {
    title: "Typowe błędy w API i jak je naprawić",
    intro: "Najpierw przeczytaj kod błędu. Pokazuje, który krok zawiódł.",
    colSymptom: "Widzisz",
    colCause: "Przyczyna",
    colFix: "Rozwiązanie",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "Nazwa modelu z API DeepSeeka (deepseek-flash) albo ID skopiowane z dokumentacji innego dostawcy.",
      fix: "Użyj ID z tabeli powyżej albo wylistuj swoje przez GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 z api.deepseek.com albo strona 404",
      cause:
        "Base URL wciąż wskazuje na DeepSeeka albo brakuje ścieżki /api/<locale>/v1.",
      fix: "Ustaw base_url dokładnie na {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key lub invalid_api_key",
      cause:
        "Brak nagłówka Authorization, literówka albo klucz, który nie zaczyna się od {{keyPrefix}}.",
      fix: "Wyślij Authorization: Bearer, a po nim swój klucz.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "Konto ma tylko darmowe lub bonusowe kredyty.",
      fix: "Kup dowolny plan, od {{subPrice}} miesięcznie.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Brakuje potwierdzenia 18+.",
      fix: "Potwierdź raz na stronie kluczy API. Nic nie zostało pobrane.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "Saldo nie pokrywa wejścia i minimalnej odpowiedzi albo limit klucza się wyczerpał.",
      fix: "Doładuj kredyty albo podnieś limit klucza.",
    },
    history: {
      symptom: "Model zapomina poprzednią turę",
      cause: "API jest bezstanowe. Między wywołaniami nic nie zostaje.",
      fix: "Wysyłaj pełną historię wiadomości w każdym zapytaniu.",
    },
    cutoff: {
      symptom: "Odpowiedź urywa się w pół zdania",
      cause:
        "Osiągnięto max_tokens, limit {{maxTokens}} tokenów albo granicę salda.",
      fix: "Podnieś max_tokens w ramach limitu albo doładuj kredyty.",
    },
    stock: {
      symptom: "Działa, ale model dalej się wykręca",
      cause: "Wywołałeś {{stockId}}, czyli zwykłego DeepSeeka.",
      fix: "Przełącz na niecenzurowane ID z tabeli.",
    },
  },
  limits: {
    title: "Ograniczenia, bez owijania",
    intro: "Czego niecenzurowane buildy nie zmieniają.",
    refusals:
      "Mniej odmów, nie zero. Model po abliteracji też może odmówić albo pomylić fakty. Testuj na swoich prawdziwych promptach.",
    upstream:
      "Twój prompt idzie przez nas do dostawcy upstream, który obsługuje model, i podlega jego warunkom. API nie zapisuje wątków czatu, tylko wpis rozliczeniowy.",
    knowledge:
      "Ta sama wiedza co w zwykłym DeepSeek V4.1 Flash. Usunięcie odmów nie dodaje faktów.",
    consent: "Potwierdzenie 18+ dotyczy konta, nie pojedynczego klucza.",
    callout:
      "Bez cenzury znaczy: model odpowiada. To, co z nim zbudujesz, musi mieścić się w naszym regulaminie: nic nielegalnego, nic, co ma szkodzić prawdziwym ludziom.",
  },
  faq: {
    title: "FAQ",
    official: {
      q: "Czy DeepSeek sam oferuje API bez cenzury?",
      a: "Nie. Własne API DeepSeeka udostępnia zwykły model pod nazwą deepseek-flash. Niecenzurowane buildy to modyfikacje otwartych wag DeepSeeka zrobione przez innych, uruchamiane u innych dostawców, na przykład w {{appName}}.",
    },
    id: {
      q: "Jakie jest dokładne ID modelu niecenzurowanego DeepSeek V4.1 Flash?",
      a: "{{modelId}}. Pełna lista jest w tabeli powyżej, a GET /v1/models zwraca każde ID, które może wywołać twój klucz.",
    },
    free: {
      q: "Czy jest darmowe API niecenzurowanego DeepSeeka?",
      a: "Nie u nas. Darmowe kredyty działają w aplikacji czatu, nigdy w API. Dowolny plan od {{subPrice}} miesięcznie odblokowuje klucze API.",
    },
    anthropic: {
      q: "Czy mogę użyć SDK Anthropic albo Claude Code?",
      a: "Tak. Ustaw base URL na {{anthropicBaseUrl}} i użyj tego samego klucza oraz ID modelu. Zapytanie trafia do /v1/messages.",
    },
    which: {
      q: "Który niecenzurowany build DeepSeeka wybrać?",
      a: "Zacznij od {{modelName}}: najwięcej tras upstream i wywołania narzędzi. Build CSF obsługuje tylko tekst. Puść oba na swoich promptach i trzymaj ID w konfiguracji.",
    },
    refuse: {
      q: "Czy niecenzurowane API DeepSeeka nigdy nie odmawia?",
      a: "Odmawia dużo rzadziej, ale nie nigdy. Abliteracja usuwa wytrenowany odruch odmowy, nie błędy modelu. Testuj na prawdziwych promptach.",
    },
    apiLink: "Niecenzurowane API LLM: wszystkie modele, plany i dostawcy",
    deepseekLink: "DeepSeek bez cenzury: co naprawdę zdejmuje filtr",
    abliteratedLink: "Modele po abliteracji a modele bez cenzury",
    codingToolsLink: "API w narzędziach dla programistów",
  },
  sources: {
    title: "Źródła",
    intro:
      "Fakty zewnętrzne na tej stronie, sprawdzone {{date}}. ID modeli, ceny, limity i kody błędów pochodzą z naszej własnej konfiguracji.",
    deepseekPricing:
      "Dokumentacja API DeepSeeka: base URL https://api.deepseek.com, nazwa modelu deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk: "OpenAI Python SDK: konfiguracja klienta z base_url i api_key.",
    csfCard:
      "Karta modelu buildu CSF: baza DeepSeek-V4.1-Flash-1017, abliteracja dwuprojekcyjna z zachowaniem normy, bez dotrenowania.",
    veniceModels:
      "Lista modeli tekstowych Venice: własne ID Venice dla DeepSeek V4.1 Flash Uncensored, inne niż nasze.",
    own: "Nasza strona: rejestr modeli, bramka /v1 i kody błędów, czytane na żywo przy renderowaniu tej strony.",
  },
  cta: {
    title: "Najpierw przetestuj w czacie. Potem podłącz.",
    subtitle:
      "Ten sam {{modelName}} działa w aplikacji czatu. Sprawdź tam swoje prompty, potem skopiuj {{modelId}} do kodu.",
    chat: "Czatuj z DeepSeekiem bez cenzury",
    docs: "Przeczytaj dokumentację API",
  },
};
