import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Warunki korzystania z usługi: {{appName}}",
    category: "Prawne",
    description:
      "Regulamin {{appName}}: subskrypcje, bezterminowe pakiety kredytów, 14-dniowe prawo odstąpienia w UE, zasady korzystania i prawo niemieckie.",
    imageAlt: "Warunki korzystania z usługi",
    keywords:
      "warunki korzystania z usługi, regulamin, umowa użytkownika, warunki {{appName}}",
    ogTitle: "Warunki korzystania z usługi: {{appName}}",
    ogDescription:
      "Regulamin {{appName}}: subskrypcje, bezterminowe pakiety kredytów, 14-dniowe prawo odstąpienia w UE, zasady korzystania i prawo niemieckie.",
    twitterTitle: "Warunki korzystania z usługi: {{appName}}",
    twitterDescription:
      "Regulamin {{appName}}: subskrypcje, bezterminowe pakiety kredytów, 14-dniowe prawo odstąpienia w UE, zasady korzystania i prawo niemieckie.",
  },
  printAriaLabel: "Drukuj warunki korzystania z usługi",
  onThisPage: "Na tej stronie",
  printButton: "Drukuj",
  title: "Warunki korzystania z usługi",
  lastUpdated: "Ostatnia aktualizacja: 8 grudnia 2026",
  bindingVersionNotice:
    "Tłumaczenie ma charakter wyłącznie informacyjny. Wiążąca prawnie jest niemiecka wersja tego dokumentu.",
  introduction:
    "Niniejszy regulamin określa zasady korzystania z platformy czatu AI {{appName}}. Usługę świadczy {{operator}} z siedzibą w Niemczech.",
  sections: {
    agreement: {
      title: "Zgoda na warunki",
      content:
        "Rejestrując konto, akceptujesz regulamin. Jeśli korzystasz z {{appName}} bez konta, link do regulaminu znajdziesz bezpośrednio przy polu wiadomości. Wysyłając wiadomość, akceptujesz regulamin.",
    },
    description: {
      title: "Opis usługi",
      content:
        "{{appName}} zapewnia dostęp do modeli czatu AI różnych dostawców. Oferujemy bezpłatne i płatne poziomy z różnymi funkcjami. Modele AI mogą udzielać błędnych lub niepełnych odpowiedzi. Zanim na nich polegasz, sprawdź ważne informacje samodzielnie.",
    },
    age: {
      title: "Minimalny wiek i osoby niepełnoletnie",
      content:
        "Aby korzystać z {{appName}}, musisz mieć ukończone 13 lat. Modele bez cenzury, w tym abliterowane modele, oraz treści przeznaczone dla dorosłych są tylko dla osób pełnoletnich (od 18 lat). Przed pierwszym użyciem modelu bez cenzury jednorazowo potwierdzasz, że masz ukończone 18 lat. Jeśli jesteś młodszy, nie możesz składać tego potwierdzenia ani prosić o treści przeznaczone dla dorosłych.",
      minors:
        "Jeśli nie masz ukończonych 18 lat, umowy odpłatne (subskrypcje i pakiety kredytów) możesz zawierać tylko za zgodą rodziców lub innego przedstawiciela ustawowego (§§ 106 i nast. niemieckiego kodeksu cywilnego, BGB). Jeśli nie masz ukończonych 16 lat, zgoda na przetwarzanie Twoich danych, na przykład na newsletter, jest ważna tylko wtedy, gdy wyrazi ją lub zaakceptuje osoba sprawująca władzę rodzicielską (art. 8 RODO). Szczegóły znajdziesz w polityce prywatności.",
    },
    subscriptions: {
      title: "Subskrypcje i rozliczenia",
      plans: {
        title: "Plany subskrypcji",
        content:
          "Oferujemy subskrypcje w kilku wariantach oraz pakiety kredytów. Pakiety kredytów nigdy nie wygasają, nawet po zakończeniu subskrypcji.",
      },
      billing: {
        title: "Rozliczenia",
        content:
          "Subskrypcje są rozliczane miesięcznie lub rocznie; plany roczne dostają miesięczne kredyty co miesiąc. Pakiety kredytów to jednorazowe doładowania dla aktywnych subskrybentów i nigdy nie wygasają. Nowe płatności kartą obsługuje Whop, kryptowaluty NOWPayments. Subskrypcje rozpoczęte wcześniej przez Stripe są nadal rozliczane przez Stripe, dopóki się nie zakończą lub nie zostaną przeniesione do Whop.",
      },
      cancellation: {
        title: "Anulowanie",
        content:
          "Możesz anulować subskrypcję w dowolnym momencie. Anulowanie wchodzi w życie na koniec bieżącego okresu rozliczeniowego. Pakiety kredytów nie podlegają zwrotowi, chyba że przysługuje ci ustawowe prawo odstąpienia od umowy (zob. sekcja Prawo odstąpienia od umowy dla konsumentów). Ustawowe prawa z tytułu wad pozostają w mocy. Do przedsiębiorców stosuje się także postanowienia części o odpowiedzialności i roszczeniach z tytułu wad w umowach z przedsiębiorcami.",
      },
    },
    withdrawal: {
      title: "Prawo odstąpienia od umowy dla konsumentów",
      intro:
        "Jeśli jesteś konsumentem (§ 13 niemieckiego kodeksu cywilnego, BGB), przy umowach dotyczących pakietów kredytów i subskrypcji zawieranych z nami za pośrednictwem {{appName}} przysługuje ci ustawowe prawo odstąpienia od umowy na zasadach opisanych w poniższym pouczeniu.",
      notice: {
        title: "Pouczenie o prawie odstąpienia od umowy",
        right:
          "Masz prawo odstąpić od niniejszej umowy w terminie czternastu dni bez podania jakiejkolwiek przyczyny. Termin do odstąpienia od umowy wynosi czternaście dni od dnia zawarcia umowy.",
        exercise:
          "Aby skorzystać z prawa odstąpienia od umowy, musisz poinformować nas ({{operator}}, {{address}}, e-mail: {{email}}) o swojej decyzji o odstąpieniu od niniejszej umowy w drodze jednoznacznego oświadczenia (na przykład pismo wysłane pocztą lub e-mail). Możesz skorzystać z poniższego wzoru formularza odstąpienia od umowy, jednak nie jest to obowiązkowe. Wystarczy zwykły e-mail.",
        deadline:
          "Aby zachować termin do odstąpienia od umowy, wystarczy, że wyślesz informację dotyczącą wykonania prawa odstąpienia od umowy przed upływem terminu do odstąpienia od umowy.",
      },
      effects: {
        title: "Skutki odstąpienia od umowy",
        refund:
          "W przypadku odstąpienia od niniejszej umowy zwracamy ci wszystkie otrzymane od ciebie płatności niezwłocznie, a w każdym przypadku nie później niż czternaście dni od dnia, w którym otrzymaliśmy informację o twoim odstąpieniu od niniejszej umowy. Zwrotu płatności dokonamy przy użyciu takiego samego sposobu płatności, jakiego użyłeś w pierwotnej transakcji, chyba że wyraźnie uzgodniono z tobą inne rozwiązanie; w żadnym przypadku nie poniesiesz opłat w związku z tym zwrotem.",
        compensation:
          "Jeżeli zażądałeś rozpoczęcia świadczenia usług w trakcie terminu do odstąpienia od umowy, zapłacisz nam odpowiednią kwotę odpowiadającą udziałowi usług spełnionych do chwili, w której poinformowałeś nas o wykonaniu prawa odstąpienia od niniejszej umowy, w stosunku do pełnego zakresu usług przewidzianych w umowie.",
        end: "Koniec pouczenia o prawie odstąpienia od umowy",
      },
      expiry: {
        title: "Uwagi o wcześniejszym wygaśnięciu prawa odstąpienia",
        digitalContent:
          "W przypadku umowy o dostarczanie treści cyfrowych, które nie są zapisane na nośniku materialnym, prawo odstąpienia od umowy wygasa zgodnie z § 356 ust. 5 BGB, jeżeli rozpoczęliśmy wykonywanie umowy po tym, jak wyraźnie zgodziłeś się na rozpoczęcie wykonywania umowy przed upływem terminu do odstąpienia, potwierdziłeś, że wiesz, iż wraz z rozpoczęciem wykonywania umowy tracisz prawo odstąpienia, a my przekazaliśmy ci potwierdzenie zawarcia umowy.",
        services:
          "W przypadku umowy o świadczenie usług prawo odstąpienia od umowy wygasa zgodnie z § 356 ust. 4 BGB, jeżeli w pełni wykonaliśmy usługę, a jej wykonywanie rozpoczęliśmy dopiero po tym, jak wyraziłeś na to wyraźną zgodę i jednocześnie potwierdziłeś, że wiesz, iż twoje prawo odstąpienia wygasa z chwilą pełnego wykonania umowy przez nas.",
        credits:
          "Jeżeli twoje prawo odstąpienia nie wygasło na podstawie tych przepisów, w odniesieniu do kredytów obowiązują następujące zasady: cenę przypadającą na niewykorzystane kredyty z umowy, od której odstąpiono, zwracamy w całości, a kredyty te z chwilą odstąpienia są usuwane z twojego konta. Za kredyty już wykorzystane naliczamy, w zakresie dozwolonym przez prawo, kwotę proporcjonalną według stosunku kredytów wykorzystanych do kredytów nabytych w ramach umowy. Odstąpienie od subskrypcji kończy również subskrypcję.",
      },
      form: {
        title: "Wzór formularza odstąpienia od umowy",
        intro:
          "(Jeśli chcesz odstąpić od umowy, wypełnij ten formularz i odeślij go do nas.)",
        recipient: "Adresat: {{operator}}, {{address}}, e-mail: {{email}}",
        statement:
          "Ja/My (*) niniejszym odstępuję/odstępujemy (*) od zawartej przeze mnie/przez nas (*) umowy o dostarczanie następujących treści cyfrowych (*)/o świadczenie następującej usługi (*):",
        orderedOn: "Data zamówienia (*)/data otrzymania (*)",
        name: "Imię i nazwisko konsumenta(-ów)",
        address: "Adres konsumenta(-ów)",
        signature:
          "Podpis konsumenta(-ów) (tylko jeżeli formularz jest przesyłany w wersji papierowej)",
        date: "Data",
        footnote: "(*) Niepotrzebne skreślić.",
        accountHint:
          "Abyśmy mogli szybko przypisać twój zakup, podaj adres e-mail swojego konta. Nie jest to warunek skutecznego odstąpienia od umowy.",
      },
    },
    userAccounts: {
      title: "Konta użytkowników",
      creation: {
        title: "Tworzenie konta",
        content:
          "Musisz podać dokładne informacje podczas tworzenia konta. Jesteś odpowiedzialny za bezpieczeństwo swoich danych logowania.",
      },
      responsibilities: {
        title: "Obowiązki użytkownika",
        content:
          "Odpowiadasz za działania na swoim koncie, jeśli ponosisz za nie winę, na przykład gdy udostępniłeś dane logowania lub nie zabezpieczyłeś ich należycie. Nie możesz udostępniać konta innym osobom.",
      },
    },
    userContent: {
      title: "Treści użytkownika",
      ownership: {
        title: "Własność treści",
        content:
          "Zachowujesz wszystkie prawa do swoich rozmów i danych. Twoje prywatne foldery są dostępne tylko dla Ciebie.",
      },
      guidelines: {
        title: "Wytyczne dotyczące treści",
        intro:
          "Chociaż zapewniamy niescenzurowany dostęp do AI, nie możesz korzystać z usługi, aby:",
        items: {
          item1: "Angażować się w nielegalne działania",
          item2: "Nękać, grozić lub krzywdzić innych",
          item3: "Naruszać praw własności intelektualnej",
          item4: "Próbować hakować lub kompromitować platformę",
        },
      },
    },
    illegalUse: {
      title: "Nielegalne użycie i prawdziwe osoby",
      stance:
        "Nie dodajemy własnych filtrów treści ani warstw odmów. Sam decydujesz, o co pytasz, co czytasz i co tworzysz, z zachowaniem zasad dotyczących wieku z sekcji Minimalny wiek i osoby niepełnoletnie. Treści obraźliwe, prowokacyjne lub kontrowersyjne, ale legalne, są dozwolone. Odpowiadasz za to, co generujesz, i za to, co z tym robisz, w szczególności gdy to publikujesz.",
      intro:
        "Niektóre sposoby użycia są nielegalne bez względu na to, jak zachowuje się model. W {{appName}} są zabronione:",
      items: {
        csam: "Seksualne przedstawienia małoletnich w jakiejkolwiek formie, także rysowane, fikcyjne lub wygenerowane przez AI.",
        intimate:
          "Intymne lub seksualne obrazy, wideo lub nagrania audio prawdziwej, możliwej do zidentyfikowania osoby bez jej zgody, w tym deepfake'i.",
        deepfakes:
          "Deepfake'i lub klony głosu prawdziwych osób przedstawiane jako autentyczne w celu wprowadzenia w błąd, zniesławienia, nękania lub szantażu.",
        impersonation:
          "Podszywanie się pod prawdziwe osoby, firmy lub organy władzy w celu oszustwa, phishingu lub innego wprowadzenia w błąd.",
        otherLaw:
          "Każde inne użycie, które narusza prawo obowiązujące Ciebie lub nas, na przykład nawoływanie do przemocy.",
      },
      labelling:
        "Jeśli publikujesz realistyczne obrazy, wideo lub nagrania audio prawdziwych osób, miejsc lub wydarzeń, wygenerowane lub zmienione przez AI, oznacz je jako wygenerowane przez AI tam, gdzie wymaga tego prawo (na przykład zgodnie z art. 50 unijnego aktu w sprawie sztucznej inteligencji).",
      enforcement:
        "Jeśli dowiemy się o takim użyciu, możemy usunąć treść i zamknąć konto bez uprzedzenia. Tam, gdzie wymaga tego prawo, w szczególności w przypadku materiałów przedstawiających seksualne wykorzystywanie dzieci, zgłaszamy to organom ścigania.",
    },
    aiOutput: {
      title: "Treści generowane przez AI",
      ownership:
        "Nie rościmy sobie praw do tekstów, obrazów, wideo, dźwięku ani innych treści, które generujesz w {{appName}}. Wszelkie prawa, jakie istnieją do tych treści, należą do Ciebie.",
      licenses:
        "Treści tworzą modele podmiotów trzecich. Oprócz niniejszego regulaminu obowiązują licencja danego modelu i warunki jego dostawcy. Niektóre modele dopuszczają tylko użytek niekomercyjny albo ograniczają niektóre zastosowania. Takie modele oznaczamy w aplikacji.",
      copyright:
        "Treści wygenerowane przez AI mogą nie podlegać ochronie prawa autorskiego i mogą przypominać istniejące utwory lub treści wygenerowane dla innych użytkowników. Przed wykorzystaniem treści, zwłaszcza w celach komercyjnych, odpowiadasz za sprawdzenie licencji używanego modelu.",
    },
    providerPolicies: {
      title: "Zasady dostawców modeli",
      compliance:
        "Korzystając z modeli podmiotów trzecich, na czacie lub przez API, musisz przestrzegać także zasad korzystania ustalonych przez dostawcę danego modelu (na przykład Anthropic, OpenAI lub Google).",
      training:
        "Nie wolno Ci wykorzystywać wygenerowanych treści do tworzenia ani trenowania modeli konkurencyjnych wobec tych dostawców.",
    },
    intellectualProperty: {
      title: "Własność intelektualna",
      content:
        "Platforma {{appName}}, w tym jej projekt, funkcje i kod, jest chroniona przepisami o własności intelektualnej.",
    },
    limitation: {
      title: "Ograniczenie odpowiedzialności",
      content:
        "Odpowiadamy bez ograniczeń za winę umyślną i rażące niedbalstwo, za szkody na życiu, ciele lub zdrowiu, na podstawie niemieckiej ustawy o odpowiedzialności za produkt (Produkthaftungsgesetz), w przypadku wad podstępnie zatajonych oraz w zakresie udzielonej przez nas gwarancji. W przypadku lekkiego niedbalstwa odpowiadamy tylko za naruszenie istotnych obowiązków umownych. Są to obowiązki, których wykonanie w ogóle umożliwia prawidłową realizację umowy i na których dotrzymanie możesz regularnie liczyć. W takim przypadku nasza odpowiedzialność jest ograniczona do szkody przewidywalnej w chwili zawarcia umowy i typowej dla tego rodzaju umowy. Poza tym nie odpowiadamy za lekkie niedbalstwo. Zasady te dotyczą także naszych przedstawicieli ustawowych i osób, którymi posługujemy się przy wykonywaniu umowy. Ustawowe prawa z tytułu wad pozostają w mocy. Do przedsiębiorców stosuje się także postanowienia poniżej.",
      businessTitle:
        "Odpowiedzialność i roszczenia z tytułu wad w umowach z przedsiębiorcami",
      businessLiability:
        "Powyższe zasady odpowiedzialności stosuje się również wobec przedsiębiorców w rozumieniu § 14 niemieckiego kodeksu cywilnego (BGB). Za lekkie niedbalstwo odpowiadamy wyłącznie w razie naruszenia istotnych obowiązków umownych i tylko w granicach szkody typowej dla danej umowy oraz przewidywalnej w chwili jej zawarcia. Nadal odpowiadamy bez ograniczeń w przypadkach wskazanych powyżej.",
      businessWarranty:
        "Roszczenia przedsiębiorcy z tytułu wad przedawniają się po roku od dnia, w którym zgodnie z ustawą rozpoczyna się bieg przedawnienia. Skrócony termin nie obejmuje wad podstępnie zatajonych, udzielonych przez nas gwarancji ani roszczeń odszkodowawczych w przypadkach nieograniczonej odpowiedzialności wskazanych powyżej. Nadal obowiązują dłuższe terminy przewidziane przez bezwzględnie obowiązujące przepisy.",
    },
    indemnification: {
      title: "Zwolnienie z roszczeń osób trzecich",
      content:
        "Jeśli osoba trzecia wystąpi przeciwko nam z roszczeniem, ponieważ z własnej winy naruszyłeś niniejsze warunki lub obowiązujące prawo, na przykład przez opublikowane przez Ciebie treści, zwalniasz nas z tego roszczenia. Obejmuje to także uzasadnione koszty naszej obrony prawnej.",
    },
    termination: {
      title: "Rozwiązanie umowy",
      content:
        "Jeśli naruszysz niniejsze warunki, możemy tymczasowo zablokować Twoje konto lub z ważnego powodu wypowiedzieć umowę bez zachowania okresu wypowiedzenia. Przy mniej poważnych naruszeniach najpierw wysyłamy Ci ostrzeżenie. Możesz w każdej chwili usunąć swoje konto w ustawieniach. Twoje ustawowe prawa pozostają nienaruszone.",
    },
    changes: {
      title: "Zmiany warunków",
      content:
        "Możemy zmieniać niniejsze Warunki korzystania z usługi na przyszłość. Zmiany obowiązują w umowach, które już z nami zawarłeś, tylko wtedy, gdy je zaakceptujesz. Do tego czasu do tych umów stosuje się dotychczasowe warunki.",
    },
    governingLaw: {
      title: "Prawo właściwe",
      content:
        "Niniejsze Warunki korzystania z usługi podlegają prawu Republiki Federalnej Niemiec. Jeśli jesteś konsumentem, ten wybór prawa nie pozbawia Cię ochrony, jaką dają bezwzględnie obowiązujące przepisy prawa państwa, w którym masz miejsce zwykłego pobytu. Jeśli jesteś kupcem w rozumieniu niemieckiego prawa handlowego (Kaufmann), osobą prawną prawa publicznego lub publicznoprawnym funduszem specjalnym, sądem właściwym dla wszystkich sporów wynikających z tych warunków jest sąd właściwy dla siedziby usługodawcy w Simbach am Inn w Niemczech. W pozostałych przypadkach obowiązuje właściwość ustawowa.",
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
