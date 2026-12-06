import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Najlepsza AI bez cenzury 2026: do czatu i obrazów",
    description:
      "Najlepsza AI bez cenzury do każdego zadania: czat, kod, roleplay, obrazy i wideo. Wybór z katalogu na żywo, z realnymi cenami. Za darmo, bez konta.",
    category: "AI bez cenzury",
    imageAlt: "Najlepsze modele AI bez cenzury, jeden wybór na zadanie",
    keywords:
      "najlepsza AI bez cenzury, najlepsza AI bez cenzury 2026, najlepsza nieocenzurowana AI, najlepszy czat AI bez cenzury, najlepszy generator obrazów bez cenzury, najlepszy model AI bez cenzury, narzędzia AI bez cenzury, najlepsza AI NSFW, best uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "AI bez cenzury",
    readTime: "7 min czytania",
    title: "Najlepsza AI bez cenzury do tego, co robisz",
    subtitle:
      "Czat, kod, opowiadania, obrazy, wideo: po jednym wyborze, z cenami na żywo. Wszystko na jednym koncie, {{guestCredits}} darmowych kredytów miesięcznie.",
  },
  intro: {
    lead: "Najlepsza AI bez cenzury zależy od tego, co robisz: {{reasoningModel}} do trudnych pytań, {{everydayModel}} do codziennego czatu, {{fictionModel}} do roleplayu i opowiadań, {{imageModel}} do obrazów. Wszystkie działają w {{appName}} na jednym koncie, a na start masz {{guestCredits}} darmowych kredytów miesięcznie bez rejestracji.",
    p2: "Za tymi wyborami stoją dwa rodzaje modeli bez cenzury. Modele abliterowane to modele z głównego nurtu, lekko zmienione tak, żeby się nie wykręcały. UncensoredLM jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne.",
  },
  quick: {
    title: "Najlepsza AI bez cenzury według zadania",
    colJob: "Zadanie",
    colPick: "Wybór",
    colPrice: "Cena",
    colOpen: "Otwórz",
    open: "Użyj {{model}}",
    perMessage: "{{price}} / wiadomość",
    perImage: "{{price}} / obraz",
    perClip: "{{price}} / klip {{seconds}} s",
    jobs: {
      reasoning: "Trudne pytania, analiza",
      everyday: "Codzienny czat",
      coding: "Kod i bezpieczeństwo",
      fiction: "Roleplay i mroczna fikcja",
      viewpoint: "Przeciwne poglądy polityczne",
      image: "Obrazy z tekstu",
      edit: "Edycja twoich zdjęć",
      video: "Wideo",
    },
  },
  method: {
    title: "Jak wybieraliśmy",
    intro: "Trzy pytania. Zero zmyślonych wyników benchmarków.",
    tier: "Czy odpowiada? Wybory do czatu i obrazów pochodzą z naszego poziomu bez cenzury: to modele, które biorą prośbę, zamiast jej odmawiać.",
    base: "Czy baza jest mocna? Abliterowany flagowiec zachowuje inteligencję swojego laboratorium. Mały fine-tune oddaje jej część w zamian za styl.",
    price:
      "Ile kosztuje? Ceny czytamy na żywo z naszego katalogu: za wiadomość w czacie, za obraz albo klip przy mediach, z marżą.",
    callout:
      "Chcesz dowodu, że model odpowiada? Indeks odmów wysyła te same pytania do każdego modelu i liczy, kto odmawia.",
    refusalLink: "Indeks odmów: która AI na co odpowiada",
  },
  chat: {
    title: "Najlepsza AI bez cenzury do czatu",
    intro:
      "Modele tekstowe obok siebie. Przełączaj się między nimi w tym samym czacie, historia idzie z tobą.",
    colModel: "Model",
    colStrengths: "Mocne strony",
    colContext: "Kontekst",
    colPrice: "Za wiadomość",
    colChat: "Wypróbuj",
    chatLink: "Czatuj z {{model}}",
    viewpoint:
      "Przy polityce i historii zadaj to samo pytanie {{viewpointModel}} i {{reasoningModel}}. Uczyły się z różnych źródeł, a różnica między ich odpowiedziami jest tu najcenniejsza.",
    llmLink: "Pełny ranking: najlepszy LLM bez cenzury do każdego zadania",
    kindsLink: "Abliterowany czy bez cenzury: co znaczą te etykiety",
  },
  images: {
    title: "Najlepsza AI bez cenzury do obrazów i wideo",
    intro:
      "Modele obrazów na poziomie bez cenzury: {{uncensoredImageCount}}, rozliczane za obraz. Jedne tworzą z promptu, inne edytują zdjęcie, które wgrasz.",
    colModel: "Model",
    colDoes: "Co robi",
    colPrice: "Za obraz",
    colOpen: "Otwórz",
    creates: "Tworzy obrazy z tekstu",
    edits: "Edytuje wgrany obraz",
    videoUncensored:
      "Wideo: {{videoModel}} jest na poziomie bez cenzury i kosztuje {{videoPrice}} za klip {{videoSeconds}} s.",
    videoOpen:
      "Wideo: żaden model wideo nie jest jeszcze u nas na poziomie bez cenzury. Najmniej filtrowany jest poziom otwarty: {{videoModel}} kosztuje {{videoPrice}} za klip {{videoSeconds}} s. Nie dodajemy filtra, ale moderacja dostawcy może odrzucić dosadne prompty.",
    generatorLink: "Generator obrazów AI bez cenzury: wszystkie modele i ceny",
    lustifyLink: "Lustify v8: prompty, limity, koszt",
    videoLink: "Generatory wideo AI w porównaniu",
  },
  platform: {
    title: "Najlepsza platforma AI bez cenzury: jedna aplikacja czy wiele?",
    intro: "Model to połowa wyboru. Druga połowa to miejsce, w którym działa.",
    one: "Jedna aplikacja z wyborem modeli: {{appName}} daje {{modelCount}} modeli, w tym {{uncensored}} bez cenzury, w jednym czacie z jednym saldem kredytów. Zmieniasz model, a nie konto.",
    single:
      "Serwisy z jednym modelem: jeden własny model, często tani. Gdy odmówi albo się pomyli, w tym samym oknie nie ma drugiej opinii.",
    local:
      "Aplikacje lokalne: pełna prywatność i brak opłaty za wiadomość, ale na domową kartę graficzną mieszczą się tylko małe modele.",
    compareLink: "Platformy AI bez cenzury w porównaniu",
    alternativesLink: "Alternatywy AI bez cenzury, serwis po serwisie",
    restrictionsLink: "AI bez ograniczeń: co naprawdę znika",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Jaka AI bez cenzury jest ogólnie najlepsza?",
      a: "Do trudnych pytań {{reasoningModel}}: flagowy model z usuniętymi odmowami. Do taniego codziennego czatu {{everydayModel}}. Do obrazów {{imageModel}}. W {{appName}} wszystkie dzielą jedno konto i jedno saldo.",
    },
    free: {
      q: "Jaka jest najlepsza darmowa AI bez cenzury?",
      a: "{{appName}} daje {{guestCredits}} darmowych kredytów miesięcznie bez konta i {{freeCredits}} z darmowym kontem, na każdy model, także te bez cenzury. Modele bez cenzury proszą raz o potwierdzenie 18+.",
    },
    images: {
      q: "Jaki jest najlepszy generator obrazów AI bez cenzury?",
      a: "{{imageModel}} do obrazów z promptu, {{imagePrice}} za obraz. Żeby zmienić zdjęcie, które już masz, użyj modelu do edycji, np. {{editModel}}.",
    },
    video: {
      q: "Czy istnieje generator wideo AI bez cenzury?",
      a: "Tak: {{videoModel}} jest na poziomie bez cenzury i kosztuje {{videoPrice}} za klip {{videoSeconds}} s.",
      aOpen:
        "Na naszym poziomie bez cenzury jeszcze nie. {{videoModel}} z poziomu otwartego kosztuje {{videoPrice}} za klip {{videoSeconds}} s. Nie dodajemy filtra, ale moderacja dostawcy może odrzucić dosadne prompty, a odrzucone zadanie nic nie kosztuje.",
    },
    api: {
      q: "Czy mogę używać tych modeli przez API?",
      a: "Tak. Każdy zakup daje klucze API, a modele tekstowe odpowiadają przez endpointy zgodne z OpenAI i Anthropic.",
    },
    private: {
      q: "Kto widzi, o co pytam?",
      a: "Czaty incognito są zapisane w twojej przeglądarce, nie na koncie. Dostawca modelu nadal przetwarza prompt, żeby odpowiedzieć, jak przy każdej AI w chmurze.",
    },
    hubLink: "Czat AI bez cenzury: modele, ceny, start",
    freeLink: "AI bez cenzury za darmo: każdy darmowy plan sprawdzony",
    apiLink: "API LLM bez cenzury: ID modeli i kod",
  },
  cta: {
    title: "Przetestuj te modele samodzielnie",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Jedno potwierdzenie 18+ i masz każdy model bez cenzury.",
    start: "Zacznij czat bez cenzury",
    image: "Stwórz obraz",
  },
};
