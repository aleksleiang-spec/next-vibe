import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Gestione server",
  tags: {
    imagePush: "Image Push",
  },
  post: {
    title: "Compila e pubblica immagine",
    titleShort: "Pubblica immagine",
    description:
      "Compila l'immagine Docker di produzione e la invia al registro o direttamente a un server tramite SSH, così il server di deploy deve solo scaricarla (o ce l'ha già) invece di compilarla",
    form: {
      title: "Configurazione Image Push",
      description:
        "Configura il nome dell'immagine, il tag e la piattaforma di destinazione",
      submit: "Compila e pubblica",
      runAgain: "Esegui di nuovo",
    },
    fields: {
      image: {
        title: "Immagine",
        description:
          "Registro e nome dell'immagine da compilare e pubblicare. Di default usa DOCKER_IMAGE_NAME dal tuo .env.",
      },
      commit: {
        title: "Commit",
        description:
          "Commit da compilare: uno SHA, un tag o il nome di un branch. Di default usa HEAD del branch corrente. Viene distribuito solo codice committato. Le modifiche non committate nella working tree non sono mai incluse.",
      },
      tag: {
        title: "Tag",
        description:
          "Tag dell'immagine. Di default usa lo SHA corto del commit compilato. Anche lo SHA corto e 'latest' vengono sempre taggati.",
      },
      push: {
        title: "Pubblica",
        description:
          "Pubblica sul registro (o trasferisci al target SSH) dopo la compilazione. Disattiva per compilare solo in locale: nessun push, nessun trasferimento SSH, nessun deploy.",
      },
      platform: {
        title: "Piattaforma",
        description:
          "Piattaforma di destinazione per la build (docker buildx --platform). Deve corrispondere all'architettura del server di deploy, di solito linux/amd64.",
      },
      sshTarget: {
        title: "Target SSH",
        description:
          "user@host a cui trasferire l'immagine compilata direttamente via SSH invece di usare un registro (es. root@203.0.113.5). Di default usa SSH_SERVER se impostato. Usa prima la chiave SSH_SERVER_KEY, poi SSH_SERVER_PWD come fallback con password; se nessuno dei due è impostato, usa la tua chiave/configurazione SSH. Lascia vuoto per pubblicare sul registro.",
      },
      secondary: {
        title: "Aggiorna Server 2",
        description:
          "Dopo che il Server 1 è attivo e in salute, aggiorna anche il secondo nodo HA (SSH_SERVER2): carica l'immagine con SSH_SERVER2_IMAGE_TAG (mai :latest), sincronizza il .env del Server 1, ricrea il container, verifica la salute e attiva il rollback automatico in caso di errore. Nel frattempo il Caddy di ciascun server serve il traffico dall'altro, senza interruzioni. Ignorato se SSH_SERVER2 non è impostato o se viene passato --sshTarget.",
      },
      primary: {
        title: "Deploy su Server 1",
        description:
          "Attivo di default. Disattivo = il Server 1 è fermo o isolato dopo un failover: invia l'immagine da questa macchina direttamente al Server 2 (SSH_SERVER2) e aggiorna solo quel nodo, mantenendo il suo .env e gli override di failover. Più lento (upload locale, senza relay tra server).",
      },
      drain: {
        title: "Drena prima del riavvio",
        description:
          "Attivo di default (su entrambi i nodi HA). Ogni nodo esce prima dalla rotazione (Caddy invia le nuove richieste al nodo peer e il DNS lo rimuove), completa gli stream e i task IA in corso, sposta i client WebSocket e solo dopo riceve la nuova immagine. Prima il Server 1, poi il Server 1 riprende il traffico mentre il Server 2 drena. Disattivo = ricrea senza attendere (comportamento precedente).",
      },
      drainStall: {
        title: "Soglia di inattività del drenaggio (secondi)",
        description:
          "Il nodo aspetta finché il lavoro in corso fa progressi (token IA, passaggi, risposte in streaming). Il lavoro fermo per questo tempo è considerato bloccato: il deploy del nodo fallisce subito, indica gli ID bloccati e lascia l'app in esecuzione.",
      },
      drainMaxWait: {
        title: "Tetto del drenaggio (secondi)",
        description:
          "Rete di sicurezza: l'attesa massima di un nodo per lavoro che fa ancora progressi. Raggiunto il tetto, il deploy del nodo fallisce e l'app resta online.",
      },
      cleanup: {
        title: "Pulizia locale",
        description:
          "Attivo di default. Dopo un push riuscito, conserva l'immagine appena caricata e le immagini in uso dai container. Rimuove gli altri tag locali di ghcr.io/techfreaque/next-vibe-app. Sposta tutte le altre esportazioni di commit e i relativi marcatori in .tmp/todelete/image-build/. Pulisce la cache di build Docker inutilizzata da almeno 24 ore con obiettivo 30 GB. Sotto i 40 GB liberi sul filesystem Docker, la pulizia viene eseguita anche prima della build. Usa remoteCleanup per i server di produzione.",
      },
      remoteCleanup: {
        title: "Pulizia server di produzione",
        description:
          "Attivo di default. Dopo che un nodo è stato aggiornato e ha superato il controllo di salute, mantiene su quel server solo: l'immagine usata da ogni container, i suoi tag di rollback (Server 1 :latest, :rollback, :prod-current-good; Server 2 :unbottled, :unbottled-rollback, :unbottled-prev e il :latest del sito co-ospitato) e le 3 build più recenti di ghcr.io/techfreaque/next-vibe-app. I tag più vecchi vengono rimossi con un normale docker rmi (mai -f, Docker rifiuta le immagini in uso), poi vengono eliminate le immagini dangling. Prima di ogni caricamento, se restano meno di 30 GB liberi, applica la stessa policy di conservazione. Vale solo per i server HA configurati, mai per un --sshTarget esplicito. Disattivo = solo avviso.",
      },
      skipCheck: {
        title: "Salta controllo di sicurezza",
        description:
          "Opzione esplicita per saltare il controllo di sicurezza pre-build (verifica di allineamento vibe gen e vibe check completo). Richiede un motivo non vuoto che viene registrato nei log. Non scrive il marcatore di cache .checked.",
      },
      checkOnly: {
        title: "Solo controllo",
        description:
          "Esporta il commit, esegue il controllo di sicurezza pre-build (verifica di allineamento vibe gen e vibe check completo), scrive il marcatore .checked se superato e si ferma prima di compilare o pubblicare l'immagine Docker.",
      },
      success: {
        title: "Riuscito",
      },
      output: {
        title: "Output",
      },
      resolvedImage: {
        title: "Immagine",
      },
      tags: {
        title: "Tag pubblicati",
      },
      duration: {
        title: "Durata (ms)",
      },
    },
    errors: {
      validation: {
        title: "Convalida non riuscita",
        description: "Parametri di Image Push non validi",
      },
      network: {
        title: "Errore di rete",
        description:
          "Connessione di rete non riuscita durante la pubblicazione dell'immagine",
      },
      unauthorized: {
        title: "Non autorizzato",
        description:
          "Devi effettuare l'accesso per compilare e pubblicare l'immagine",
      },
      forbidden: {
        title: "Accesso negato",
        description: "Non hai i permessi per compilare e pubblicare l'immagine",
      },
      notFound: {
        title: "Non trovato",
        description: "Risorse di Image Push non trovate",
      },
      server: {
        title: "Errore del server",
        // Declared errorTypes label - rendered param-free, so no placeholder.
        description: "Compilazione o pubblicazione Docker non riuscita",
      },
      unknown: {
        title: "Errore sconosciuto",
        description:
          "Si è verificato un errore sconosciuto durante la pubblicazione dell'immagine",
      },
      conflict: {
        title: "Conflitto",
        description: "Rilevato un conflitto in Image Push",
      },
      unsavedChanges: {
        title: "Errore sconosciuto",
        description:
          "Si è verificato un errore sconosciuto durante la pubblicazione dell'immagine",
      },
    },
    success: {
      title: "Immagine pubblicata",
      description: "Immagine Docker compilata e pubblicata con successo",
    },
    repository: {
      messages: {
        buildStart: "🐳 Compilazione di {{image}}:{{tag}} ...",
        buildSuccess: "✅ Compilata {{refs}} (non pubblicata)",
        pushSuccess: "🚀 Pubblicata {{refs}}",
        buildMemoryExceeded:
          "Build interrotta al raggiungimento del limite di memoria di {{gb}} GB.",
        buildExitCode: "docker buildx terminato con codice {{code}}",
        buildKilled: "docker buildx terminato dal segnale {{signal}}",
        dockerBuildFailed: "Compilazione Docker non riuscita: {{error}}",
        commitResolveFailed: "Impossibile risolvere il commit '{{ref}}'",
        commitResolveFailedDetail:
          "Impossibile risolvere il commit '{{ref}}': {{error}}",
        commitResolved:
          "📌 Compilazione del commit {{sha}} ({{ref}}): {{subject}}",
        dirtyTreeWarning:
          "⚠️ La working tree ha {{count}} modifica/modifiche non committate. Sono ESCLUSE dall'immagine. Viene compilato solo il commit {{sha}}.",
        deployedShaRecorded:
          "📝 Commit distribuito {{sha}} registrato in {{path}}",
        deployedShaRecordFailed:
          "Deploy riuscito, ma scrittura di {{path}} fallita: {{error}}",
        exportStart: "📦 Esportazione del commit {{sha}} in {{dir}} ...",
        exportReused:
          "📦 Riutilizzo dell'albero esportato per {{sha}} in {{dir}}",
        exportFailed: "Esportazione del commit {{sha}} fallita: {{error}}",
        sshTransferStart:
          "📡 Trasferimento di {{refs}} verso {{target}} via SSH ...",
        sshTransferSuccess: "🚀 Trasferita {{refs}} verso {{target}} via SSH",
        sshTransferFailed:
          "Trasferimento SSH verso {{target}} fallito: {{error}}",
        scriptSynced:
          "📜 Sincronizzato {{script}} su {{target}} dal commit {{sha}}",
        scriptSyncFailed:
          "Sincronizzazione di {{script}} su {{target}} fallita, deploy annullato: {{error}}",
        scriptMissing: "{{path}} manca nel commit {{sha}}",
        scriptSyntaxInvalid:
          "bash -n ha rifiutato {{path}} dal commit {{sha}}. Lo script in produzione non è stato modificato.",
        pgGuardFailed:
          "Il controllo Postgres su {{target}} ha rifiutato il deploy, nulla è stato modificato: {{error}}",
        pgGuardMissing: "{{path}} manca in questo checkout",
        pgGuardPassed: "🛡️ Controllo Postgres superato su {{target}}",
        scriptRemoteExit: "Il comando remoto è terminato con codice {{code}}",
        secondaryStart:
          "🔁 Server 1 attivo. Aggiornamento del Server 2 ({{target}}) ...",
        secondarySuccess:
          "🚀 Distribuita {{refs}} su {{target}} e sul Server 2 ({{secondary}})",
        secondaryOnlyMissing:
          "--primary=false aggiorna solo il Server 2, ma SSH_SERVER2 non è impostato",
        secondaryOnlySuccess:
          "🚀 Server 1 saltato. Distribuita {{refs}} sul Server 2 ({{secondary}})",
        secondaryOnlyFailed:
          "Aggiornamento del solo Server 2 ({{secondary}}) fallito: {{error}}. Il Server 2 ha mantenuto o ripristinato l'immagine precedente.",
        secondaryFailed:
          "Il Server 1 ({{target}}) è ATTIVO sulla nuova immagine, ma l'aggiornamento del Server 2 ({{secondary}}) è fallito: {{error}}. Il Server 2 ha mantenuto o ripristinato l'immagine precedente.",
        drainStart:
          "🚰 Drenaggio di {{node}}: il nuovo traffico va all'altro nodo. Il lavoro IA in corso finisce finché fa progressi (bloccato dopo {{stall}} s senza progressi, tetto {{maxWait}} s)",
        drainSwap:
          "🔀 {{from}} è attivo con la nuova immagine e riprende il traffico. Drenaggio di {{to}} (bloccato dopo {{stall}} s senza progressi, tetto {{maxWait}} s)",
        drainUndrained:
          "{{node}} è tornato in rotazione sulla sua immagine precedente",
        drainLeftDrained:
          "{{node}} resta DRENATO (fuori rotazione, il nodo peer serve tutto): {{error}}. Risolvi il problema, poi esegui su entrambi i server: bash scripts/ha-node-drain.sh edge-off {{node}}",
        deployScriptFailed:
          "Lo script di deploy su {{target}} non è riuscito: {{error}}",
        secondaryOnlyMixedBuild:
          "Lo stato di rotazione del Server 2 è invariato: il Server 1 serve la build {{primary}}, il Server 2 ora esegue {{secondary}}. Aggiorna il Server 1 a questo commit oppure esegui su entrambi i server: bash scripts/ha-node-drain.sh edge-off s2",
        secondaryOnlyPrimaryUnreachable:
          "Server 1 ({{target}}) non raggiungibile: il Server 2 è tornato in rotazione solo sulla propria macchina. Quando il Server 1 torna attivo, esegui lì: bash scripts/ha-node-drain.sh edge-off s2",
        drainPreflightFailed:
          "Il controllo preliminare del drenaggio su {{target}} ha rifiutato il deploy, nulla è stato modificato: {{error}}",
        drainScriptMissing:
          "scripts/ha-node-drain.sh manca nel commit {{sha}}: deploy senza drenaggio",
        drainStepFailed:
          "ha-node-drain.sh {{step}} su {{target}} fallito: {{error}}",
        envSyncFailed:
          "Copia del .env del Server 1 sul Server 2 fallita: {{error}}",
        cleanupSkippedImage:
          "🧹 Pulizia locale saltata: {{image}} non è {{allowed}}",
        cleanupListFailed:
          "Pulizia locale saltata, impossibile elencare le immagini di {{image}}: {{error}}",
        cleanupCurrentMissing:
          "Pulizia locale delle immagini saltata perché la build appena caricata per {{image}} non è stata trovata.",
        cleanupTagFailed: "Impossibile rimuovere {{ref}} in locale: {{error}}",
        cleanupTagsRemoved:
          "🧹 Rimosse {{count}} vecchie ref locali per {{image}} ({{tags}})",
        cleanupCachePruned:
          "🧹 Pulita la cache di build Docker inutilizzata da almeno {{hours}} ore ({{reclaimed}} recuperati)",
        cleanupCacheCapped:
          "🧹 Ridotta la cache di build Docker all'obiettivo di {{size}} GB ({{reclaimed}} recuperati)",
        cleanupCacheFailed:
          "Pulizia della cache di build Docker fallita: {{error}}",
        cleanupExportsParked:
          "🧹 Eliminate {{count}} vecchie esportazioni di build in {{dir}}",
        cleanupExportFailed:
          "Spostamento della vecchia esportazione di commit {{dir}} fallito: {{error}}",
        diskLow:
          "⚠️ Solo {{free}} GB liberi su {{path}} (minimo {{min}} GB). Pulizia delle vecchie immagini locali e della cache di build prima della compilazione ...",
        diskLowNoCleanup:
          "⚠️ Solo {{free}} GB liberi su {{path}} (minimo {{min}} GB). La pulizia è disattivata, nulla è stato rimosso. La build potrebbe riempire il disco.",
        diskAfterPrune: "💽 {{free}} GB liberi su {{path}} dopo la pulizia",
        diskCheckFailed:
          "Impossibile leggere lo spazio libero su {{path}}: {{error}}",
        remoteDiskOk: "💽 {{target}}: {{free}} GB liberi prima del caricamento",
        remoteDiskLow:
          "⚠️ {{target}}: solo {{free}} GB liberi (minimo {{min}} GB). Rimozione delle vecchie immagini prima del caricamento ...",
        remoteDiskLowNoCleanup:
          "⚠️ {{target}}: solo {{free}} GB liberi (minimo {{min}} GB). remoteCleanup è disattivato, nulla è stato rimosso. Il caricamento potrebbe riempire il disco.",
        remoteDiskAfter: "💽 {{target}}: {{free}} GB liberi dopo la pulizia",
        remoteListFailed:
          "Conservazione delle immagini saltata su {{target}}, nulla è stato rimosso: {{error}}",
        remoteTagFailed: "{{target}}: impossibile rimuovere {{ref}}: {{error}}",
        remoteRetained:
          "🧹 {{target}}: rimosse {{count}} vecchie ref immagine, conservate le {{keep}} build più recenti più i tag di rollback e le immagini in uso: {{tags}}. Pulizia dangling: {{pruned}}",
        gateSkipped:
          "⚠️ Controllo di sicurezza SALTATO per il commit {{sha}} (--skipCheck): {{reason}}",
        gateCached:
          "✅ Controllo di sicurezza già superato per il commit {{sha}} (marcatore in cache: {{marker}})",
        gateGenStart:
          "🔍 Controllo dei file generati nel commit esportato {{sha}} ...",
        gateGenPassed: "✅ File generati aggiornati per il commit {{sha}}",
        gateGenFailed:
          "Deploy bloccato: controllo vibe gen non riuscito per il commit {{sha}}: {{error}}",
        gateGenStale:
          "Deploy bloccato: file generati non aggiornati nel commit {{sha}} ({{count}} file modificati da vibe gen): {{files}}",
        gateCheckStart:
          "🔍 Esecuzione di vibe check completo nel commit esportato {{sha}} ...",
        gateCheckPassed:
          "✅ vibe check completo superato per il commit {{sha}}",
        gateCheckFailed:
          "Deploy bloccato: vibe check non superato per il commit {{sha}}: {{error}}",
        gateCheckIncomplete:
          "Deploy bloccato: vibe check non completato per il commit {{sha}}: {{error}}",
        gateSetupFailed:
          "Deploy bloccato: impossibile preparare il commit esportato {{sha}} per il controllo di sicurezza: {{error}}",
        gateCleanupWarn:
          "⚠️ Avviso durante la pulizia del controllo di sicurezza in {{dir}}: {{error}}",
        gateMarkerWarn:
          "⚠️ Controllo di sicurezza superato per {{sha}}, ma scrittura del marcatore di cache {{path}} fallita: {{error}}",
        gatePassed: "✅ Controllo di sicurezza superato per il commit {{sha}}",
        checkOnlySuccess:
          "✅ Controllo di sicurezza {{status}} per il commit {{sha}} (build e push Docker saltati con --checkOnly)",
      },
    },
  },
};
