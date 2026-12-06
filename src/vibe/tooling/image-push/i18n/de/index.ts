import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Server-Management",
  tags: {
    imagePush: "Image Push",
  },
  post: {
    title: "Image bauen & pushen",
    titleShort: "Image pushen",
    description:
      "Baut das Produktions-Docker-Image und liefert es an die Registry oder direkt per SSH an einen Server aus, damit der Deploy-Server es nur noch zieht (oder schon hat) statt selbst zu bauen",
    form: {
      title: "Image-Push-Konfiguration",
      description: "Image-Name, Tag und Zielplattform konfigurieren",
      submit: "Bauen & Pushen",
      runAgain: "Erneut ausführen",
    },
    fields: {
      image: {
        title: "Image",
        description:
          "Registry + Image-Name zum Bauen und Pushen. Standard: DOCKER_IMAGE_NAME aus deiner .env.",
      },
      commit: {
        title: "Commit",
        description:
          "Zu bauender Commit: SHA, Tag oder Branch-Name. Standard ist HEAD des aktuellen Branches. Ausgeliefert wird nur committeter Code. Uncommittete Änderungen im Arbeitsverzeichnis landen nie im Image.",
      },
      tag: {
        title: "Tag",
        description:
          "Image-Tag. Standard ist der kurze SHA des gebauten Commits. Kurz-SHA und 'latest' werden immer zusätzlich getaggt.",
      },
      push: {
        title: "Pushen",
        description:
          "Nach dem Bauen in die Registry pushen (bzw. per SSH übertragen). Deaktivieren für einen rein lokalen Build: kein Push, keine SSH-Übertragung, kein Deploy.",
      },
      platform: {
        title: "Plattform",
        description:
          "Zielplattform für den Build (docker buildx --platform). Muss zur Architektur des Deploy-Servers passen - meist linux/amd64.",
      },
      sshTarget: {
        title: "SSH-Ziel",
        description:
          "user@host, um das gebaute Image direkt per SSH statt über eine Registry zu übertragen (z.B. root@203.0.113.5) - standardmäßig SSH_SERVER, falls gesetzt. Probiert zuerst den Schlüssel aus SSH_SERVER_KEY, danach SSH_SERVER_PWD als Passwort-Fallback; ohne beides gilt dein eigener SSH-Schlüssel bzw. deine SSH-Konfiguration. Leer lassen, um stattdessen in die Registry zu pushen.",
      },
      secondary: {
        title: "Server 2 mitrollen",
        description:
          "Sobald Server 1 live und gesund ist, auch den zweiten HA-Knoten (SSH_SERVER2) aktualisieren: Image unter SSH_SERVER2_IMAGE_TAG laden (nie :latest), .env von Server 1 übernehmen, neu starten, Health-Check, automatischer Rollback. Caddy auf jeder Box bedient solange von der anderen Box aus, also merkt niemand eine Lücke. Ignoriert, wenn SSH_SERVER2 fehlt oder --sshTarget gesetzt ist.",
      },
      primary: {
        title: "Server 1 deployen",
        description:
          "Standard an. Aus = Server 1 ist down oder nach einem Failover abgeschottet: Image direkt von diesem Rechner auf Server 2 (SSH_SERVER2) übertragen und nur diesen Knoten ausrollen, mit seiner eigenen .env und den Failover-Overrides. Langsam (Heim-Upload, kein Box-zu-Box-Relay).",
      },
      drain: {
        title: "Vor dem Neustart leeren",
        description:
          "Standard an (beide HA-Knoten). Jeder Knoten verlässt zuerst die Rotation (Caddy schickt neue Anfragen an die Gegenstelle, DNS nimmt ihn heraus), beendet seine laufenden KI-Streams und Tasks, übergibt seine WebSocket-Clients und bekommt erst dann das neue Image. Erst Server 1, dann übernimmt Server 1 den Verkehr wieder und Server 2 leert sich. Aus = sofortiger Neustart ohne Warten (altes Verhalten).",
      },
      drainStall: {
        title: "Stillstandsgrenze beim Leeren (Sekunden)",
        description:
          "Ein Knoten wartet, solange seine laufende Arbeit Fortschritt zeigt (KI-Tokens, Schritte, gestreamte Antworten). Arbeit, die so lange still bleibt, gilt als hängend: Das Deployment dieses Knotens bricht sofort ab, nennt die hängenden IDs und lässt die laufende App stehen.",
      },
      drainMaxWait: {
        title: "Obergrenze beim Leeren (Sekunden)",
        description:
          "Sicherheitsnetz: So lange wartet ein Knoten höchstens auf Arbeit, die noch Fortschritt zeigt. Danach bricht das Deployment dieses Knotens ab, die laufende App bleibt online.",
      },
      cleanup: {
        title: "Lokal aufräumen",
        description:
          "Standardmäßig aktiv. Nach einem erfolgreichen Push bleiben lokal nur der gerade gebaute und geladene Build sowie Images, die Container nutzen. Die übrigen Tags von ghcr.io/techfreaque/next-vibe-app werden entfernt. Ältere Commit-Exporte samt Markierungsdateien wandern nach .tmp/todelete/image-build/. Docker räumt seit 24 Stunden ungenutzten Build-Cache auf und peilt 30 GB an. Unter 40 GB freiem Speicher auf dem Docker-Dateisystem greift die Bereinigung schon vor dem Build. Für die Produktivserver gilt remoteCleanup.",
      },
      remoteCleanup: {
        title: "Prod-Server aufräumen",
        description:
          "Standardmäßig an. Nachdem ein Node deployt und den Health-Check bestanden hat, bleibt auf diesem Server nur: das Image, das ein Container nutzt, seine Rollback-Tags (Server 1 :latest, :rollback, :prod-current-good; Server 2 :unbottled, :unbottled-rollback, :unbottled-prev und :latest der mitgehosteten Seite) und die neuesten 3 Builds von ghcr.io/techfreaque/next-vibe-app. Ältere Tags entfernt ein einfaches docker rmi (nie -f, Docker verweigert genutzte Images), danach werden verwaiste Images gelöscht. Vor jedem Laden greift dieselbe Bereinigung unter 30 GB frei. Nur die konfigurierten HA-Server, nie ein explizites --sshTarget. Aus = nur warnen.",
      },
      skipCheck: {
        title: "Sicherheitsprüfung überspringen",
        description:
          "Ausdrücklicher Notausgang, um die Vorab-Prüfung (vibe gen und vollständiges vibe check) zu überspringen. Erfordert einen nicht-leeren Grund, der geloggt wird. Schreibt keine .checked-Markierung.",
      },
      checkOnly: {
        title: "Nur prüfen",
        description:
          "Exportiert den Commit, führt die Vorab-Prüfung aus (vibe gen und vollständiges vibe check), schreibt bei Erfolg die .checked-Markierung und bricht vor Docker-Build und Push ab.",
      },
      success: {
        title: "Erfolg",
      },
      output: {
        title: "Ausgabe",
      },
      resolvedImage: {
        title: "Image",
      },
      tags: {
        title: "Gepushte Tags",
      },
      duration: {
        title: "Dauer (ms)",
      },
    },
    errors: {
      validation: {
        title: "Validierung fehlgeschlagen",
        description: "Ungültige Image-Push-Parameter angegeben",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Netzwerkverbindung während des Image-Push fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description:
          "Du musst angemeldet sein, um das Image zu bauen und zu pushen",
      },
      forbidden: {
        title: "Verboten",
        description:
          "Du hast keine Berechtigung, das Image zu bauen und zu pushen",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Image-Push-Ressourcen nicht gefunden",
      },
      server: {
        title: "Server-Fehler",
        description: "Docker-Build oder -Push fehlgeschlagen",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Beim Image-Push ist ein unbekannter Fehler aufgetreten",
      },
      conflict: {
        title: "Konflikt",
        description: "Image-Push-Konflikt erkannt",
      },
      unsavedChanges: {
        title: "Unbekannter Fehler",
        description: "Beim Image-Push ist ein unbekannter Fehler aufgetreten",
      },
    },
    success: {
      title: "Image gepusht",
      description: "Docker-Image erfolgreich gebaut und gepusht",
    },
    repository: {
      messages: {
        buildStart: "🐳 Baue {{image}}:{{tag}} ...",
        buildSuccess: "✅ {{refs}} gebaut (nicht gepusht)",
        pushSuccess: "🚀 {{refs}} gepusht",
        buildMemoryExceeded:
          "Build beim Speicherlimit von {{gb}} GB abgebrochen.",
        buildExitCode: "docker buildx wurde mit Code {{code}} beendet",
        buildKilled: "docker buildx wurde durch Signal {{signal}} beendet",
        dockerBuildFailed: "Docker-Build fehlgeschlagen: {{error}}",
        commitResolveFailed: "Commit '{{ref}}' konnte nicht aufgelöst werden",
        commitResolveFailedDetail:
          "Commit '{{ref}}' konnte nicht aufgelöst werden: {{error}}",
        commitResolved: "📌 Baue Commit {{sha}} ({{ref}}): {{subject}}",
        dirtyTreeWarning:
          "⚠️ Arbeitsverzeichnis hat {{count}} uncommittete Änderung(en). Sie sind NICHT im Image. Gebaut wird nur Commit {{sha}}.",
        deployedShaRecorded: "📝 Deployten Commit {{sha}} in {{path}} vermerkt",
        deployedShaRecordFailed:
          "Deploy erfolgreich, aber {{path}} konnte nicht geschrieben werden: {{error}}",
        exportStart: "📦 Exportiere Commit {{sha}} nach {{dir}} ...",
        exportReused: "📦 Nutze exportierten Stand von {{sha}} in {{dir}}",
        exportFailed: "Export von Commit {{sha}} fehlgeschlagen: {{error}}",
        sshTransferStart: "📡 Übertrage {{refs}} per ssh an {{target}} ...",
        sshTransferSuccess: "🚀 {{refs}} per ssh an {{target}} übertragen",
        sshTransferFailed:
          "ssh-Übertragung an {{target}} fehlgeschlagen: {{error}}",
        scriptSynced:
          "📜 {{script}} auf {{target}} aus Commit {{sha}} synchronisiert",
        scriptSyncFailed:
          "Synchronisierung von {{script}} auf {{target}} fehlgeschlagen, Deploy abgebrochen: {{error}}",
        scriptMissing: "{{path}} fehlt in Commit {{sha}}",
        scriptSyntaxInvalid:
          "bash -n lehnt {{path}} aus Commit {{sha}} ab. Live-Skript unverändert.",
        pgGuardFailed:
          "Postgres-Wächter auf {{target}} hat das Deployment gestoppt, nichts wurde verändert: {{error}}",
        pgGuardMissing: "{{path}} fehlt in diesem Checkout",
        pgGuardPassed: "🛡️ Postgres-Wächter auf {{target}} bestanden",
        scriptRemoteExit: "Remote-Befehl mit Code {{code}} beendet",
        secondaryStart: "🔁 Server 1 läuft. Rolle Server 2 ({{target}}) ...",
        secondarySuccess:
          "🚀 {{refs}} auf {{target}} und Server 2 ({{secondary}}) ausgerollt",
        secondaryOnlyMissing:
          "--primary=false rollt nur Server 2 aus, aber SSH_SERVER2 ist nicht gesetzt",
        secondaryOnlySuccess:
          "🚀 Server 1 übersprungen. {{refs}} auf Server 2 ({{secondary}}) ausgerollt",
        secondaryOnlyFailed:
          "Rollout nur auf Server 2 ({{secondary}}) fehlgeschlagen: {{error}}. Server 2 hat sein vorheriges Image behalten oder wiederhergestellt.",
        secondaryFailed:
          "Server 1 ({{target}}) läuft LIVE mit dem neuen Image, aber Server 2 ({{secondary}}) ist fehlgeschlagen: {{error}}. Server 2 hat sein vorheriges Image behalten oder wiederhergestellt.",
        drainStart:
          "🚰 {{node}} wird geleert: neuer Verkehr geht an die Gegenstelle. Laufende KI-Arbeit darf fertig werden, solange sie Fortschritt zeigt (hängend nach {{stall}}s Stillstand, Obergrenze {{maxWait}}s)",
        drainSwap:
          "🔀 {{from}} läuft mit dem neuen Image und übernimmt den Verkehr. {{to}} wird geleert (hängend nach {{stall}}s Stillstand, Obergrenze {{maxWait}}s)",
        drainUndrained:
          "{{node}} ist mit dem vorherigen Image wieder in der Rotation",
        drainLeftDrained:
          "{{node}} bleibt GELEERT (außerhalb der Rotation, die Gegenstelle bedient alles): {{error}}. Beheben, dann auf beiden Boxen: bash scripts/ha-node-drain.sh edge-off {{node}}",
        deployScriptFailed:
          "Deploy-Skript auf {{target}} fehlgeschlagen: {{error}}",
        secondaryOnlyMixedBuild:
          "Server 2 bleibt in seinem aktuellen Rotationszustand: Server 1 liefert Build {{primary}}, Server 2 läuft jetzt auf {{secondary}}. Server 1 auf diesen Commit ausrollen oder auf beiden Boxen ausführen: bash scripts/ha-node-drain.sh edge-off s2",
        secondaryOnlyPrimaryUnreachable:
          "Server 1 ({{target}}) ist nicht erreichbar: Server 2 ist nur auf der eigenen Box zurück in der Rotation. Sobald Server 1 wieder läuft, dort ausführen: bash scripts/ha-node-drain.sh edge-off s2",
        drainPreflightFailed:
          "Drain-Vorprüfung auf {{target}} hat das Deployment abgelehnt, nichts wurde geändert: {{error}}",
        drainScriptMissing:
          "scripts/ha-node-drain.sh fehlt in Commit {{sha}}: Deployment ohne Drain",
        drainStepFailed:
          "ha-node-drain.sh {{step}} auf {{target}} fehlgeschlagen: {{error}}",
        envSyncFailed:
          "Kopieren der .env von Server 1 auf Server 2 fehlgeschlagen: {{error}}",
        cleanupSkippedImage:
          "🧹 Lokales Aufräumen übersprungen: {{image}} ist nicht {{allowed}}",
        cleanupListFailed:
          "Lokales Aufräumen übersprungen, Images von {{image}} nicht auflistbar: {{error}}",
        cleanupCurrentMissing:
          "Der gerade geladene Build von {{image}} fehlt in der lokalen Image-Liste. Die Image-Bereinigung wurde übersprungen.",
        cleanupTagFailed:
          "Lokales {{ref}} konnte nicht entfernt werden: {{error}}",
        cleanupTagsRemoved:
          "🧹 {{count}} alte lokale Referenzen von {{image}} entfernt ({{tags}})",
        cleanupCachePruned:
          "🧹 Seit {{hours}} Stunden ungenutzten Docker-Build-Cache bereinigt ({{reclaimed}} frei)",
        cleanupCacheCapped:
          "🧹 Docker-Build-Cache bereinigt. Zielgröße {{size}} GB, {{reclaimed}} freigegeben.",
        cleanupCacheFailed:
          "Löschen des Docker-Build-Caches fehlgeschlagen: {{error}}",
        cleanupExportsParked:
          "🧹 {{count}} alte Build-Export(e) unter {{dir}} gelöscht",
        cleanupExportFailed:
          "Verschieben des alten Commit-Exports {{dir}} fehlgeschlagen: {{error}}",
        diskLow:
          "⚠️ Nur {{free}} GB frei auf {{path}} (Minimum {{min}} GB). Räume alte lokale Images und Build-Cache vor dem Build auf ...",
        diskLowNoCleanup:
          "⚠️ Nur {{free}} GB frei auf {{path}} (Minimum {{min}} GB). Aufräumen ist aus, nichts gelöscht. Der Build kann die Platte füllen.",
        diskAfterPrune: "💽 {{free}} GB frei auf {{path}} nach dem Aufräumen",
        diskCheckFailed: "Freier Speicher auf {{path}} nicht lesbar: {{error}}",
        remoteDiskOk: "💽 {{target}}: {{free}} GB frei vor dem Laden",
        remoteDiskLow:
          "⚠️ {{target}}: nur {{free}} GB frei (Minimum {{min}} GB). Alte Images werden vor dem Laden entfernt ...",
        remoteDiskLowNoCleanup:
          "⚠️ {{target}}: nur {{free}} GB frei (Minimum {{min}} GB). remoteCleanup ist aus, nichts entfernt. Das Laden kann die Platte füllen.",
        remoteDiskAfter: "💽 {{target}}: {{free}} GB frei nach der Bereinigung",
        remoteListFailed:
          "Image-Bereinigung auf {{target}} übersprungen, nichts entfernt: {{error}}",
        remoteTagFailed:
          "{{target}}: {{ref}} konnte nicht entfernt werden: {{error}}",
        remoteRetained:
          "🧹 {{target}}: {{count}} alte Image-Refs entfernt, behalten: die neuesten {{keep}} Builds, Rollback-Tags und genutzte Images: {{tags}}. Verwaiste gelöscht: {{pruned}}",
        gateSkipped:
          "⚠️ Deploy-Sicherheitsprüfung für Commit {{sha}} ÜBERSPRUNGEN (--skipCheck): {{reason}}",
        gateCached:
          "✅ Deploy-Sicherheitsprüfung für Commit {{sha}} bereits bestanden (Cache-Markierung: {{marker}})",
        gateGenStart:
          "🔍 Prüfe generierte Dateien auf Abweichungen in Commit {{sha}} ...",
        gateGenPassed: "✅ Generierte Dateien sind aktuell für Commit {{sha}}",
        gateGenFailed:
          "Deploy blockiert: vibe gen fehlgeschlagen für Commit {{sha}}: {{error}}",
        gateGenStale:
          "Deploy blockiert: generierte Dateien in Commit {{sha}} sind veraltet ({{count}} Datei(en) von vibe gen geändert): {{files}}",
        gateCheckStart:
          "🔍 Starte vollständiges vibe check im exportierten Commit {{sha}} ...",
        gateCheckPassed:
          "✅ Vollständiges vibe check bestanden für Commit {{sha}}",
        gateCheckFailed:
          "Deploy blockiert: vibe check fehlgeschlagen für Commit {{sha}}: {{error}}",
        gateCheckIncomplete:
          "Deploy blockiert: vibe check wurde für Commit {{sha}} nicht vollständig ausgeführt: {{error}}",
        gateSetupFailed:
          "Deploy blockiert: exportierter Commit {{sha}} konnte nicht für die Sicherheitsprüfung vorbereitet werden: {{error}}",
        gateCleanupWarn:
          "⚠️ Warnung beim Aufräumen der Sicherheitsprüfung in {{dir}}: {{error}}",
        gateMarkerWarn:
          "⚠️ Sicherheitsprüfung für {{sha}} bestanden, aber Schreiben der Cache-Markierung {{path}} fehlgeschlagen: {{error}}",
        gatePassed: "✅ Deploy-Sicherheitsprüfung bestanden für Commit {{sha}}",
        checkOnlySuccess:
          "✅ Sicherheitsprüfung {{status}} für Commit {{sha}} (Docker-Build und Push per --checkOnly übersprungen)",
      },
    },
  },
};
