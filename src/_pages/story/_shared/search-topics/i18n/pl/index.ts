import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  related: "Powiązane poradniki i porównania",
  topics: {
    home: {
      title: "Czat AI bez cenzury: wybierz model | {{appName}}",
      description:
        "Rozmawiaj z AI bez cenzury prosto w przeglądarce. Wykorzystaj darmowe kredyty dla gości, wybierz model, a historia incognito zostanie na tym urządzeniu.",
      heading: "Jak zacząć rozmowę bez cenzury?",
      answer:
        "Otwórz czat incognito i wybierz model bez cenzury. Potwierdź jednorazowo, że masz co najmniej 18 lat. Z darmowych kredytów dla gości skorzystasz bez zakładania konta.",
      link: "Otwórz czat AI bez cenzury",
    },
    guest: {
      title: "Czat AI bez cenzury i bez konta",
      description:
        "Wypróbuj AI bez cenzury, bez podawania e-maila ani karty. Sprawdź, jak działają kredyty gościa, gdzie zapisuje się czat incognito i kiedy przyda się konto.",
      heading: "Co zrobić, gdy skończą się kredyty gościa?",
      answer:
        "Kredyty dla gości odnawiają się co miesiąc. Możesz poczekać na kolejny pakiet lub założyć darmowe konto, żeby dostać dodatkowe kredyty. Historia incognito zostaje w tej przeglądarce.",
      link: "Zacznij czat bez rejestracji",
    },
    api: {
      title: "API LLM bez cenzury z SDK OpenAI i Anthropic",
      description:
        "Wywołuj modele bez cenzury przez SDK OpenAI lub Anthropic. Sprawdź identyfikatory modeli, ceny za tokeny, przykład zapytania i sposób aktywacji klucza.",
      heading: "Jak wysłać pierwsze zapytanie do API?",
      answer:
        "Po zakupie utwórz klucz API. Wpisz w SDK adres podany niżej i skopiuj identyfikator z tabeli modeli. Przed pierwszym wywołaniem modelu bez cenzury potwierdź, że masz co najmniej 18 lat.",
      link: "Korzystaj z API LLM bez cenzury",
    },
    platforms: {
      title: "Platformy AI bez cenzury: porównaj czat, API i ceny",
      description:
        "Porównaj platformy AI bez cenzury pod kątem czatu dla gości, odgrywania ról i pracy z API. Sprawdź ceny, dostępne modele i zasady zapisywania danych.",
      heading: "Od której platformy zacząć?",
      answer:
        "Do próby w przeglądarce wybierz usługę z czatem dla gości. Jeśli tworzysz aplikację, sprawdź identyfikatory modeli, rozliczenia i warunki dostępu do API. Do pracy lokalnej potrzebujesz modelu z wagami do pobrania.",
      link: "Porównaj platformy AI bez cenzury",
    },
    gpt5: {
      title: "OpenAI GPT-5: dane modelu i jego następca",
      description:
        "Sprawdź parametry oryginalnego GPT-5 od OpenAI. Zobacz, czym zastąpiliśmy go w {{appName}}, i porównaj kontekst, wejścia oraz ceny dostępnego modelu.",
      heading: "Czy nadal mogę wybrać oryginalny GPT-5?",
      answer:
        "Nie. W {{appName}} GPT-5 jest wycofany, a czaty i wywołania API z tym modelem obsługuje następca wskazany wyżej. Dane oryginału zostają tu do wglądu. Jeśli zależy ci na rozmowie bez cenzury, wybierz taki model na liście.",
      link: "Zobacz dane GPT-5 i jego następcy",
    },
    lustify: {
      title: "Lustify v8: generowanie obrazów bez cenzury i cena",
      description:
        "Twórz obrazy bez cenzury z opisu tekstowego w Lustify v8. Sprawdź cenę za obraz, obsługiwane wejścia i zacznij tworzyć portret w przeglądarce.",
      heading: "Co wpisać w Lustify v8?",
      answer:
        "W pole tekstowe wpisz, co ma być na obrazie, jakie ma być światło i kadr. Lustify v8 tworzy jeden obraz na zapytanie. Do zmiany istniejącego zdjęcia wybierz model do edycji obrazów.",
      link: "Zobacz model Lustify v8 i cenę",
    },
    venice: {
      title: "Venice Uncensored 1.2: czat, ID w API i cena",
      description:
        "Wypróbuj Venice Uncensored 1.2 na czacie. Sprawdź cenę, długość kontekstu i ID w API oraz dowiedz się, kiedy wybrać osobną wersję Role Play.",
      heading: "Którą wersję Venice wybrać?",
      answer:
        "Do rozmowy i pisania wybierz Venice Uncensored 1.2. Do dłuższych dialogów w roli postaci lepiej nadaje się osobna wersja Role Play. Gdy wywołujesz model przez API, skopiuj ID z tabeli parametrów.",
      link: "Sprawdź parametry Venice Uncensored 1.2",
    },
    deepseek: {
      title: "DeepSeek R1 czy V4 Pro? Porównaj cenę i kontekst",
      description:
        "Porównaj DeepSeek R1 i V4 Pro pod kątem ceny, kontekstu i rozumowania. Zobacz, co zastąpiło R1 w {{appName}} i gdzie znaleźć DeepSeek bez cenzury.",
      heading: "Czy nadal mogę używać DeepSeek R1?",
      answer:
        "W {{appName}} R1 jest już wycofany: czaty i wywołania API z R1 trafiają teraz do DeepSeek V4.1 Flash. Do długich zadań wymagających rozumowania wybierz V4 Pro z kontekstem 1 mln tokenów zamiast 164 tys. w R1. Odpowiedzi bez cenzury da ci DeepSeek V4.1 Flash Uncensored.",
      link: "Porównaj DeepSeek R1 i V4 Pro",
    },
    wan30: {
      title: "Czy Wan 3.0 jest bez cenzury? Zasady i cena za klip",
      description:
        "Wan 3.0 od Alibaba zamienia tekst lub obraz w wideo z dźwiękiem, do 30 sekund. Sprawdź, jakie filtry działają w {{appName}} i ile kosztuje jeden klip.",
      heading: "Czy Wan 3.0 jest bez cenzury?",
      answer:
        "Nie w {{appName}}. Wan 3.0 ma u nas poziom Otwarte: nie dokładamy własnego filtra, ale dostawca, który obsługuje model, nadal moderuje treści, a odrzucone zadanie nic nie kosztuje. Venice.ai oznacza własne warianty Wan 3.0 jako modele bez cenzury, ale my nie puszczamy Wan 3.0 przez Venice. Do treści dosadnych wybierz modele obrazów bez cenzury.",
      link: "Wan 3.0: filtry i cena za klip",
    },
    seedance25: {
      title: "Seedance 2.5 Flash bez cenzury? Filtry i cena",
      description:
        "Seedance 2.5 Flash od ByteDance tworzy wideo z dźwiękiem z tekstu lub obrazu, do 30 sekund w 480p lub 720p. Zobacz, jakie filtry obowiązują i ile to kosztuje.",
      heading: "Czy Seedance 2.5 Flash jest bez cenzury?",
      answer:
        "Nie. Seedance 2.5 Flash działa przez Venice.ai i ma u nas poziom Otwarte. Nie dodajemy filtra, moderacja dostawcy nadal obowiązuje, a odrzucone zadanie nic nie kosztuje. Venice nie oznacza swoich wariantów Seedance jako modeli bez cenzury. Dosadnych filmów w {{appName}} na razie nie ma.",
      link: "Seedance 2.5 Flash: filtry i cena",
    },
    seedream45: {
      title: "Seedream 4.5: zasady NSFW, cena obrazu, edycja",
      description:
        "Seedream 4.5 od ByteDance generuje i edytuje obrazy z tekstu i zdjęć referencyjnych. Zobacz granice NSFW, cenę za obraz i opcje bez cenzury.",
      heading: "Czy Seedream 4.5 zrobi obrazy NSFW?",
      answer:
        "Nie da się na to liczyć. Seedream 4.5 ma u nas poziom Otwarte: lekkie filtry, a ByteDance i host trzymają się własnych zasad treści, więc dosadne prompty mogą zostać odrzucone jeszcze u nich. My nie dokładamy żadnego filtra. Po dosadne obrazy przejdź do Lustify v8 albo Chroma z poziomu Bez cenzury. Seedream 5.5 to nowsza wersja tego modelu.",
      link: "Seedream 4.5: granice NSFW i cena",
    },
    liberty: {
      title: "FreedomGPT Liberty online, bez instalowania aplikacji",
      description:
        "Pisz z FreedomGPT Liberty w przeglądarce, bez aplikacji i konta FreedomGPT. Porównaj go z innymi modelami bez cenzury w jednym czacie, z ceną za wiadomość.",
      heading: "Czy to aplikacja FreedomGPT?",
      answer:
        "Nie. {{appName}} uruchamia Liberty, własny model FreedomGPT, przez API FreedomGPT, więc piszesz z nim w przeglądarce bez aplikacji i konta FreedomGPT. FreedomGPT nie ujawnia, na jakim modelu zbudowano Liberty. Ma u nas poziom Bez cenzury: raz potwierdzasz, że masz co najmniej 18 lat, a potem w tym samym wątku porównujesz jego odpowiedzi z innymi modelami bez cenzury.",
      link: "FreedomGPT Liberty w przeglądarce",
    },
    arya: {
      title: "Gab AI Arya: czat online, ID w API i cena",
      description:
        "Pisz z Gab AI Arya w przeglądarce lub przez API jako gab-ai-arya. Porównaj jej odpowiedzi z UncensoredLM i modelami z głównego nurtu w jednym wątku.",
      heading: "Czy mogę używać Aryi przez API?",
      answer:
        "Tak. Własne API Gaba wymaga aktywnego planu Plus. W {{appName}} każdy zakup otwiera API zgodne z OpenAI, a Arya odpowiada tam pod ID modelu gab-ai-arya, obsługiwana przez własne API Gaba. W przeglądarce raz potwierdzasz, że masz co najmniej 18 lat, i pytasz Aryę obok innych modeli w jednym czacie.",
      link: "Gab AI Arya: czat i API",
    },
    fable52: {
      title: "Claude Fable 5.2: parametry, cena i ID w API",
      description:
        "Claude Fable 5.2 to czołowy model rozumujący Anthropic z kontekstem 1M tokenów. Sprawdź cenę za wiadomość, dane wejściowe i ID w API, potem pisz z nim online.",
      heading: "Czym jest Claude Fable 5.2?",
      answer:
        "To czołowy model rozumujący od Anthropic, stworzony do głębokiej syntezy i planowania na wiele kroków naprzód. W {{appName}} zastępuje Fable 5.1: czaty i wywołania API, które wskazują Fable 5.1 lub Fable 5, trafiają do 5.2. Czyta tekst i obrazy, wywołuje narzędzia i mieści 1M tokenów kontekstu. Jego ID w API to claude-fable-5.2. Zachowuje filtry Anthropic; po odpowiedzi bez nich sięgnij po model bez cenzury.",
      link: "Claude Fable 5.2: parametry i cena",
    },
    deepseekR1: {
      title: "DeepSeek R1: dane, następca i czat online",
      description:
        "DeepSeek R1 to otwarty model rozumujący ze stycznia 2025. Sprawdź dane, który model obsługuje dziś zapytania do R1 w {{appName}} i kiedy wziąć V4 Pro.",
      heading: "Czym jest DeepSeek R1 i co go zastąpiło?",
      answer:
        "Otwarty model rozumujący DeepSeek ze stycznia 2025: 671 mld parametrów, kontekst 164 tys. tokenów, tylko tekst. W {{appName}} to model wycofany: czaty i wywołania API z R1 trafiają do DeepSeek V4.1 Flash, taniego modelu na co dzień. Do długiego rozumowania weź DeepSeek V4 Pro z kontekstem 1 mln tokenów. Odpowiedzi bez odmów da ci DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek R1: dane i następca",
    },
    deepseekV4Pro: {
      title: "DeepSeek V4 Pro online: kontekst 1M, ID API deepseek-v4-pro",
      description:
        "Czatuj z DeepSeek V4 Pro online lub wywołuj jako deepseek-v4-pro: MoE 1,6 bln parametrów, kontekst 1 mln tokenów, narzędzia. Aktualny model Pro DeepSeek.",
      heading: "Czy istnieje DeepSeek V4.1 Pro albo V4 Pro bez cenzury?",
      answer:
        "Ani jedno, ani drugie. V4 Pro to aktualny model Pro od DeepSeek: mixture-of-experts z 1,6 bln parametrów na licencji MIT, kontekst 1 mln tokenów, wywołania narzędzi, tylko tekst. Ma u nas poziom Otwarte: nie dokładamy filtra, ale trening DeepSeek nadal wpływa na część odpowiedzi. Wersji V4 Pro bez cenzury nie ma; po odpowiedzi bez odmów sięgnij po DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek V4 Pro: kontekst 1 mln i API",
    },
    deepseekFlashUncensored: {
      title: "DeepSeek V4.1 Flash Uncensored: po abliteracji, online",
      description:
        "Czatuj online z DeepSeek V4.1 Flash Uncensored: DeepSeek po abliteracji, kontekst 1 mln, obsługa obrazów i ID API venice-deepseek-v4.1-flash-uncensored.",
      heading: "Czym jest DeepSeek V4.1 Flash Uncensored?",
      answer:
        "To wersja DeepSeek V4.1 Flash po abliteracji od Venice.ai: model z głównego nurtu lekko zmieniony tak, żeby przestał się wykręcać. Trening i światopogląd zostają te same, więc ujęcie DeepSeek nadal kształtuje odpowiedzi o polityce. Czyta obrazy, wywołuje narzędzia i mieści 1 mln tokenów kontekstu. ID API: venice-deepseek-v4.1-flash-uncensored. Raz potwierdzasz, że masz ukończone 18 lat. Taniej bez cenzury: GLM 5.3 Flash Uncensored.",
      link: "DeepSeek V4.1 Flash Uncensored w przeglądarce",
    },
    glmFlashUncensored: {
      title: "GLM 5.3 Flash Uncensored: GLM po abliteracji, czat i API",
      description:
        "GLM 5.3 Flash Uncensored to GLM od Z.AI bez odmów: MoE 320 mld, kontekst 1 mln, czyta obrazy, wywołuje narzędzia. Czatuj online albo korzystaj przez API.",
      heading: "Czym jest GLM 5.3 Flash Uncensored?",
      answer:
        "To GLM 5.3 Flash od Z.AI po abliteracji: odmowy usunięte, trening i światopogląd bez zmian, także w polityce. Mixture-of-experts z 320 mld parametrów czyta obrazy, wywołuje narzędzia i mieści 1 mln tokenów kontekstu; serwują go Venice.ai, NanoGPT i inni hostingodawcy. ID API: glm-5.3-flash-uncensored. Raz potwierdzasz, że masz ukończone 18 lat. Do najtrudniejszego rozumowania przejdź na GLM 5.3 Uncensored.",
      link: "GLM 5.3 Flash Uncensored: czat i API",
    },
  },
};
