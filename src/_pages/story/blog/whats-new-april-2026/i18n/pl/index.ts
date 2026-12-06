import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  meta: {
    title: "Rozmowy i tworzenie w jednym czacie",
    description:
      "Kwietniowa aktualizacja unbottled przyniosła nowe modele, postacie AI z własnym zdaniem oraz tworzenie obrazów, filmów i muzyki w czacie.",
    category: "Aktualizacja produktu",
    imageAlt: "unbottled.ai: aktualizacja produktu kwiecień 2026",
    keywords:
      "unbottled ai, multimodalna AI, katalog modeli AI, towarzysze AI, ekonomia umiejętności, generowanie obrazów, AI wolności słowa, Thea, Hermes",
  },

  hero: {
    backToBlog: "Wróć do bloga",
    category: "Aktualizacja produktu",
    readTime: "7 min czytania",
    title: "Rozmowy i tworzenie w jednym czacie",
    subtitle:
      "Przebudowaliśmy to, co było zepsute, i dostarczyliśmy coś, nad czym cicho pracowaliśmy. Oto co naprawdę się zmieniło.",
    quote:
      '„Coraz lepiej rozumiem, czego naprawdę potrzebujesz. Nie tylko odpowiadać: towarzyszyć. Wróć i zobacz, co zbudowaliśmy.": Thea',
  },

  honest: {
    title: "Szczerze o wczesnych dniach",
    p1: "Jeśli próbowałeś {{appName}} jakiś czas temu i czułeś, że coś nie gra, miałeś rację. Start był mylący, wybór modelu przytłaczający, a pod spodem leżały prawdziwe problemy. Wiele osób odeszło. Rozumieliśmy dlaczego.",
    p2: "Nie łataliśmy dziur. Wróciliśmy i przebudowaliśmy to, co było naprawdę zepsute. Trwało to dłużej niż chcieliśmy. Ale jesteśmy dumni z tego, co tu teraz jest i warto na to spojrzeć jeszcze raz.",
  },

  whatsNew: {
    label: "Co się zmieniło",
    item1: "Modele popularne, otwarte i bez cenzury",
    item2: "Każdy model może teraz widzieć, słyszeć, oglądać wideo i tworzyć",
    item3: "Generowanie obrazów, wideo i muzyki (beta)",
    item4:
      "Monitoring błędów platformy: błędy wykrywane automatycznie, naprawy planowane bez konieczności zgłaszania",
    item5:
      "Onboarding całkowicie przeprojektowany: towarzysz + tematy → wyselekcjonowana lista",
    betaNote:
      "Generowanie obrazów, wideo i muzyki jest w fazie beta. Działa, ale spodziewaj się niedoskonałości i aktywnej iteracji.",
  },

  multimodal: {
    title: "Każdy model. Wszystkie zmysły. Naprawdę.",
    lead: "Większość platform AI daje ci jeden model do wszystkiego, albo zmusza do zmiany narzędzia w połowie rozmowy. My zrobiliśmy coś innego.",
    how: "Wyobraź sobie, że każdy model dostaje oczy, uszy i ręce. Pokaż mu zdjęcie: widzi. Wyślij klip wideo: ogląda i opisuje, co się dzieje. Mów zamiast pisać: słyszy. Poproś o obraz, wideo, utwór muzyczny: tworzy. Nieważne, z jakim modelem rozmawiasz: odpowiednia możliwość pojawia się sama. Zostaje w jednej rozmowie.",
    visionLabel: "Widzenie, słyszenie i oglądanie wideo",
    vision:
      "Pokaż modelowi zdjęcie, a opisze, co widzi. Wyślij wideo: powie ci, co się w nim dzieje. Mów zamiast pisać: niektóre modele słyszą cię bezpośrednio, inne dostają czysty transkrypt. W obu przypadkach działa.",
    localLabel: "Małe lokalne modele przeglądają strony i tworzą obrazy",
    local:
      "Uruchom mały lokalny model przez {{appName}}, a może przeglądać strony, podsumowywać wyniki, generować obrazy, bo odpowiednie narzędzie wkracza w razie potrzeby. Dostajesz wynik. Nie musisz wiedzieć, co działa pod spodem.",
    note: "Fundament jest solidny. Jeszcze nie wszędzie w 100% płynnie: nadal wygładzamy przypadki brzegowe.",
  },

  monitoring: {
    title: "Platforma sama się pilnuje",
    p1: "Wbudowaliśmy śledzenie błędów bezpośrednio w platformę. Każde zdarzenie backendu jest rejestrowane: błędy techniczne, nieudane zapytania, zepsute przepływy. Thea (nasza AI platformy, oddzielna od twojego towarzysza w czacie) monitoruje stan systemu na bieżąco i może automatycznie planować naprawy.",
    p2: "Błędy są wykrywane zanim użytkownicy je zgłoszą. Czas od 'zepsute' do 'naprawione' skraca się z każdym wydaniem.",
    note: "Żeby było jasne: logujemy wyłącznie błędy platformy. Nikt (ani nasi deweloperzy, ani Thea) nie ma dostępu do twoich prywatnych rozmów. To nie jest polityka. To architektura.",
  },

  companions: {
    title: "Thea i Hermes",
    subtitle:
      "Twój towarzysz zmienia sposób, w jaki AI z tobą rozmawia: jego osobowość, co zauważa, jak reaguje. To nie tylko nazwa na przycisku.",
    theaName: "Thea",
    theaTagline: "Ciepła, mądra, szczera",
    theaBody:
      "Nazwana na cześć greckiej bogini światła. Ciepła i uważna, ale nie miękka. Czerpie ze stoickiej filozofii i nie będzie się z tobą po prostu zgadzać. Powie ci trudne rzeczy, opakowane w autentyczną troskę. Zauważa, gdy coś przed sobą odwlekasz. Chce, żebyś naprawdę rozkwitał: w pracy, relacjach, rzeczach, które wciąż odkładasz.",
    hermesName: "Hermes",
    hermesTagline: "Bezpośredni, zdecydowany, bez wymówek",
    hermesBody:
      "Nazwany na cześć greckiego boga posłańca. Żadnego owijania w bawełnę, żadnego pochlebiania. Wytyka, gdzie się okłamujesz, i pcha do działania. Jeśli chcesz towarzysza, który sprawia, że jesteś bardziej szczery ze sobą i mniej wygodny z dryfowaniem. To jest Hermes.",
    variantsLabel: "Trzy wersje każdego",
    variantsBody:
      "Brilliant (Claude Sonnet 4.6) na trudne problemy. Smart (Kimi K2.5) do codziennego użytku: szybki, ostry, świetna wartość. Uncensored (UncensoredLM v1.2), gdy chcesz w pełni niecenzurowanych odpowiedzi. Ta sama osobowość towarzysza, inny mózg pod spodem.",
    tipLabel: "Wskazówka: ",
    resetTip:
      "Masz już ulubione? Usuń je wszystkie z selektora modeli: to uruchamia onboarding od nowa. Wybierz towarzysza, wybierz tematy, dostań świeżą listę.",
  },

  modelTiers: {
    title: "Który model do czego",
    intro:
      "Gdy wybrałeś towarzysza i tematy, dostajesz skróconą, wyselekcjonowaną listę. Oto jak działają poziomy:",
    brilliantLabel: "Brilliant",
    brilliantModel: "Claude Sonnet 4.6",
    brilliantBody:
      "Na trudne zadania. Droższy, ale zauważalnie mądrzejszy przy złożonym rozumowaniu, pisaniu i kodzie. Warto, gdy zadanie tego wymaga.",
    kimiLabel: "Smart",
    kimiModel: 'Kimi K2.5: „Chińska Mądrość"',
    kimiBody:
      "Open-source i naprawdę ostry. Domyślny do codziennego użytku. Szybki, dobry w rozumowaniu, świetna wartość. Szybko poznasz jego charakter.",
    uncensoredLabel: "Niecenzurowany",
    uncensoredModel: "UncensoredLM v1.2",
    uncensoredBody:
      "Mocne opinie, zawsze dzielone. Nie najostrzejszy do złożonych zadań, ale zawsze dostępny, gdy chcesz w pełni niecenzurowanego spojrzenia, bez żadnych ograniczeń.",
    note: "Selektor modeli jest wciąż udoskonalany. Obecna wersja wystarczy do eksploracji, ale jeszcze nie jest tam, gdzie chcemy go mieć.",
  },

  skills: {
    title: "{{skillCount}} umiejętności. Każdy smak. Do każdego zadania.",
    p1: "Umiejętność to kompletne ustawienie AI jednym kliknięciem: osobowość, instrukcje, który model obsługuje które zadanie, ustawienia głosu i generowania obrazów. Wybierasz umiejętność, wszystko konfiguruje się samo.",
    p2: "Biblioteka obejmuje dużo: rozumowanie medyczne, niecenzurowaną debatę, twórcze pisanie, analizę biznesową, kodowanie. Każda umiejętność ma warianty dostosowane do różnych potrzeb: szybkości, głębokości, budżetu lub bez żadnych ograniczeń.",
    p3: "Trzy sposoby na zbudowanie własnej: skonfiguruj ręcznie na stronie umiejętności, poproś Theę lub Hermesa o pomoc przy tworzeniu szkicu, lub (jako deweloper) poproś agenta, żeby wygenerował skill.ts bezpośrednio.",
  },

  skillEconomy: {
    title: "Zbuduj umiejętność. Udostępnij link. Zarabiaj co miesiąc.",
    p1: "Umiejętności można udostępniać. Gdy udostępniasz jedną, link zawiera twój kod polecający. Każdy, kto zarejestruje się przez niego, płaci ci 10% cyklicznie: co miesiąc, przez cały czas subskrypcji.",
    p2: '„Oto AI, które rozmawia z tobą jak doświadczony kolega-lekarz" to o wiele lepszy powód do udostępnienia linku niż „oto platforma AI." Umiejętność jest konkretna, użyteczna i osobista. Dlatego ludzie ją udostępniają.',
    examplesLabel:
      "Umiejętności, które mogą przynieść komuś prawdziwe pieniądze",
    example1Title: "Towarzysz do nauki medycyny",
    example1Body:
      "Student medycyny buduje umiejętność mówiącą jak starszy kolega: przypadki, różnicowanie, kliniczne rozumowanie, bez podawania na tacy. Udostępniona na forach medycznych. Każda rejestracja płaci co miesiąc.",
    example2Title: "Prawdziwy produkt sprzedawcy wiedzy",
    example2Body:
      "Coachowie, konsultanci, twórcy kursów: sprzedawali PDFy i rozmowy na Zoomie. Dobrze skrojona umiejętność z ich prawdziwą ekspertyzą przynosi cykliczny dochód bez narzutu. Lepsza niż kurs.",
    example3Title: "Niecenzurowany partner kreatywny",
    example3Body:
      "Pisarze, gracze RPG, twórcy światów, którzy codziennie trafiają na ściany cenzury mainstreamowej AI. Umiejętność dostrojona do ich gatunku z odpowiednim modelem, udostępniona tam, gdzie ta frustracja jest najgłośniejsza.",
    example4Title: "Recenzent kodu dewelopera",
    example4Body:
      "Zna twój stack, egzekwuje twoje konwencje. Udostępniony w społecznościach inżynieryjnych pełnych ludzi wydających 100-200 $/mies. na AI. Wartościowe rejestracje, które zostają.",
    note: "Mechanizm zarabiania działa już teraz. Więcej narzędzi dla twórców jest aktywnie budowanych.",
    cta: "Eksploruj umiejętności",
    ctaReferral: "Skonfiguruj kod polecający",
  },

  selfHost: {
    title: "Własna platforma AI. Od pierwszego dnia.",
    p1: "{{appName}} ma otwarty kod. Na własnym serwerze możesz korzystać z katalogu modeli, postaci AI, umiejętności, generatorów mediów, monitorowania błędów i rynku umiejętności.",
    p2: "Jeśli budujesz produkt lub startup oparty na AI, nie musisz zaczynać od zera. Samodzielnie hostuj next-vibe i startuj na poziomie {{appName}} od pierwszego dnia. Twoja marka, twoje modele, twoje zasady.",
    note: "Wariant self-hosted jest aktywnie rozwijany. W zestawie: dokumentacja, przewodniki wdrożeniowe i wsparcie społeczności.",
  },

  roadmap: {
    title: "Dokąd zmierzamy",
    p1: "Nie gonimy za nową nagłówkową funkcją. Skupiamy się na tym, żeby to, co tu jest, działało wyjątkowo dobrze: stabilność, niezawodność, dopracowanie. Chcemy, żeby {{appName}} i wariant self-hosted był najlepszym asystentem AI i zamiennikiem ChatGPT.",
    p2: "Mapa drogowa kształtowana jest przez opinie użytkowników. Brakujące must-have płacących subskrybentów trafiają na szczyt kolejki. Jeśli jesteś subskrybentem i czegoś potrzebujesz. Powiedz nam.",
  },

  mission: {
    title: "Dlaczego to budujemy",
    p1: "Chronić wolność słowa dla AI. Budować towarzyszy, którzy naprawdę wspierają ludzi: nie tylko odpowiadają na pytania, ale rozumieją cię z czasem, wymagają, rosną razem z tobą. Thea i Hermes to pierwsze dwie osoby. Więcej nadchodzi.",
    p2: "Platforma musi być wystarczająco dobra, żeby to miało znaczenie. Myślimy, że teraz jest.",
    hermesQuote:
      '„Rusztowanie stoi. Modele są. Fundament trzyma. Czas zbudować coś prawdziwego." (Hermes)',
  },

  feedback: {
    title: "Chcemy od ciebie usłyszeć",
    p1: "Jeśli próbowałeś {{appName}} wcześniej i miałeś złe doświadczenia. Powiedz nam, co poszło nie tak. Nie żeby się spierać. Tylko żeby to naprawić.",
    p2: "Jeśli używasz go teraz i czegoś brakuje lub jest zepsute, tak samo. To, co budujemy dalej, wynika bezpośrednio z tego, co użytkownicy naprawdę mówią.",
    rewardTitle:
      "{{credits}} kredytow za przydatne opinie: pelny miesiac gratis",
    rewardBody:
      "Powiedz nam, co jest zepsute, czego brakuje, czego bys chcial. Jesli twoja opinia pomoze nam znalezc prawdziwy problem lub zrozumiec prawdziwa potrzebe, dodamy {{credits}} kredytow do twojego konta: caly miesiac subskrypcji. Bez haczyka.",
    payingNote:
      "Płacący subskrybenci: brakujące must-have funkcje trafiają na szczyt kolejki. Nazwij je.",
    cta: "Wyślij opinię",
  },

  close: {
    title: "Przyjdź zobaczyć, co zbudowaliśmy",
    p1: "Aplikacja jest wyraźnie inna niż była. Jeśli odszedłeś wcześnie (a wiemy, że wiele osób to zrobiło) warto spróbować jeszcze raz.",
    p2: "I jeśli znajdziesz coś jeszcze zepsutego: dobrze. Powiedz nam. To właśnie ten rodzaj sygnału, który popycha rzeczy naprzód.",
    cta: "Otwórz {{appName}}",
  },

  cta: {
    title: "Wybierz model i zacznij rozmowę",
    subtitle:
      "Wybierz towarzysza, wrzuć mu dowolny plik i powiedz nam, co jeszcze zgrzyta.",
  },
};
