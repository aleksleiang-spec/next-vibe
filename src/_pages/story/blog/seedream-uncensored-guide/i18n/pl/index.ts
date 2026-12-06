import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW? Na co pozwala i czego użyć zamiast",
    description:
      "Czy Seedream jest bez cenzury? Jak Seedream 4.5 i 5.5 radzą sobie z promptami NSFW, czemu mają u nas poziom Otwarte i które modele obrazów biorą treści dosadne.",
    category: "Modele obrazów",
    imageAlt: "Modele obrazów Seedream obok modeli obrazów bez cenzury",
    keywords:
      "Seedream 4.5 NSFW, Seedream bez cenzury, Seedream uncensored, Seedream 5.5, Seedream v4.5, Seedream NSFW, Seedream alternatywa NSFW, generator obrazów AI bez cenzury, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Modele obrazów",
    readTime: "6 min czytania",
    title:
      "Seedream bez cenzury? Na co pozwalają 4.5 i 5.5 i czego użyć zamiast",
    subtitle:
      "Seedream to świetny edytor, a nie model bez cenzury. Poziomy i ceny za obraz na żywo, plus modele, które przyjmują dosadne prompty.",
  },
  intro: {
    lead: "Seedream nie jest bez cenzury. {{newName}} i {{oldName}} to modele obrazów od ByteDance z lekkimi filtrami; do dosadnych obrazów {{appName}} ma modele obrazów bez cenzury w tej samej aplikacji.",
    p2: "Nie znaczy to, że twórcy treści dla dorosłych nie mają z Seedream pożytku. Świetnie radzi sobie z edycją, twarzami i łączeniem kilku obrazów referencyjnych. Używaj go do tego, w czym jest dobry, a do reszty zmień model.",
  },
  answer: {
    title: "W skrócie",
    tier: "Oba modele Seedream mają u nas poziom Otwarte: mniej ograniczeń niż modele z głównego nurtu, ale nie bez cenzury. Dosadne prompty mogą zostać odrzucone po stronie dostawcy.",
    instead:
      "Do obrazów NSFW użyj {{lustifyName}} (około {{lustifyPrice}} za obraz) albo {{chromaName}} (około {{chromaPrice}}). Oba mają poziom Bez cenzury.",
    edit: "Żeby edytować istniejący obraz bez cenzury, użyj {{editName}}. Przyjmuje twój obraz jako wejście.",
  },
  models: {
    title: "Modele z cenami na żywo",
    intro:
      "Poziom, obsługa edycji i cena za obraz odczytane z naszego katalogu mediów przy ładowaniu strony.",
    colModel: "Model",
    colTier: "Poziom",
    colEdits: "Przyjmuje obrazy",
    colPrice: "Za obraz",
    colTry: "Wypróbuj",
    yes: "Tak",
    no: "Nie",
    legacy: "Starsza wersja: zastąpiona nowszym modelem",
    tryLink: "Otwórz w Create",
    footnote:
      "Nazwy modeli prowadzą do pełnej strony z parametrami. Ceny za wygenerowany obraz w domyślnym rozmiarze.",
  },
  seedream: {
    title: "W czym Seedream jest dobry",
    intro:
      "Używaj Seedream tam, gdzie jest mocny: {{newName}} kosztuje około {{newPrice}} za obraz.",
    edit: "Edycje, które zachowują postać: zmiana tła, światła albo stroju bez zmiany twarzy.",
    refs: "{{newName}} przyjmuje naraz kilka obrazów referencyjnych i składa je w jeden: produkt, modelkę i miejsce.",
    old: "{{oldName}} to starsza wersja. Zostawiamy ją dla istniejących workflowów; {{newName}} ją zastąpił i kosztuje mniej.",
    weak: "Gdzie się kończy: dosadna nagość i treści seksualne. Takie prompty mogą wrócić z odmową.",
  },
  tiers: {
    title: "Otwarte a Bez cenzury: co znaczą etykiety",
    intro:
      "Każdy model w naszym katalogu ma jeden z trzech poziomów. Seedream i modele NSFW są na różnych.",
    openTitle: "Otwarte (Seedream)",
    open: "Lekkie filtry. Podejmuje większość drażliwych tematów, ale ByteDance i host, przez którego kierujemy ruch, mają własne zasady treści. My nic nie dokładamy i nie możemy ich zasad wyłączyć.",
    uncensoredTitle:
      "Bez cenzury ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Brak ograniczeń treści po stronie modelu. Te modele są trenowane lub dostrojone do treści dla dorosłych i przyjmują dosadne prompty tak, jak je napiszesz, po jednorazowym potwierdzeniu 18+.",
    callout:
      "Nigdy nie dodajemy filtra treści ani warstwy odmów. Jeśli model z poziomu Otwarte odmawia, to robi to model lub host, nie my. Zamiast przeredagowywać, przejdź na model bez cenzury.",
  },
  workflow: {
    title: "Workflow, który łączy oba",
    intro:
      "Wielu twórców łączy mocny edytor z generatorem bez cenzury. Cztery kroki.",
    oneTitle: "Wygeneruj scenę",
    one: "Do dosadnego obrazu użyj {{lustifyName}} albo {{chromaName}}. Opisz pozę, światło i styl prostymi słowami.",
    twoTitle: "Popraw szczegóły bez cenzury",
    two: "Chcesz coś zmienić w tym obrazie? Wyślij go do {{editName}}: edytuje twój obraz, zamiast zaczynać od zera.",
    threeTitle: "Seedream do bezpiecznych części",
    three:
      "Zdjęcia produktów, okładki, zajawki i wszystko, co musi przejść na mainstreamowych platformach: {{newName}} jest tani i trzyma spójne twarze.",
    fourTitle: "Jedna zmiana na przebieg",
    four: "Modele obrazów działają losowo. Zostaw prompt, zmień jeden szczegół, porównaj. To działa lepiej niż przepisywanie wszystkiego.",
    createLink: "Otwórz {{lustifyName}} w Create",
    chatLink: "Albo poproś o obrazy w czacie",
  },
  price: {
    title: "Ile to kosztuje",
    intro:
      "Za obrazy płacisz z tych samych kredytów co za czat. {{newName}} kosztuje około {{newPrice}}, {{lustifyName}} około {{lustifyPrice}} za obraz.",
    guest:
      "Bez konta: {{guestCredits}} darmowych kredytów miesięcznie, wystarczy na kilka obrazów testowych.",
    free: "Darmowe konto: {{freeCredits}} kredytów miesięcznie, {{maxCredits}} z newsletterem.",
    plans:
      "Plany: {{planList}} miesięcznie. Każdy plan obejmuje każdy model obrazów.",
    consent:
      "Modele bez cenzury proszą o jednorazowe potwierdzenie 18+ przed pierwszym użyciem.",
    pricingLink: "Zobacz plany i ceny kredytów",
    modelLink: "{{model}}: parametry i cena na żywo",
  },
  faq: {
    title: "FAQ",
    nsfw: {
      q: "Czy Seedream 4.5 robi obrazy NSFW?",
      a: "Nie w sposób niezawodny. {{oldName}} i {{newName}} mają u nas poziom Otwarte: lekkie filtry, a model i host trzymają się własnych zasad treści. Do dosadnych obrazów użyj {{lustifyName}} albo {{chromaName}}.",
    },
    filter: {
      q: "Czy {{appName}} dodaje filtr do Seedream?",
      a: "Nie. Nie dodajemy filtra treści do żadnego modelu. Odmowy w Seedream pochodzą od modelu albo hosta, który za nim stoi.",
    },
    which: {
      q: "Który model obrazów jest bez cenzury?",
      a: "{{lustifyName}} i {{chromaName}} do nowych obrazów, {{editName}} do edycji. Wszystkie trzy mają u nas poziom Bez cenzury.",
    },
    legacy: {
      q: "Seedream 4.5 czy 5.5?",
      a: "{{newName}}. Zastąpił {{oldName}}, przyjmuje kilka obrazów referencyjnych i kosztuje mniej za obraz.",
    },
    edit: {
      q: "Czy mogę edytować własne zdjęcie bez cenzury?",
      a: "Tak, w {{editName}}. Wgraj obraz i napisz, co zmienić. Najpierw poprosi o jednorazowe potwierdzenie 18+.",
    },
    free: {
      q: "Czy mogę wypróbować to za darmo?",
      a: "Tak. {{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z kontem. To wystarczy na kilka obrazów testowych w tańszych modelach.",
    },
    lustifyLink: "Lustify v8: ustawienia, cena, ograniczenia",
    imageLink: "Generatory obrazów AI bez cenzury z cenami",
    videoLink: "Seedance 2.5 czy Wan 3.0 do wideo",
  },
  sources: {
    title: "Źródła",
    intro:
      "Skąd pochodzą fakty na tej stronie. Poziomy i ceny odczytujemy na żywo z naszego katalogu.",
    registry:
      "Nasz katalog modeli obrazów (open source): poziomy, status starszej wersji, limity obrazów referencyjnych i trasy.",
    openrouter:
      "API modeli OpenRouter: modele Seedream i ich cenniki za obraz.",
    veniceModels:
      "Lista modeli obrazów Venice: Lustify v8, Chroma i model do edycji bez cenzury.",
  },
  cta: {
    title: "Zrób obraz, którego Seedream odmawia",
    subtitle:
      "{{lustifyName}} i {{chromaName}} przyjmują dosadne prompty. {{guestCredits}} darmowych kredytów miesięcznie, bez konta.",
    start: "Otwórz {{lustifyName}}",
    chat: "Zacznij czat",
  },
};
