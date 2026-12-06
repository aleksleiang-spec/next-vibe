import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Zarządzanie serwerem",
  tags: {
    imagePush: "Wysyłka obrazu",
  },
  post: {
    title: "Zbuduj i wyślij obraz",
    titleShort: "Wyślij obraz",
    description:
      "Buduje produkcyjny obraz Docker i dostarcza go do rejestru lub bezpośrednio na serwer przez SSH, dzięki czemu serwer wdrożeniowy tylko go pobiera (lub już go ma) zamiast budować",
    form: {
      title: "Konfiguracja wysyłki obrazu",
      description: "Skonfiguruj nazwę obrazu, tag i docelową platformę",
      submit: "Zbuduj i wyślij",
      runAgain: "Uruchom ponownie",
    },
    fields: {
      image: {
        title: "Obraz",
        description:
          "Rejestr + nazwa obrazu do zbudowania i wysłania. Domyślnie DOCKER_IMAGE_NAME z pliku .env.",
      },
      commit: {
        title: "Commit",
        description:
          "Commit do zbudowania: SHA, tag lub nazwa gałęzi. Domyślnie HEAD bieżącej gałęzi. Wysyłany jest tylko zatwierdzony kod. Niezatwierdzone zmiany w katalogu roboczym nigdy nie trafiają do obrazu.",
      },
      tag: {
        title: "Tag",
        description:
          "Tag obrazu. Domyślnie krótki SHA budowanego commita. Krótki SHA i 'latest' są zawsze tagowane dodatkowo.",
      },
      push: {
        title: "Wyślij",
        description:
          "Wyślij do rejestru (lub prześlij na cel SSH) po zbudowaniu. Wyłącz, aby zbudować tylko lokalnie: bez wysyłki, bez SSH, bez wdrożenia.",
      },
      platform: {
        title: "Platforma",
        description:
          "Docelowa platforma budowania (docker buildx --platform). Musi odpowiadać architekturze serwera wdrożeniowego - zwykle linux/amd64.",
      },
      sshTarget: {
        title: "Cel SSH",
        description:
          "user@host do przesłania zbudowanego obrazu bezpośrednio przez SSH zamiast do rejestru (np. root@203.0.113.5) - domyślnie SSH_SERVER, jeśli ustawiony. Najpierw próbuje klucza z SSH_SERVER_KEY, potem hasła z SSH_SERVER_PWD; bez obu używa Twojego własnego klucza/konfiguracji SSH. Zostaw puste, aby zamiast tego wysłać do rejestru.",
      },
      secondary: {
        title: "Zaktualizuj też Server 2",
        description:
          "Gdy Server 1 działa i jest zdrowy, zaktualizuj też drugi węzeł HA (SSH_SERVER2): wczytaj obraz pod SSH_SERVER2_IMAGE_TAG (nigdy :latest), skopiuj .env z Servera 1, uruchom ponownie, sprawdź zdrowie, w razie błędu cofnij automatycznie. Caddy na każdej maszynie w tym czasie obsługuje ruch z drugiej, więc nikt nie zauważy przerwy. Pomijane, gdy brak SSH_SERVER2 albo podano --sshTarget.",
      },
      primary: {
        title: "Wdróż Server 1",
        description:
          "Domyślnie włączone. Wyłączone = Server 1 leży albo jest odcięty po failoverze: obraz idzie z tej maszyny prosto na Server 2 (SSH_SERVER2) i aktualizowany jest tylko ten węzeł, z jego własnym .env i nadpisaniami z failoveru. Wolne (upload z domu, bez przekazu serwer-serwer).",
      },
      drain: {
        title: "Opróżnij przed restartem",
        description:
          "Domyślnie włączone (oba węzły HA). Każdy węzeł najpierw wychodzi z rotacji (Caddy kieruje nowe żądania do drugiego węzła, DNS go usuwa), kończy trwające strumienie AI i zadania, przekazuje klientów WebSocket i dopiero wtedy dostaje nowy obraz. Najpierw Server 1, potem Server 1 przejmuje ruch z powrotem, a Server 2 się opróżnia. Wyłączone = restart od razu, bez czekania (stare zachowanie).",
      },
      drainStall: {
        title: "Limit bezczynności przy opróżnianiu (sekundy)",
        description:
          "Węzeł czeka, dopóki trwająca praca robi postępy (tokeny AI, kroki, strumieniowane odpowiedzi). Praca, która milczy tak długo, uznawana jest za zawieszoną: wdrożenie tego węzła od razu się przerywa, podaje ID zawieszonych zadań i zostawia działającą aplikację.",
      },
      drainMaxWait: {
        title: "Górny limit opróżniania (sekundy)",
        description:
          "Zabezpieczenie: najdłuższy czas, przez jaki węzeł czeka na pracę, która wciąż robi postępy. Po nim wdrożenie tego węzła się przerywa, a działająca aplikacja zostaje.",
      },
      cleanup: {
        title: "Sprzątanie lokalne",
        description:
          "Domyślnie włączone. Po udanym wysłaniu obrazu lokalnie zostają tylko właśnie zbudowany i załadowany obraz oraz obrazy używane przez kontenery. Pozostałe lokalne tagi ghcr.io/techfreaque/next-vibe-app są usuwane. Starsze eksporty commitów wraz z plikami znaczników trafiają do .tmp/todelete/image-build/. Docker usuwa cache buildów nieużywany od 24 godzin i dąży do 30 GB. Gdy na dysku Dockera jest mniej niż 40 GB wolnego miejsca, sprzątanie rusza jeszcze przed buildem. Za serwery produkcyjne odpowiada remoteCleanup.",
      },
      remoteCleanup: {
        title: "Sprzątanie serwerów produkcyjnych",
        description:
          "Domyślnie włączone. Gdy node się wdroży i przejdzie health check, na tym serwerze zostaje tylko: obraz używany przez dowolny kontener, jego tagi rollback (Server 1 :latest, :rollback, :prod-current-good; Server 2 :unbottled, :unbottled-rollback, :unbottled-prev oraz :latest współhostowanej strony) i 3 najnowsze buildy ghcr.io/techfreaque/next-vibe-app. Starsze tagi usuwa zwykłe docker rmi (nigdy -f, Docker odmawia dla używanych obrazów), potem znikają osierocone obrazy. Przed każdym ładowaniem ta sama retencja rusza poniżej 30 GB wolnego miejsca. Tylko skonfigurowane serwery HA, nigdy jawny --sshTarget. Wyłączone = tylko ostrzeżenie.",
      },
      skipCheck: {
        title: "Pomiń bramkę bezpieczeństwa",
        description:
          "Jawna furtka pozwalająca ominąć bramkę przed buildem (weryfikacja vibe gen i pełny vibe check). Wymaga niepustego powodu, który trafia do logów. Nie zapisuje znacznika .checked.",
      },
      checkOnly: {
        title: "Tylko sprawdzenie",
        description:
          "Eksportuje commit, uruchamia bramkę przed buildem (vibe gen i pełny vibe check), zapisuje znacznik .checked po zaliczeniu i kończy przed budowaniem oraz wysyłką obrazu Docker.",
      },
      success: {
        title: "Sukces",
      },
      output: {
        title: "Wynik",
      },
      resolvedImage: {
        title: "Obraz",
      },
      tags: {
        title: "Wysłane tagi",
      },
      duration: {
        title: "Czas trwania (ms)",
      },
    },
    errors: {
      validation: {
        title: "Walidacja nie powiodła się",
        description: "Podano nieprawidłowe parametry wysyłki obrazu",
      },
      network: {
        title: "Błąd sieci",
        description:
          "Połączenie sieciowe nie powiodło się podczas wysyłki obrazu",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Musisz być zalogowany, aby zbudować i wysłać obraz",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do budowania i wysyłania obrazu",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Nie znaleziono zasobów wysyłki obrazu",
      },
      server: {
        title: "Błąd serwera",
        description: "Budowanie lub wysyłka obrazu Docker nie powiodła się",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Podczas wysyłki obrazu wystąpił nieznany błąd",
      },
      conflict: {
        title: "Konflikt",
        description: "Wykryto konflikt wysyłki obrazu",
      },
      unsavedChanges: {
        title: "Nieznany błąd",
        description: "Podczas wysyłki obrazu wystąpił nieznany błąd",
      },
    },
    success: {
      title: "Obraz wysłany",
      description: "Obraz Docker zbudowany i wysłany pomyślnie",
    },
    repository: {
      messages: {
        buildStart: "🐳 Budowanie {{image}}:{{tag}} ...",
        buildSuccess: "✅ Zbudowano {{refs}} (nie wysłano)",
        pushSuccess: "🚀 Wysłano {{refs}}",
        buildMemoryExceeded:
          "Przerwano budowanie po osiągnięciu limitu pamięci {{gb}} GB.",
        buildExitCode: "docker buildx zakończył się kodem {{code}}",
        buildKilled: "docker buildx został zabity sygnałem {{signal}}",
        dockerBuildFailed:
          "Budowanie obrazu Docker nie powiodło się: {{error}}",
        commitResolveFailed: "Nie udało się ustalić commita '{{ref}}'",
        commitResolveFailedDetail:
          "Nie udało się ustalić commita '{{ref}}': {{error}}",
        commitResolved: "📌 Budowanie commita {{sha}} ({{ref}}): {{subject}}",
        dirtyTreeWarning:
          "⚠️ Katalog roboczy ma {{count}} niezatwierdzonych zmian. NIE trafiają do obrazu. Budowany jest tylko commit {{sha}}.",
        deployedShaRecorded: "📝 Zapisano wdrożony commit {{sha}} w {{path}}",
        deployedShaRecordFailed:
          "Wdrożenie się udało, ale zapis {{path}} nie powiódł się: {{error}}",
        exportStart: "📦 Eksport commita {{sha}} do {{dir}} ...",
        exportReused: "📦 Używam wyeksportowanego drzewa {{sha}} w {{dir}}",
        exportFailed: "Eksport commita {{sha}} nie powiódł się: {{error}}",
        sshTransferStart: "📡 Przesyłanie {{refs}} do {{target}} przez ssh ...",
        sshTransferSuccess: "🚀 Przesłano {{refs}} do {{target}} przez ssh",
        sshTransferFailed:
          "Przesyłanie ssh do {{target}} nie powiodło się: {{error}}",
        scriptSynced:
          "📜 Zsynchronizowano {{script}} na {{target}} z commita {{sha}}",
        scriptSyncFailed:
          "Synchronizacja {{script}} na {{target}} nie powiodła się, deploy przerwany: {{error}}",
        scriptMissing: "Brak {{path}} w commicie {{sha}}",
        scriptSyntaxInvalid:
          "bash -n odrzucił {{path}} z commita {{sha}}. Działający skrypt nietknięty.",
        pgGuardFailed:
          "Strażnik Postgresa na {{target}} zatrzymał wdrożenie, nic nie zmieniono: {{error}}",
        pgGuardMissing: "Brak {{path}} w tym checkoucie",
        pgGuardPassed: "🛡️ Strażnik Postgresa na {{target}}: OK",
        scriptRemoteExit: "Polecenie zdalne zakończyło się kodem {{code}}",
        secondaryStart:
          "🔁 Server 1 działa. Aktualizuję Server 2 ({{target}}) ...",
        secondarySuccess:
          "🚀 Wdrożono {{refs}} na {{target}} i Server 2 ({{secondary}})",
        secondaryOnlyMissing:
          "--primary=false aktualizuje tylko Server 2, ale SSH_SERVER2 nie jest ustawiony",
        secondaryOnlySuccess:
          "🚀 Server 1 pominięty. Wdrożono {{refs}} na Server 2 ({{secondary}})",
        secondaryOnlyFailed:
          "Aktualizacja samego Servera 2 ({{secondary}}) nie powiodła się: {{error}}. Server 2 zachował lub przywrócił poprzedni obraz.",
        secondaryFailed:
          "Server 1 ({{target}}) działa NA ŻYWO z nowym obrazem, ale aktualizacja Servera 2 ({{secondary}}) nie powiodła się: {{error}}. Server 2 zachował lub przywrócił poprzedni obraz.",
        drainStart:
          "🚰 Opróżniam {{node}}: nowy ruch idzie do drugiego węzła. Trwająca praca AI może się dokończyć, dopóki robi postępy (zawieszona po {{stall}}s ciszy, limit {{maxWait}}s)",
        drainSwap:
          "🔀 {{from}} działa na nowym obrazie i przejmuje ruch z powrotem. Opróżniam {{to}} (zawieszona po {{stall}}s ciszy, limit {{maxWait}}s)",
        drainUndrained: "{{node}} wrócił do rotacji na poprzednim obrazie",
        drainLeftDrained:
          "{{node}} zostaje OPRÓŻNIONY (poza rotacją, drugi węzeł obsługuje cały ruch): {{error}}. Napraw to, potem na obu maszynach: bash scripts/ha-node-drain.sh edge-off {{node}}",
        deployScriptFailed:
          "Skrypt wdrożenia na {{target}} nie powiódł się: {{error}}",
        secondaryOnlyMixedBuild:
          "Stan rotacji Servera 2 bez zmian: Server 1 serwuje build {{primary}}, a Server 2 działa teraz na {{secondary}}. Wdróż ten commit na Server 1 albo uruchom na obu maszynach: bash scripts/ha-node-drain.sh edge-off s2",
        secondaryOnlyPrimaryUnreachable:
          "Server 1 ({{target}}) jest nieosiągalny: Server 2 wrócił do rotacji tylko na własnej maszynie. Gdy Server 1 znowu działa, uruchom tam: bash scripts/ha-node-drain.sh edge-off s2",
        drainPreflightFailed:
          "Wstępna kontrola drainu na {{target}} odrzuciła wdrożenie, nic nie zmieniono: {{error}}",
        drainScriptMissing:
          "Brak scripts/ha-node-drain.sh w commicie {{sha}}: wdrożenie bez drainu",
        drainStepFailed:
          "ha-node-drain.sh {{step}} na {{target}} nie powiódł się: {{error}}",
        envSyncFailed:
          "Kopiowanie .env z Servera 1 na Server 2 nie powiodło się: {{error}}",
        cleanupSkippedImage:
          "🧹 Lokalne sprzątanie pominięte: {{image}} to nie {{allowed}}",
        cleanupListFailed:
          "Lokalne sprzątanie pominięte, nie można wylistować obrazów {{image}}: {{error}}",
        cleanupCurrentMissing:
          "Pominięto sprzątanie lokalnych obrazów, bo na liście brakuje właśnie załadowanego obrazu {{image}}.",
        cleanupTagFailed: "Nie można usunąć lokalnego {{ref}}: {{error}}",
        cleanupTagsRemoved:
          "🧹 Usunięte lokalne odwołania do {{image}} ({{count}}): {{tags}}",
        cleanupCachePruned:
          "🧹 Usunięto cache buildów Dockera nieużywany od {{hours}} godz. (odzyskano {{reclaimed}})",
        cleanupCacheCapped:
          "🧹 Wyczyszczono cache buildów Dockera. Cel to {{size}} GB, odzyskano {{reclaimed}}.",
        cleanupCacheFailed:
          "Czyszczenie cache buildów Dockera nie powiodło się: {{error}}",
        cleanupExportsParked:
          "🧹 Usunięto {{count}} starych eksportów buildów w {{dir}}",
        cleanupExportFailed:
          "Przeniesienie starego eksportu commita {{dir}} nie powiodło się: {{error}}",
        diskLow:
          "⚠️ Tylko {{free}} GB wolne na {{path}} (minimum {{min}} GB). Sprzątam stare lokalne obrazy i cache buildów przed buildem ...",
        diskLowNoCleanup:
          "⚠️ Tylko {{free}} GB wolne na {{path}} (minimum {{min}} GB). Sprzątanie wyłączone, nic nie usunięto. Build może zapełnić dysk.",
        diskAfterPrune: "💽 {{free}} GB wolne na {{path}} po sprzątaniu",
        diskCheckFailed:
          "Nie można odczytać wolnego miejsca na {{path}}: {{error}}",
        remoteDiskOk: "💽 {{target}}: {{free}} GB wolnego przed ładowaniem",
        remoteDiskLow:
          "⚠️ {{target}}: tylko {{free}} GB wolnego (minimum {{min}} GB). Usuwam stare obrazy przed ładowaniem ...",
        remoteDiskLowNoCleanup:
          "⚠️ {{target}}: tylko {{free}} GB wolnego (minimum {{min}} GB). remoteCleanup wyłączone, nic nie usunięto. Ładowanie może zapełnić dysk.",
        remoteDiskAfter: "💽 {{target}}: {{free}} GB wolnego po retencji",
        remoteListFailed:
          "Retencja obrazów na {{target}} pominięta, nic nie usunięto: {{error}}",
        remoteTagFailed: "{{target}}: nie udało się usunąć {{ref}}: {{error}}",
        remoteRetained:
          "🧹 {{target}}: usunięto {{count}} starych refów, zostaje {{keep}} najnowszych buildów, tagi rollback i używane obrazy: {{tags}}. Osierocone: {{pruned}}",
        gateSkipped:
          "⚠️ Bramka bezpieczeństwa wdrożenia POMINIĘTA dla commita {{sha}} (--skipCheck): {{reason}}",
        gateCached:
          "✅ Bramka bezpieczeństwa już zaliczona dla commita {{sha}} (znacznik cache: {{marker}})",
        gateGenStart:
          "🔍 Sprawdzam aktualność wygenerowanych plików w commicie {{sha}} ...",
        gateGenPassed: "✅ Wygenerowane pliki są aktualne dla commita {{sha}}",
        gateGenFailed:
          "Wdrożenie zablokowane: vibe gen nie powiódł się dla commita {{sha}}: {{error}}",
        gateGenStale:
          "Wdrożenie zablokowane: wygenerowane pliki w commicie {{sha}} są nieaktualne ({{count}} zmienionych plików): {{files}}",
        gateCheckStart:
          "🔍 Uruchamiam pełny vibe check w wyeksportowanym commicie {{sha}} ...",
        gateCheckPassed: "✅ Pełny vibe check zaliczony dla commita {{sha}}",
        gateCheckFailed:
          "Wdrożenie zablokowane: vibe check nie przeszedł dla commita {{sha}}: {{error}}",
        gateCheckIncomplete:
          "Wdrożenie zablokowane: vibe check nie ukończył się dla commita {{sha}}: {{error}}",
        gateSetupFailed:
          "Wdrożenie zablokowane: nie udało się przygotować commita {{sha}} do bramki bezpieczeństwa: {{error}}",
        gateCleanupWarn:
          "⚠️ Ostrzeżenie podczas sprzątania po bramce w {{dir}}: {{error}}",
        gateMarkerWarn:
          "⚠️ Bramka bezpieczeństwa zaliczona dla {{sha}}, ale zapis znacznika {{path}} nie powiódł się: {{error}}",
        gatePassed: "✅ Bramka bezpieczeństwa zaliczona dla commita {{sha}}",
        checkOnlySuccess:
          "✅ Bramka bezpieczeństwa ({{status}}) dla commita {{sha}} (build i wysyłka Docker pominięte przez --checkOnly)",
      },
    },
  },
};
