import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Polityka prywatności: {{appName}}",
    category: "Prawne",
    description:
      "Jak {{appName}} chroni Twoją prywatność, przechowuje czaty, obsługuje sesje incognito oraz wykazuje wszystkich dostawców AI i płatności.",
    imageAlt: "Polityka prywatności",
    keywords:
      "polityka prywatności, ochrona danych, prywatność użytkownika, {{appName}} prywatność",
    ogTitle: "Polityka prywatności: {{appName}}",
    ogDescription:
      "Jak {{appName}} chroni Twoją prywatność, przechowuje czaty, obsługuje sesje incognito oraz wykazuje wszystkich dostawców AI i płatności.",
    twitterTitle: "Polityka prywatności: {{appName}}",
    twitterDescription:
      "Jak {{appName}} chroni Twoją prywatność, przechowuje czaty, obsługuje sesje incognito oraz wykazuje wszystkich dostawców AI i płatności.",
  },
  printAriaLabel: "Drukuj politykę prywatności",
  onThisPage: "Na tej stronie",
  printButton: "Drukuj",
  title: "Polityka prywatności",
  lastUpdated: "Ostatnia aktualizacja: 5 grudnia 2026",
  bindingVersionNotice:
    "Tłumaczenie ma charakter wyłącznie informacyjny. Wiążąca prawnie jest niemiecka wersja tego dokumentu.",
  introduction:
    "W {{appName}} poważnie traktujemy Twoją prywatność. Ta polityka prywatności wyjaśnia, jak zbieramy, używamy i chronimy Twoje dane osobowe.",
  sections: {
    informationCollect: {
      title: "Zbierane przez nas informacje",
      description:
        "Zbieramy informacje, które nam bezpośrednio przekazujesz, oraz informacje zbierane automatycznie podczas korzystania z naszych usług.",
    },
    personalData: {
      title: "Dane osobowe",
      description: "Możemy zbierać następujące dane osobowe:",
      items: {
        name: "Imię i dane kontaktowe",
        email: "Adres e-mail",
        phone: "Numer telefonu (opcjonalnie)",
        company: "Nazwa firmy (opcjonalnie)",
        billing: "Informacje rozliczeniowe i płatnicze",
        payment: "Metoda płatności i szczegóły transakcji",
        idDocument:
          "Zdjęcie dokumentu tożsamości i selfie z tym dokumentem (tylko jeśli wybierzesz weryfikację tożsamości dla API; usuwane zaraz po decyzji)",
      },
    },
    socialMediaData: {
      title: "Dane z mediów społecznościowych",
      description:
        "Jeśli połączysz konta w mediach społecznościowych, możemy zbierać informacje o profilu i powiązane dane.",
    },
    derivativeData: {
      title: "Dane pochodne",
      description:
        "Możemy tworzyć zanonimizowane, zagregowane dane z Twojego użytkowania w celu ulepszenia naszych usług.",
    },
    useOfInformation: {
      title: "Wykorzystanie Twoich informacji",
      description: "Używamy zebranych informacji do różnych celów, w tym:",
      items: {
        provide: "Aby świadczyć i utrzymywać nasze usługi czatu AI",
        process: "Aby przetwarzać Twoje transakcje i zarządzać kontem",
        send: "Aby wysyłać Ci aktualizacje, newslettery i komunikaty marketingowe",
        respond:
          "Aby odpowiadać na Twoje zapytania i zapewniać obsługę klienta",
        monitor: "Aby monitorować i analizować wzorce użytkowania",
        personalize: "Aby personalizować Twoje doświadczenie",
        fraud:
          "Aby zapobiegać oszustwom płatniczym i obciążeniom zwrotnym, w tym przez limit API dla nowych płatności kartą i dobrowolną weryfikację tożsamości przeprowadzaną przez naszą asystentkę AI",
      },
    },
    hosting: {
      title: "Gdzie przechowujemy Twoje dane",
      servers:
        "Twoje konto, czaty, wspomnienia, pliki i dane płatności przechowujemy na serwerach wirtualnych, które wynajmujemy od Hostinger w centrach danych w Niemczech. Baza danych (PostgreSQL), magazyn plików (MinIO) i cache (Redis) działają na tych serwerach i obsługujemy je sami. Nie korzystamy z żadnego innego magazynu w chmurze.",
      replica:
        "Codzienna kopia zapasowa jest przechowywana na sprzęcie kontrolowanym przez operatora w Niemczech.",
      email:
        "Nasz serwer poczty działa na serwerze wirtualnym w Szwajcarii. Komisja Europejska uznaje, że Szwajcaria zapewnia odpowiedni stopień ochrony danych.",
    },
    disclosure: {
      title: "Ujawnianie informacji",
      description:
        "Możemy ujawnić Twoje informacje, gdy wymagają tego przepisy prawa.",
    },
    businessTransfers: {
      title: "Zmiana właściciela serwisu",
      description:
        "Jeśli serwis przejmie nowy właściciel, Twoje dane mogą zostać mu przekazane.",
    },
    thirdParty: {
      title: "Usługi stron trzecich",
      description:
        "Poza opisanymi wyżej przypadkami udostępnienia wymaganego przez prawo lub zmiany operatora przekazujemy dane osobowe wyłącznie wymienionym niżej usługodawcom w zakresie niezbędnym do ich usług. Twoje konto, czaty i pliki przechowujemy na własnych serwerach w Niemczech.",
      aiNotice:
        "Gdy czatujesz albo generujesz media, zapytanie trafia do dostawcy wybranego modelu. Zawiera to, czego model potrzebuje do odpowiedzi: Twoją wiadomość, wcześniejsze wiadomości z rozmowy, załączniki, instrukcje i wspomnienia, z których korzysta AI, oraz nazwę wyświetlaną z Twojego profilu. Nie wysyłamy Twojego adresu e-mail ani ID Twojego konta. Pośrednicy tacy jak OpenRouter, NanoGPT i Venice przekazują zapytanie firmie, która uruchamia model, na przykład OpenAI, Anthropic, Google, xAI, DeepSeek albo Mistral. Jak długo dostawca przechowuje zapytanie i co może z nim zrobić, określa jego regulamin. Nie trenujemy modeli AI na Twoich czatach (zob. sekcja o trenowaniu AI).",
      transfers:
        "Przekazywanie danych do hosttech GmbH w Szwajcarii i Mojeek Limited w Wielkiej Brytanii opieramy na decyzjach Komisji Europejskiej stwierdzających odpowiedni stopień ochrony (art. 45 RODO). Stripe Payments Europe, Ltd. ma siedzibę w Irlandii. Gdy przekazuje dane do certyfikowanej spółki Stripe, LLC w USA, korzysta z decyzji dotyczącej ram ochrony danych UE-USA w zakresie objętym certyfikacją. Google LLC może otrzymać zapytanie od pośrednika AI jako operator modelu. Google LLC również ma certyfikację w ramach tego mechanizmu.",
      transferClauses:
        "Publicznie dostępne warunki przetwarzania danych OpenRouter, Inc., Brave Search API (Brave Software, Inc.) i Yep (Ahrefs Pte. Ltd.) przewidują standardowe klauzule umowne Komisji Europejskiej przy przekazywaniu danych do państw trzecich (art. 46 ust. 2 lit. c RODO), w zakresie, w jakim warunki te mają zastosowanie. Eden AI SAS ma siedzibę we Francji. Jej umowa powierzenia przetwarzania danych przewiduje między innymi takie klauzule, gdy dalsze przekazanie poza EOG jest konieczne. Zabezpieczenia przy dalszym przekazywaniu zależą od odbiorcy i ścieżki przekazania. O informacje o zastosowanych zabezpieczeniach i kopię właściwych klauzul możesz poprosić pod adresem {{email}}.",
      transferExceptions:
        "NanoGPT LLC informuje, że nie oferuje standardowych klauzul umownych. Dokumenty publiczne Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. i NOWPayments (FD Transfers LLC) nie potwierdzają certyfikacji ani odpowiednich zabezpieczeń dla przekazywanych przez nas danych. Whop, Inc. wskazuje standardowe klauzule jako możliwe zabezpieczenie. Z polityki prywatności Whop nie wynika, czy mają zastosowanie do tych płatności. Bez decyzji stwierdzającej odpowiedni stopień ochrony i odpowiednich zabezpieczeń art. 49 ust. 1 lit. b RODO można zastosować wyjątkowo do sporadycznego przekazania danych niezbędnego do wykonania umowy z Tobą lub do działań przed jej zawarciem na Twoje żądanie. Wyjątek nie obejmuje regularnego przekazywania danych. Organy USA, Indii oraz Saint Vincent i Grenadyn mogą uzyskać dostęp do danych na podstawie lokalnego prawa. Twoje prawa i środki odwoławcze mogą tam być ograniczone.",
      labels: {
        purpose: "Cel",
        data: "Przekazywane dane",
        privacyPolicy: "Polityka prywatności",
        training: "Przechowywanie i trenowanie",
      },
      groups: {
        hosting: "Hosting i przechowywanie",
        email: "E-mail",
        payments: "Płatności",
        ai: "Modele AI",
        web: "Wyszukiwanie w sieci i pobieranie stron",
      },
      providers: {
        hostinger: {
          purpose:
            "Wynajmuje nam serwery wirtualne, na których działa platforma. Bazę danych, magazyn plików (MinIO) i cache (Redis) obsługujemy sami na tych serwerach. Żadna osobna usługa chmurowa nie bierze w tym udziału.",
          data: "Wszystko, co jest zapisane na platformie: dane konta, czaty, wspomnienia, przesłane i wygenerowane pliki, dane płatności.",
          location: "Serwery w Niemczech, firma na Litwie (UE)",
        },
        hosttech: {
          purpose:
            "Wynajmuje nam serwer wirtualny, na którym obsługujemy własny serwer poczty (mailcow). Wysyła on kody rejestracji, potwierdzenia i newslettery oraz odbiera Twoje wiadomości do nas.",
          data: "Adres e-mail, imię i nazwisko, treść wiadomości. Przy weryfikacji tożsamości dla API także zdjęcie dokumentu i selfie do czasu decyzji.",
          location:
            "Szwajcaria (decyzja UE stwierdzająca odpowiedni stopień ochrony)",
        },
        whop: {
          purpose:
            "Płatności kartą za subskrypcje i pakiety kredytów oraz faktury za nie. Na potrzeby weryfikacji tożsamości dla API pobieramy imię i nazwisko posiadacza karty oraz dane karty, które Whop zapisał dla Twoich płatności.",
          data: "Imię i nazwisko, adres e-mail, adres rozliczeniowy, dane płatności, kwoty, ID Twojego konta. Pełnego numeru karty nigdy nie widzimy.",
          location: "USA",
        },
        stripe: {
          purpose:
            "Płatności kartą za subskrypcje zawarte przez Stripe. Nowe płatności obsługuje obecnie Whop.",
          data: "Imię i nazwisko, adres e-mail, adres rozliczeniowy, dane płatności, kwoty, ID Twojego konta. Pełnego numeru karty nigdy nie widzimy.",
          location:
            "Stripe Payments Europe, Ltd., Irlandia (UE); spółka matka w USA",
        },
        paypal: {
          purpose: "Tylko jeśli zapłaciłeś przez PayPal w płatności Stripe.",
          data: "Imię i nazwisko, adres e-mail, dane płatności, kwoty.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luksemburg (UE)",
        },
        nowpayments: {
          purpose: "Płatności kryptowalutami.",
          data: "ID Twojego konta w numerze zamówienia, produkt i kwota, dane portfela i transakcji. Przy cyklicznych płatnościach krypto także Twój adres e-mail.",
          location: "Saint Vincent i Grenadyny",
        },
        anthropic: {
          purpose:
            "Nasza asystentka AI Thea działa na modelach Claude firmy Anthropic. Thea przeprowadza weryfikacje tożsamości dla API i o nich decyduje.",
          data: "Przy weryfikacji: zdjęcie dokumentu, selfie, dane konta i dane płatności kartą, jak opisano w sekcji Weryfikacja tożsamości dla API.",
          location: "USA",
          training:
            "Anthropic deklaruje, że nie trenuje modeli AI na danych ze swojego komercyjnego API i usuwa je po ograniczonym okresie przechowywania.",
        },
        openrouter: {
          purpose:
            "Przekazuje większość modeli czatu (na przykład od OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral i Qwen) oraz część modeli obrazu i wideo firmie, która je uruchamia.",
          data: "Treść zapytania do AI opisana wyżej. Firma uruchamiająca model otrzymuje tę samą treść.",
          location: "USA",
          training:
            "OpenRouter oświadcza, że nie trenuje na zapytaniach. Firma uruchamiająca model może przechowywać zapytania, a w przypadku niektórych modeli wykorzystywać je do trenowania na podstawie własnego regulaminu. Obecnie nie ograniczamy przekazywania do dostawców, którzy wykluczają przechowywanie lub trenowanie.",
        },
        nanogpt: {
          purpose: "Modele czatu, obrazu i wideo, zamiana tekstu na mowę.",
          data: "Treść zapytania do AI, tekst, który chcesz odsłuchać.",
          location: "USA",
          training:
            "NanoGPT oświadcza, że nie trenuje na zapytaniach i domyślnie nie przechowuje treści promptów. Według NanoGPT wyjątkiem jest kilka specjalnie oznaczonych modeli i tras.",
        },
        venice: {
          purpose: "Modele czatu, obrazu i wideo bez cenzury.",
          data: "Treść zapytania do AI.",
          location: "USA",
          training:
            "Venice oświadcza, że nie przechowuje treści promptów ani odpowiedzi. W przypadku niektórych modeli przekazuje zapytania innym dostawcom, którzy mogą je przechowywać na podstawie własnego regulaminu.",
        },
        uncensoredAi: {
          purpose: "Model czatu UncensoredLM.",
          data: "Treść zapytania do AI.",
          location: "USA",
          training:
            "uncensored.ai oświadcza, że Twoje dane nie są wykorzystywane do trenowania modeli AI. Przekazuje zapytania swojemu dostawcy mocy obliczeniowej Parasail AI, który może tymczasowo przechowywać dane.",
        },
        openuncensored: {
          purpose: "Abliterowane modele czatu i modele bez cenzury.",
          data: "Treść zapytania do AI.",
          location: "USA",
          training:
            "OpenUncensored oświadcza, że nie zapisuje tekstu promptów ani odpowiedzi, a jedynie metadane zapytań, takie jak czas, model i liczba tokenów. Jego polityka nie odnosi się do trenowania; hosty, do których przekazuje zapytania, stosują własne regulaminy.",
        },
        freedomgpt: {
          purpose: "Modele czatu FreedomGPT.",
          data: "Treść zapytania do AI.",
          location: "USA",
          training:
            "Polityka FreedomGPT nie określa, czy zapytania API są przechowywane lub wykorzystywane do trenowania. FreedomGPT oświadcza, że wykorzystuje dane do ulepszania swojej usługi.",
        },
        gabAi: {
          purpose: "Modele czatu Gab AI.",
          data: "Treść zapytania do AI.",
          location: "USA",
          training:
            "Gab AI informuje, że wykorzystuje dane z rozmów do ulepszania swoich modeli. Polityka prywatności nie podaje konkretnego okresu przechowywania zapytań API.",
        },
        modelslab: {
          purpose: "Modele obrazu, wideo i muzyki.",
          data: "Twój prompt i dołączone obrazy.",
          location: "Indie",
          training:
            "Polityka ModelsLab nie odnosi się do przechowywania zapytań ani trenowania na nich.",
        },
        edenAi: {
          purpose:
            "Zamiana mowy na tekst i tekstu na mowę. Przekazuje dźwięk lub tekst do używanego silnika mowy.",
          data: "Nagrania głosowe do transkrypcji, tekst, który chcesz odsłuchać.",
          location: "Francja (UE)",
          training:
            "Eden AI oświadcza, że dane klientów nigdy nie są wykorzystywane do trenowania modeli AI, a treść zapytań domyślnie nie jest przechowywana. Posiada certyfikat ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Wyszukiwanie w sieci, gdy AI szuka w internecie.",
          data: "Zapytanie, które formułuje AI. Bez danych konta.",
          location: "USA",
          training:
            "Brave przechowuje zapytania wyszukiwania maksymalnie przez 90 dni. Jego polityka nie odnosi się do trenowania.",
        },
        mojeekSearch: {
          purpose: "Wyszukiwanie w sieci, gdy AI szuka w internecie.",
          data: "Zapytanie, które formułuje AI. Bez danych konta.",
          location: "Wielka Brytania",
          training:
            "Mojeek oświadcza, że nie wykorzystuje zapytań API do własnych celów i przechowuje je maksymalnie przez 90 dni w celu usuwania błędów.",
        },
        yepSearch: {
          purpose: "Wyszukiwanie w sieci, gdy AI szuka w internecie.",
          data: "Zapytanie, które formułuje AI. Bez danych konta.",
          location: "Singapur",
          training:
            "Nie udało nam się zweryfikować, co Yep publikuje na temat przechowywania zapytań; obowiązuje jego własny regulamin.",
        },
        kagi: {
          purpose:
            "Wyszukiwanie w sieci i krótkie odpowiedzi z sieci, gdy AI szuka w internecie.",
          data: "Zapytanie, które formułuje AI. Bez danych konta.",
          location: "USA",
          training:
            "Kagi oświadcza, że zapisuje zapytania API tylko tymczasowo i bez powiązania z kontem. Jego polityka nie odnosi się do trenowania.",
        },
        scrappey: {
          purpose: "Pobiera stronę internetową, gdy AI czyta link.",
          data: "Adres strony. Bez danych konta.",
          location: "UE",
          training:
            "Scrappey przetwarza adres strony jako podmiot przetwarzający w UE. Jego polityka nie odnosi się do trenowania.",
        },
      },
    },
    training: {
      title: "Trenowanie AI na Twoich treściach",
      ours: "Nie trenujemy ani nie dostrajamy modeli AI na Twoich czatach, plikach, nagraniach głosowych ani żadnych innych treściach i nie sprzedajemy ani nie licencjonujemy Twoich treści nikomu do trenowania. Twoje treści służą wyłącznie do odpowiadania na Twoje zapytania.",
      providers:
        "Każde zapytanie trafia do dostawcy wybranego przez Ciebie modelu. Co ten dostawca może przechowywać lub wykorzystywać do trenowania, określa jego własny regulamin. Powyższa lista usługodawców podaje dla każdego dostawcy AI i wyszukiwania, co publikuje on na temat przechowywania zapytań i trenowania na nich, wraz z linkiem do jego polityki.",
      optOut:
        "Po naszej stronie nie ma z czego się wypisywać, bo nie trenujemy. Jeśli nie chcesz, żeby zapytanie trafiło do danego dostawcy, wybierz model innego dostawcy: selektor modeli pokazuje, kto uruchamia każdy model. Nie wpisuj danych, których nie udostępniłbyś dostawcy używanego modelu.",
    },
    retention: {
      title: "Okresy przechowywania i usuwanie",
      description: "Jak długo przechowujemy poszczególne dane:",
      items: {
        account:
          "Dane konta, czaty, wspomnienia i pliki: tak długo, jak istnieje Twoje konto. Pojedyncze czaty, foldery i wspomnienia możesz usunąć w dowolnej chwili.",
        deletion:
          "Usunięcie konta w ustawieniach działa natychmiast. Usuwamy Twój profil, czaty, wspomnienia, adresy, subskrypcję, dane programu poleceń i zapis do newslettera. Przesłane lub wygenerowane przez Ciebie pliki usuwamy automatycznie w ciągu godziny. Dane osobowe w powiązanych rekordach odwiedzających i zapytaniach kontaktowych są usuwane. Rejestr kredytów zachowujemy bez żadnego powiązania z Tobą. Faktury i dokumenty płatności przechowujemy przez 8 lat bez powiązania z Twoim kontem, bo wymaga tego prawo podatkowe.",
        backups:
          "Kopie zapasowe: usunięte dane znikają ze wszystkich kopii zapasowych w ciągu 35 dni.",
        guestMedia:
          "Media tworzone bez konta: usuwane 4 miesiące po utworzeniu, jeśli nigdy nie założysz konta.",
        leads:
          "Dane odwiedzających bez konta (identyfikator przeglądarki, dane o wizytach, język i dane podane ewentualnie w formularzu kontaktowym): nie ustaliliśmy jeszcze terminu automatycznego usuwania. Napisz do nas, jeśli chcesz je usunąć.",
        logs: "Logi błędów, które mogą zawierać ID Twojego konta: 180 dni. Po usunięciu konta Twoje ID zastępujemy w nich losowym pseudonimem.",
        billing:
          "Faktury i dokumenty płatności: przechowywane przez naszych dostawców płatności i w naszej księgowości przez okres wymagany przepisami prawa podatkowego i handlowego. Przechowujemy je przez 8 lat, po usunięciu konta bez żadnego powiązania z Twoim kontem.",
        idCheck:
          "Weryfikacja tożsamości dla API: e-mail ze zdjęciami dokumentu usuwamy ze skrzynki weryfikacyjnej zaraz po decyzji. Decyzję, jej daty, dowód zgody i skrót pliku przechowujemy, dopóki istnieje Twoje konto.",
      },
    },
    legal: {
      title: "Podstawa prawna przetwarzania",
      description:
        "Przetwarzamy Twoje dane osobowe na następujących podstawach prawnych RODO:",
      items: {
        contract:
          "Umowa (art. 6 ust. 1 lit. b RODO): Twoje konto, czaty, pliki i wspomnienia, korzystanie bez konta, w tym kredyty dla gości, przekazywanie zapytań dostawcy wybranego modelu, płatności, obsługa klienta i kontakt w sprawie umowy oraz przechowywanie potwierdzenia ukończenia 18 lat w celu dostępu do modeli bez cenzury.",
        consent:
          "Zgoda (art. 6 ust. 1 lit. a RODO): newsletter. Zgodę możesz w każdej chwili wycofać ze skutkiem na przyszłość.",
        legalObligation:
          "Obowiązek prawny (art. 6 ust. 1 lit. c RODO): przechowywanie faktur i dowodów płatności zgodnie z prawem podatkowym i handlowym oraz udzielanie informacji organom, gdy wymaga tego prawo.",
        legitimateInterests:
          "Prawnie uzasadnione interesy (art. 6 ust. 1 lit. f RODO): bezpieczeństwo platformy, zapobieganie nadużyciom i oszustwom, logi błędów, ulepszanie usługi na podstawie zagregowanych danych o korzystaniu oraz rozliczanie poleceń, gdy wpiszesz kod przy rejestracji.",
        idCheck:
          "Wyraźna zgoda (art. 6 ust. 1 lit. a, art. 9 ust. 2 lit. a i art. 22 ust. 2 lit. c RODO): weryfikacja tożsamości dla API, w tym zautomatyzowane sprawdzenie przez naszą asystentkę AI i porównanie twarzy. Prawnie uzasadnione interesy (art. 6 ust. 1 lit. f RODO): limit API dla nowych płatności kartą oraz przechowywanie wyniku, dowodu zgody i skrótu pliku z weryfikacji.",
      },
    },
    security: {
      title: "Środki bezpieczeństwa",
      description:
        "Wdrażamy odpowiednie techniczne i organizacyjne środki bezpieczeństwa w celu ochrony Twoich danych osobowych.",
      certificates:
        "Nasze środki obejmują: dostęp administratora do serwerów wyłącznie za pomocą kluczy SSH, bazę danych i magazyn plików niedostępne z internetu, HTTPS dla każdego połączenia oraz hasła przechowywane wyłącznie jako skróty Argon2id. Nie posiadamy własnej certyfikacji, takiej jak ISO 27001. Nasz dostawca hostingu oświadcza, że Hostinger Operations, UAB posiada certyfikat ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Twoje prawa dotyczące ochrony danych",
      description:
        "Zgodnie z przepisami o ochronie danych masz określone prawa dotyczące Twoich danych osobowych:",
      items: {
        access: "Prawo dostępu do danych osobowych",
        correction:
          "Prawo do sprostowania nieprawidłowych danych i uzupełnienia danych niekompletnych",
        deletion:
          "Prawo do usunięcia: usuń konto w ustawieniach, a Twoje dane osobowe zostaną skasowane",
        restriction: "Prawo do ograniczenia przetwarzania",
        portability:
          "Prawo do przenoszenia danych: wyeksportuj swoje dane jako JSON w ustawieniach, z linkami do pobrania przesłanych i wygenerowanych plików",
        complaint:
          "Prawo do wniesienia skargi do organu nadzorczego. Organem właściwym dla nas jest Bawarski Krajowy Urząd Nadzoru nad Ochroną Danych (BayLDA) w Ansbach.",
      },
      objectionTitle: "Prawo do sprzeciwu",
      objection:
        "Możesz w dowolnym momencie wnieść sprzeciw wobec przetwarzania opartego na prawnie uzasadnionych interesach z przyczyn związanych z Twoją szczególną sytuacją (art. 21 ust. 1 RODO). Wobec przetwarzania na potrzeby marketingu bezpośredniego możesz wnieść sprzeciw w dowolnym momencie, bez podawania powodu (art. 21 ust. 2 RODO).",
      request:
        "W ustawieniach możesz wyeksportować dane lub usunąć konto. We wszystkich innych sprawach, albo jeśli wolisz e-mail, napisz do nas. Odpowiadamy w ciągu jednego miesiąca.",
    },
    business: {
      title: "Klienci biznesowi",
      description:
        "Jeśli korzystasz z {{appName}} w celach biznesowych i przetwarzasz przy tym dane osobowe innych osób, zawieramy z Tobą umowę powierzenia przetwarzania danych zgodnie z art. 28 RODO. Określa ona nasz hosting, dalszych podmiotów przetwarzających i środki bezpieczeństwa.",
      link: "Umowa powierzenia przetwarzania danych (wzór)",
    },
    cookies: {
      title: "Pliki cookie i kody polecające",
      description:
        "Plik cookie dla gości zawiera losowy identyfikator przeglądarki. Pozwala przypisać do sesji kredyty dla gości i potwierdzenie ukończenia 18 lat oraz chronić bezpłatny dostęp przed nadużyciami. Ustawiamy go na maksymalnie 10 lat. Przeglądarka może usunąć go wcześniej. Inne niezbędne pliki cookie podtrzymują logowanie, zapamiętują język lub chronią przed fałszowaniem żądań (§ 25 ust. 2 pkt 2 niemieckiej ustawy TDDDG). Przy pomiarze wizyt używamy tego identyfikatora, aby przypisać wejścia do rekordu odwiedzającego w tej przeglądarce. Przy rejestracji używamy kodu z linku lub formularza, aby rozliczyć nagrody za polecenie.",
    },
    visitMeasurement: {
      title: "Pomiar wizyt",
      details:
        "Gdy bez logowania trafiasz na wybrane strony publiczne, zapisujemy na naszych serwerach czas wizyty, ścieżkę strony wejścia, nazwę hosta witryny odsyłającej oraz wybrane oznaczenia kampanii (parametry UTM) i kod polecający. Z adresu odsyłającego zachowujemy tylko nazwę hosta, np. google.com. Łączymy te dane z Twoim rekordem odwiedzającego, aby móc przypisać ewentualną rejestrację do tej wizyty.",
      purpose:
        "Chcemy wiedzieć, które strony i którzy partnerzy przyciągają odwiedzających i skłaniają ich do rejestracji. To nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO). Nie używamy w tym celu dodatkowych plików cookie, odcisku palca przeglądarki ani zewnętrznych usług analitycznych. Nie udostępniamy tych danych witrynom odsyłającym ani partnerom. Dane o wejściach usuwamy razem z rekordem odwiedzającego. Sposób złożenia wniosku opisujemy w sekcji o przechowywaniu i usuwaniu danych.",
      objection:
        "W każdej chwili możesz wnieść sprzeciw wobec pomiaru wizyt w tej przeglądarce (art. 21 RODO). Zapiszemy sprzeciw w rekordzie odwiedzającego i nie będziemy odnotowywać w nim kolejnych wejść. Nadal możesz korzystać z serwisu i kredytów dla gości. Jeśli przeglądarka usunie plik cookie dla gości, nie rozpoznamy tego rekordu podczas kolejnej wizyty.",
      action: "Nie mierz moich wizyt",
      saved: "Pomiar wizyt w tej przeglądarce jest wyłączony.",
      error:
        "Nie udało się zapisać sprzeciwu. Odśwież stronę i spróbuj ponownie.",
    },
    apiIdCheck: {
      title: "Weryfikacja tożsamości dla API",
      details:
        "Aby chronić się przed oszustwami kartowymi i obciążeniami zwrotnymi, kredyty opłacone kartą na nowym koncie można przez pierwsze 7 dni od pierwszej płatności kartą wykorzystywać przez API (/v1) tylko do dziennego limitu. Czatu to nie dotyczy, a kredyty opłacone kryptowalutą lub przyznane przez nas nie są ograniczone. Po zwrocie płatności lub obciążeniu zwrotnym 7 dni liczy się od nowa od Twojej następnej płatności kartą. Jeśli nie chcesz czekać, możesz odblokować API wcześniej, przechodząc weryfikację tożsamości na stronie kluczy API. Weryfikacja jest dobrowolna.",
      review:
        "Do weryfikacji przesyłasz zdjęcie paszportu, dowodu osobistego lub prawa jazdy oraz selfie, na którym trzymasz dokument obok jednorazowego kodu, który wyświetlamy na ekranie, a Ty przepisujesz go odręcznie. Selfie potwierdza, że to Ty trzymasz dokument w tej chwili i że zdjęcie zrobiono specjalnie na potrzeby tej weryfikacji. Numer dokumentu i wszystkie inne dane poza imieniem i nazwiskiem oraz zdjęciem możesz zakryć. Zdjęcia wysyłamy e-mailem do naszej własnej skrzynki weryfikacyjnej na naszym serwerze pocztowym w Szwajcarii, razem z Twoim adresem e-mail, nazwą konta, datą jego utworzenia i identyfikatorem użytkownika, wyświetlonym kodem, informacją, czy ten sam plik dokumentu przesłano już z innego konta, oraz danymi, które nasz operator płatności Whop zapisał dla Twoich płatności kartą: datą, kwotą, statusem, imieniem i nazwiskiem posiadacza karty, marką karty, czterema ostatnimi cyframi, krajem wydania i krajem rozliczenia, wynikiem 3-D Secure oraz sygnałami o sporach.",
      aiReview:
        "Weryfikację przeprowadza nasza asystentka AI Thea, a nie człowiek. Thea odczytuje imię i nazwisko z dokumentu i porównuje je z danymi posiadacza karty z Twoich płatności. Sprawdza, czy plik przedstawia czytelny i ważny paszport, dowód osobisty lub prawo jazdy, porównuje twarz na selfie ze zdjęciem w dokumencie, sprawdza odręczny kod i bierze pod uwagę wymienione wyżej dane płatności. Następnie Thea samodzielnie zatwierdza albo odrzuca weryfikację. Odrzucenie zawsze podaje jeden z powodów: dane się nie zgadzają, zdjęcie jest nieczytelne, plik nie jest dokumentem tożsamości, dokument stracił ważność albo nie dało się tego potwierdzić. Zatwierdzenie od razu odblokowuje pełne API; po odrzuceniu dzienny limit zostaje. Jest to decyzja oparta wyłącznie na zautomatyzowanym przetwarzaniu w rozumieniu art. 22 RODO. Nie korzystamy z zewnętrznych usług weryfikacji tożsamości.",
      provider:
        "Thea działa na modelach Claude naszego dostawcy modeli AI, firmy Anthropic, PBC (USA). Na potrzeby weryfikacji e-mail ze zdjęciami i powyższymi danymi trafia do Anthropic, bezpośrednio lub przez OpenRouter, Inc. (USA). Anthropic przetwarza te treści wyłącznie w celu przeprowadzenia weryfikacji i zgodnie ze swoimi warunkami komercyjnymi nie wykorzystuje ich do trenowania modeli AI. Warunki komercyjne Anthropic obejmują umowę powierzenia przetwarzania danych ze standardowymi klauzulami umownymi Komisji Europejskiej (art. 46 ust. 2 lit. c RODO); w sprawie OpenRouter zobacz listę dostawców usług. Organy w USA mogą uzyskać dostęp do danych na podstawie tamtejszego prawa. Zdjęć nie zapisujemy w naszej bazie danych ani w magazynie plików.",
      purpose:
        "Podstawą prawną przesłania zdjęć, przekazania ich naszemu dostawcy modeli AI oraz sprawdzenia dokumentu i danych płatności jest Twoja wyraźna zgoda (art. 6 ust. 1 lit. a RODO). Porównanie twarzy na selfie ze zdjęciem w dokumencie może stanowić przetwarzanie danych biometrycznych (art. 9 ust. 1 RODO); na to prosimy o osobną, wyraźną zgodę (art. 9 ust. 2 lit. a RODO). Zautomatyzowana decyzja jest dopuszczalna, ponieważ wyraźnie się na nią zgadzasz (art. 22 ust. 2 lit. c i ust. 4 RODO). Obie zgody wyrażasz, zaznaczając dwa osobne pola, które nie są zaznaczone z góry; bez obu nie przyjmujemy przesłania. Zapisujemy, na którą wersję treści zgody się zgodziłeś i kiedy. Jeśli nie wyrazisz zgody, jedyną konsekwencją jest to, że poczekasz, aż minie 7 dni.",
      rights:
        "Masz prawo do uzyskania interwencji człowieka, do wyrażenia własnego stanowiska i do zakwestionowania decyzji (art. 22 ust. 3 RODO). Jeśli Thea odrzuci weryfikację, podamy Ci powód e-mailem. Na stronie kluczy API możesz wtedy złożyć wniosek o ponowne rozpatrzenie i wyjaśnić, dlaczego decyzja jest błędna: człowiek, czyli operator serwisu, osobiście sprawdzi decyzję i prześle Ci wynik e-mailem. O sprawdzenie przez człowieka możesz też poprosić e-mailem. Pozostałe prawa opisujemy w sekcji „Twoje prawa dotyczące ochrony danych”.",
      withdrawal:
        "Swoje zgody możesz w każdej chwili wycofać ze skutkiem na przyszłość, e-mailem albo usuwając konto. Jeśli decyzja jeszcze nie zapadła, usuwamy wtedy e-mail ze zdjęciami bez sprawdzania. Jeśli weryfikacja już odblokowała Twoje API, odblokowanie wygasa i znów obowiązują zwykłe zasady: API odblokowuje się 7 dni po Twojej pierwszej płatności kartą. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania, którego dokonano przed jej wycofaniem.",
      retention:
        "Zaraz po decyzji, pozytywnej czy negatywnej, usuwamy e-mail ze zdjęciami ze wszystkich folderów skrzynki weryfikacyjnej. Anthropic usuwa zapytanie po okresie przechowywania określonym w swoich warunkach komercyjnych. Zachowujemy tylko decyzję, przy odrzuceniu jej powód, rodzaj dokumentu, informację, czy dołączono selfie, daty przesłania, decyzji i usunięcia, wersję i czas Twoich zgód oraz skrót SHA-256 pliku dokumentu. Ze skrótu nie da się odtworzyć zdjęcia; używamy go wyłącznie do wykrywania tego samego pliku dokumentu na kilku kontach. Te dane przechowujemy tak długo, jak istnieje Twoje konto, i usuwamy je razem z nim. Podstawą prawną ich przechowywania, dziennego limitu i zachowania dowodu Twojej zgody (art. 7 ust. 1 RODO) jest nasz prawnie uzasadniony interes w zapobieganiu oszustwom płatniczym i obciążeniom zwrotnym (art. 6 ust. 1 lit. f RODO). Możesz wnieść sprzeciw na podstawie art. 21 RODO.",
    },
    guestMedia: {
      title: "Media tworzone bez konta",
      description:
        "Obrazy, dźwięk i wideo wygenerowane bez konta, także w trybie incognito, przechowujemy na naszych serwerach, żeby można je było wyświetlić i pobrać. Jeśli nigdy nie założysz konta, automatycznie usuwamy te pliki po 4 miesiącach.",
    },
    thirdPartySites: {
      title: "Strony trzecie",
      description:
        "Nasza usługa może zawierać linki do stron trzecich. Nie jesteśmy odpowiedzialni za ich praktyki dotyczące prywatności.",
    },
    children: {
      title: "Dzieci i młodzież",
      description:
        "Nasza usługa jest przeznaczona dla osób, które ukończyły 13 lat. Świadomie nie zbieramy danych dzieci poniżej 13 roku życia. Jeśli dowiemy się, że tak się stało, usuwamy te dane.",
      consent:
        "Jeśli przetwarzamy dane na podstawie zgody, na przykład w przypadku newslettera, zgoda osoby poniżej 16 roku życia jest ważna tylko wtedy, gdy wyrazi ją lub zaakceptuje osoba sprawująca władzę rodzicielską (art. 8 RODO).",
      adult:
        "Modele bez cenzury są tylko dla dorosłych. Przed pierwszym użyciem jednorazowo potwierdzasz, że masz ukończone 18 lat. Zapisujemy, że i kiedy to potwierdziłeś oraz którą wersję tekstu potwierdzenia zaakceptowałeś, przy Twoim koncie albo, jeśli nie masz konta, przy sesji Twojej przeglądarki. Potwierdzenie możesz wycofać w ustawieniach.",
    },
    changes: {
      title: "Zmiany w polityce",
      description:
        "Możemy od czasu do czasu aktualizować tę politykę prywatności. Powiadomimy Cię o istotnych zmianach.",
    },
    controller: {
      description:
        "Administratorem Twoich danych w rozumieniu RODO jest {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Zgodność z RODO",
      description:
        "Dla użytkowników z Unii Europejskiej szanujemy Twoje prawa wynikające z RODO. Eksportuj dane w dowolnej chwili w ustawieniach. Co dzieje się po usunięciu konta i jak długo przechowujemy pozostałe dane, opisuje sekcja Okresy przechowywania i usuwanie. Zachowujemy anonimowe statystyki zbiorcze. W sprawach, których ustawienia nie obejmują, skontaktuj się z nami.",
    },
  },
  post: {
    title: "Tytuł",
    description: "Opis endpointu",
    form: {
      title: "Konfiguracja",
      description: "Skonfiguruj parametry",
    },
    response: {
      title: "Odpowiedź",
      description: "Dane odpowiedzi",
    },
    errors: {
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Wymagana autoryzacja",
      },
      validation: {
        title: "Błąd walidacji",
        description: "Nieprawidłowe parametry żądania",
      },
      server: {
        title: "Błąd serwera",
        description: "Wystąpił wewnętrzny błąd serwera",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Wystąpił nieznany błąd",
      },
      network: {
        title: "Błąd sieci",
        description: "Wystąpił błąd sieci",
      },
      forbidden: {
        title: "Zabronione",
        description: "Dostęp zabroniony",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Zasób nie został znaleziony",
      },
      conflict: {
        title: "Konflikt",
        description: "Wystąpił konflikt danych",
      },
    },
    success: {
      title: "Sukces",
      description: "Operacja zakończona pomyślnie",
    },
  },
};
