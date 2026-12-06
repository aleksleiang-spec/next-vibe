import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Informativa sulla privacy | {{appName}}",
    category: "Informazioni legali",
    description:
      "Come {{appName}} tutela la tua privacy, gestisce chat e sessioni in incognito ed elenca tutti i fornitori IA e di pagamento utilizzati.",
    imageAlt: "Informativa sulla privacy",
    keywords:
      "informativa sulla privacy, protezione dei dati, privacy degli utenti, privacy {{appName}}",
    ogTitle: "Informativa sulla privacy | {{appName}}",
    ogDescription:
      "Come {{appName}} tutela la tua privacy, gestisce chat e sessioni in incognito ed elenca tutti i fornitori IA e di pagamento utilizzati.",
    twitterTitle: "Informativa sulla privacy | {{appName}}",
    twitterDescription:
      "Come {{appName}} tutela la tua privacy, gestisce chat e sessioni in incognito ed elenca tutti i fornitori IA e di pagamento utilizzati.",
  },
  printAriaLabel: "Stampa l’informativa sulla privacy",
  onThisPage: "In questa pagina",
  printButton: "Stampa",
  title: "Informativa sulla privacy",
  lastUpdated: "Ultimo aggiornamento: 5 dicembre 2026",
  bindingVersionNotice:
    "Questa traduzione è fornita a titolo informativo. Fa fede la versione in lingua tedesca.",
  introduction:
    "{{appName}} tutela la tua privacy. Questa informativa spiega come raccogliamo, utilizziamo e proteggiamo i tuoi dati personali quando usi la nostra piattaforma di chat IA senza censura.",
  sections: {
    informationCollect: {
      title: "Dati che raccogliamo",
      description:
        "Raccogliamo i dati che ci fornisci direttamente e quelli che il servizio rileva automaticamente quando lo usi.",
    },
    personalData: {
      title: "Dati personali",
      description: "Possiamo raccogliere i seguenti dati personali:",
      items: {
        name: "Nome e recapiti",
        email: "Indirizzo email",
        phone: "Numero di telefono (facoltativo)",
        company: "Ragione sociale (facoltativa)",
        billing: "Dati di fatturazione e pagamento",
        payment: "Metodo di pagamento e dettagli delle transazioni",
        idDocument:
          "Foto di un documento d’identità e un selfie con il documento in mano (solo se scegli la verifica dell’identità per l’API; cancellati subito dopo la decisione)",
      },
    },
    socialMediaData: {
      title: "Dati dei social media",
      description:
        "Se colleghi account di social media, possiamo raccogliere informazioni sul profilo e dati correlati nei limiti consentiti da tali piattaforme.",
    },
    derivativeData: {
      title: "Dati derivati",
      description:
        "Possiamo ricavare dati anonimi e aggregati dal tuo utilizzo per migliorare i nostri servizi.",
    },
    useOfInformation: {
      title: "Come usiamo i tuoi dati",
      description: "Usiamo i dati raccolti per varie finalità, tra cui:",
      items: {
        provide: "Fornire e mantenere i nostri servizi di chat IA",
        process: "Eseguire le transazioni e gestire il tuo account",
        send: "Inviarti aggiornamenti, newsletter e comunicazioni promozionali",
        respond: "Rispondere alle tue richieste e fornirti assistenza",
        monitor:
          "Monitorare e analizzare le modalità d’uso per migliorare la nostra piattaforma",
        personalize:
          "Personalizzare la tua esperienza e proporti contenuti pertinenti",
        fraud:
          "Per prevenire frodi nei pagamenti e chargeback, compresi il limite dell’API per i nuovi pagamenti con carta e la verifica dell’identità facoltativa esaminata dalla nostra assistente IA",
      },
    },
    hosting: {
      title: "Dove sono conservati i tuoi dati",
      servers:
        "Il tuo account, le chat, i ricordi, i file e le registrazioni dei pagamenti sono conservati su server virtuali che prendiamo in affitto da Hostinger in data center in Germania. Il database (PostgreSQL), l'archivio file (MinIO) e la cache (Redis) funzionano su questi server e sono gestiti da noi. Non usiamo altri servizi di archiviazione cloud.",
      replica:
        "Un backup giornaliero è conservato su hardware controllato dal gestore in Germania.",
      email:
        "Il nostro server di posta è ospitato su un server virtuale in Svizzera. La Commissione europea riconosce che la Svizzera garantisce un livello di protezione dei dati adeguato.",
    },
    disclosure: {
      title: "Comunicazione dei dati",
      description:
        "Possiamo comunicare i tuoi dati quando la legge lo impone o per tutelare i nostri diritti e la nostra sicurezza.",
    },
    businessTransfers: {
      title: "Cambio di gestore",
      description:
        "Se un nuovo gestore subentra nel servizio, i tuoi dati possono essergli trasferiti.",
    },
    thirdParty: {
      title: "Servizi di terze parti",
      description:
        "Salvo i casi descritti sopra di comunicazione prevista dalla legge o di cambio del gestore, trasmettiamo dati personali solo ai fornitori elencati di seguito e nella misura necessaria per i loro servizi. Il tuo account, le chat e i file sono conservati sui nostri server in Germania.",
      aiNotice:
        "Quando chatti o generi contenuti multimediali, la richiesta va al fornitore del modello che hai scelto. Contiene ciò che serve al modello per rispondere: il tuo messaggio, i messaggi precedenti della conversazione, gli allegati, le istruzioni e i ricordi usati dall'IA e il nome visualizzato del tuo profilo. Non inviamo il tuo indirizzo email né l'ID del tuo account. Intermediari come OpenRouter, NanoGPT e Venice passano la richiesta all'azienda che gestisce il modello, per esempio OpenAI, Anthropic, Google, xAI, DeepSeek o Mistral. Per quanto tempo un fornitore conserva una richiesta e cosa può farne lo stabiliscono le sue condizioni. Non addestriamo modelli di IA con le tue chat (vedi la sezione sull'addestramento dell'IA).",
      transfers:
        "I trasferimenti a hosttech GmbH in Svizzera e a Mojeek Limited nel Regno Unito si basano sulle decisioni di adeguatezza della Commissione europea (art. 45 GDPR). Stripe Payments Europe, Ltd. ha sede in Irlanda. Per i trasferimenti successivi alla società statunitense certificata Stripe, LLC, Stripe usa la decisione di adeguatezza del Data Privacy Framework UE-USA nei limiti della certificazione. Google LLC può ricevere richieste da un intermediario IA come gestore del modello. Anche Google LLC è certificata nell’ambito di questo quadro.",
      transferClauses:
        "Le condizioni di trattamento pubblicate da OpenRouter, Inc., Brave Search API (Brave Software, Inc.) e Yep (Ahrefs Pte. Ltd.) prevedono le clausole contrattuali tipo della Commissione europea per i trasferimenti verso paesi terzi, quando queste condizioni si applicano (art. 46, par. 2, lett. c GDPR). Eden AI SAS ha sede in Francia. Il suo accordo sul trattamento prevede anche queste clausole per i trasferimenti successivi necessari fuori dallo SEE. Le garanzie per questi trasferimenti dipendono dal destinatario e dal percorso scelto. Scrivi a {{email}} per sapere quali garanzie usiamo o chiedere una copia delle clausole applicabili.",
      transferExceptions:
        "NanoGPT LLC dichiara di non offrire clausole contrattuali tipo. I documenti pubblici di Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. e NOWPayments (FD Transfers LLC) non confermano una certificazione o garanzia adeguata applicabile ai nostri trasferimenti. Whop, Inc. indica le clausole contrattuali tipo come possibile garanzia. La sua informativa non precisa se si applichino a questi pagamenti. In assenza di una decisione di adeguatezza e di garanzie adeguate, l’art. 49, par. 1, lett. b GDPR consente in via eccezionale soltanto un trasferimento occasionale necessario per eseguire il tuo contratto con noi o adottare misure precontrattuali che hai richiesto. La deroga non copre i trasferimenti abituali. Le autorità di Stati Uniti, India e Saint Vincent e Grenadine possono accedere ai dati in base alle leggi locali. In questi paesi i tuoi diritti e i mezzi di ricorso possono essere limitati.",
      labels: {
        purpose: "Finalità",
        data: "Dati condivisi",
        privacyPolicy: "Informativa sulla privacy",
        training: "Conservazione e addestramento",
      },
      groups: {
        hosting: "Hosting e archiviazione",
        email: "Email",
        payments: "Pagamenti",
        ai: "Modelli di IA",
        web: "Ricerca web e caricamento pagine",
      },
      providers: {
        hostinger: {
          purpose:
            "Ci affitta i server virtuali su cui funziona la piattaforma. Database, archivio file (MinIO) e cache (Redis) li gestiamo noi su questi server. Nessun servizio di archiviazione cloud separato è coinvolto.",
          data: "Tutto ciò che è salvato sulla piattaforma: dati dell'account, chat, ricordi, file caricati e generati, registrazioni dei pagamenti.",
          location: "Server in Germania, azienda in Lituania (UE)",
        },
        hosttech: {
          purpose:
            "Ci affitta il server virtuale su cui gestiamo il nostro server di posta (mailcow). Invia codici di registrazione, ricevute e newsletter e riceve le email che ci scrivi.",
          data: "Indirizzo email, nome, contenuto delle email. Per la verifica dell’identità per l’API, anche la foto del documento e il selfie fino alla decisione.",
          location: "Svizzera (decisione di adeguatezza dell'UE)",
        },
        whop: {
          purpose:
            "Pagamenti con carta per abbonamenti e pacchetti di crediti, e relative fatture. Per la verifica dell’identità per l’API recuperiamo il nome del titolare e i dati della carta che Whop ha registrato per i tuoi pagamenti.",
          data: "Nome, indirizzo email, indirizzo di fatturazione, dati di pagamento, importi, l'ID del tuo account. Non vediamo mai il numero completo della tua carta.",
          location: "USA",
        },
        stripe: {
          purpose:
            "Pagamenti con carta per gli abbonamenti stipulati tramite Stripe. I nuovi pagamenti passano attualmente tramite Whop.",
          data: "Nome, indirizzo email, indirizzo di fatturazione, dati di pagamento, importi, l'ID del tuo account. Non vediamo mai il numero completo della tua carta.",
          location:
            "Stripe Payments Europe, Ltd., Irlanda (UE); società madre negli USA",
        },
        paypal: {
          purpose:
            "Solo se hai pagato con PayPal nella procedura di pagamento di Stripe.",
          data: "Nome, indirizzo email, dati di pagamento, importi.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Lussemburgo (UE)",
        },
        nowpayments: {
          purpose: "Pagamenti in criptovalute.",
          data: "L'ID del tuo account nel numero d'ordine, prodotto e importo, dati del wallet e della transazione. Per i pagamenti crypto ricorrenti anche il tuo indirizzo email.",
          location: "Saint Vincent e Grenadine",
        },
        anthropic: {
          purpose:
            "La nostra assistente IA Thea funziona con i modelli Claude di Anthropic. Thea svolge le verifiche dell’identità per l’API e decide su di esse.",
          data: "In una verifica: foto del documento, selfie, dati dell’account e dei pagamenti con carta, come descritto nella sezione Verifica dell’identità per l’API.",
          location: "USA",
          training:
            "Anthropic dichiara di non addestrare modelli IA con i dati della sua API commerciale e di cancellarli dopo un periodo di conservazione limitato.",
        },
        openrouter: {
          purpose:
            "Inoltra le richieste per la maggior parte dei modelli di chat (per esempio di OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral e Qwen) e per alcuni modelli di immagini e video all'azienda che li gestisce.",
          data: "Contenuto della richiesta all'IA descritto sopra. L'azienda che gestisce il modello riceve lo stesso contenuto.",
          location: "USA",
          training:
            "OpenRouter dichiara di non addestrare modelli sulle richieste. L'azienda che gestisce il modello può conservare le richieste e, per alcuni modelli, usarle per l'addestramento secondo le proprie condizioni. Al momento non limitiamo l'instradamento ai fornitori che escludono la conservazione o l'addestramento.",
        },
        nanogpt: {
          purpose: "Modelli di chat, immagini e video, sintesi vocale.",
          data: "Contenuto della richiesta all'IA, testo che vuoi ascoltare.",
          location: "USA",
          training:
            "NanoGPT dichiara di non addestrare modelli sulle richieste e di non conservare per impostazione predefinita il contenuto dei prompt. Secondo NanoGPT fanno eccezione alcuni modelli e percorsi contrassegnati in modo specifico.",
        },
        venice: {
          purpose: "Modelli di chat, immagini e video senza censura.",
          data: "Contenuto della richiesta all'IA.",
          location: "USA",
          training:
            "Venice dichiara di non conservare il contenuto dei prompt né delle risposte. Per alcuni modelli inoltra le richieste ad altri fornitori, che possono conservarle secondo le proprie condizioni.",
        },
        uncensoredAi: {
          purpose: "Modello di chat UncensoredLM.",
          data: "Contenuto della richiesta all'IA.",
          location: "USA",
          training:
            "uncensored.ai dichiara che i tuoi dati non vengono usati per addestrare modelli di IA. Inoltra le richieste al suo fornitore di capacità di calcolo Parasail AI, che può conservare i dati temporaneamente.",
        },
        openuncensored: {
          purpose: "Modelli di chat abliterati e senza censura.",
          data: "Contenuto della richiesta all'IA.",
          location: "USA",
          training:
            "OpenUncensored dichiara di non registrare il testo dei prompt né delle risposte, ma solo i metadati della richiesta come orario, modello e numero di token. La sua informativa non tratta l'addestramento; gli host a cui inoltra le richieste applicano le proprie condizioni.",
        },
        freedomgpt: {
          purpose: "Modelli di chat di FreedomGPT.",
          data: "Contenuto della richiesta all'IA.",
          location: "USA",
          training:
            "L'informativa di FreedomGPT non dice se le richieste via API vengono conservate o usate per l'addestramento. Dichiara di usare i dati per migliorare il proprio servizio.",
        },
        gabAi: {
          purpose: "Modelli di chat di Gab AI.",
          data: "Contenuto della richiesta all'IA.",
          location: "USA",
          training:
            "Gab AI dichiara di usare i dati delle conversazioni per migliorare i propri modelli. L’informativa non indica un periodo specifico di conservazione per le richieste API.",
        },
        modelslab: {
          purpose: "Modelli di immagini, video e musica.",
          data: "Il tuo prompt e le immagini che alleghi.",
          location: "India",
          training:
            "L'informativa di ModelsLab non tratta la conservazione delle richieste né il loro uso per l'addestramento.",
        },
        edenAi: {
          purpose:
            "Trascrizione vocale e sintesi vocale. Passa l'audio o il testo al motore vocale che usa.",
          data: "Registrazioni vocali che trascrivi, testo che vuoi ascoltare.",
          location: "Francia (UE)",
          training:
            "Eden AI dichiara che i dati dei clienti non vengono mai usati per addestrare modelli di IA e che il contenuto delle richieste non viene conservato per impostazione predefinita. È certificata ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Ricerca web quando l'IA cerca su internet.",
          data: "La query di ricerca scritta dall'IA. Nessun dato dell'account.",
          location: "USA",
          training:
            "Brave conserva le query di ricerca per un massimo di 90 giorni. La sua informativa non tratta l'addestramento.",
        },
        mojeekSearch: {
          purpose: "Ricerca web quando l'IA cerca su internet.",
          data: "La query di ricerca scritta dall'IA. Nessun dato dell'account.",
          location: "Regno Unito",
          training:
            "Mojeek dichiara di non usare le query via API per scopi propri e di conservarle per un massimo di 90 giorni per correggere errori.",
        },
        yepSearch: {
          purpose: "Ricerca web quando l'IA cerca su internet.",
          data: "La query di ricerca scritta dall'IA. Nessun dato dell'account.",
          location: "Singapore",
          training:
            "Non abbiamo potuto verificare cosa pubblica Yep sulla conservazione delle query; si applicano le sue condizioni.",
        },
        kagi: {
          purpose:
            "Ricerca web e brevi risposte dal web quando l'IA cerca su internet.",
          data: "La query di ricerca scritta dall'IA. Nessun dato dell'account.",
          location: "USA",
          training:
            "Kagi dichiara di registrare le query via API solo temporaneamente e senza collegarle a un account. La sua informativa non tratta l'addestramento.",
        },
        scrappey: {
          purpose: "Carica una pagina web quando l'IA legge un link.",
          data: "L'indirizzo della pagina. Nessun dato dell'account.",
          location: "UE",
          training:
            "Scrappey tratta l'indirizzo della pagina come responsabile del trattamento nell'UE. La sua informativa non tratta l'addestramento.",
        },
      },
    },
    training: {
      title: "Addestramento dell'IA sui tuoi contenuti",
      ours: "Non addestriamo né perfezioniamo (fine-tuning) modelli di IA con le tue chat, i tuoi file, le tue registrazioni vocali o altri tuoi contenuti, e non vendiamo né concediamo in licenza i tuoi contenuti a nessuno per l'addestramento. I tuoi contenuti servono solo a rispondere alle tue richieste.",
      providers:
        "Ogni richiesta va al fornitore del modello che scegli. Cosa quel fornitore può conservare o usare per l'addestramento lo stabiliscono le sue condizioni. L'elenco dei fornitori di servizi qui sopra indica, per ogni fornitore di IA e di ricerca, cosa dichiara pubblicamente sulla conservazione delle richieste e sul loro uso per l'addestramento, con un link alla sua informativa.",
      optOut:
        "Da parte nostra non c'è nulla da disattivare, perché non addestriamo modelli. Per tenere una richiesta lontana da un fornitore, scegli un modello di un altro fornitore: il selettore dei modelli mostra chi gestisce ciascun modello. Non inserire dati che non condivideresti con il fornitore del modello che usi.",
    },
    retention: {
      title: "Periodi di conservazione e cancellazione",
      description: "Per quanto tempo conserviamo ciascun tipo di dati:",
      items: {
        account:
          "Dati dell'account, chat, ricordi e file: finché esiste il tuo account. Puoi eliminare in qualsiasi momento singole chat, cartelle e ricordi.",
        deletion:
          "L'eliminazione dell'account nelle impostazioni ha effetto immediato. Vengono cancellati il tuo profilo, le chat, i ricordi, gli indirizzi, l'abbonamento, i dati del programma di invito e l'iscrizione alla newsletter. I file che hai caricato o generato vengono cancellati automaticamente entro un'ora. I dati personali nelle registrazioni di visita collegate e nelle richieste di contatto vengono rimossi. Il registro dei movimenti dei crediti viene conservato senza alcun collegamento a te. Fatture e registrazioni dei pagamenti restano conservate per 8 anni senza collegamento al tuo account, perché lo impone la normativa fiscale.",
        backups:
          "Backup: i dati cancellati spariscono da tutti i backup entro 35 giorni.",
        guestMedia:
          "Contenuti multimediali creati senza account: cancellati 4 mesi dopo la creazione se non crei mai un account.",
        leads:
          "Dati dei visitatori senza account (identificativo del browser, dati sulla misurazione delle visite, lingua ed eventuali dati inviati con il modulo di contatto): non è ancora previsto un termine di cancellazione automatica. Scrivici via e-mail per chiederne la cancellazione.",
        logs: "Log degli errori, che possono contenere l'ID del tuo account: 180 giorni. Se elimini l'account, il tuo ID al loro interno viene sostituito da uno pseudonimo casuale.",
        billing:
          "Fatture e registrazioni dei pagamenti: conservate dai nostri fornitori di pagamento e nella nostra contabilità per il periodo previsto dalla normativa fiscale e commerciale. Noi le conserviamo per 8 anni, dopo l'eliminazione dell'account senza alcun collegamento ad esso.",
        idCheck:
          "Verifica dell’identità per l’API: l’e-mail con le immagini del documento viene cancellata dalla casella di revisione subito dopo la decisione. Decisione, date, prova del consenso e hash del file restano finché esiste il tuo account.",
      },
    },
    legal: {
      title: "Base giuridica del trattamento",
      description:
        "Trattiamo i tuoi dati personali sulle seguenti basi giuridiche del GDPR:",
      items: {
        contract:
          "Contratto (art. 6, par. 1, lett. b GDPR): il tuo account, le chat, i file e i ricordi, l’uso senza account, compresi i crediti per gli ospiti, l’invio delle richieste al fornitore del modello scelto, i pagamenti, l’assistenza e le richieste relative al contratto, e la conservazione della conferma di maggiore età per i modelli senza censura.",
        consent:
          "Consenso (art. 6, par. 1, lett. a GDPR): la newsletter. Puoi revocare il consenso in qualsiasi momento con effetto per il futuro.",
        legalObligation:
          "Obbligo di legge (art. 6, par. 1, lett. c GDPR): la conservazione di fatture e ricevute di pagamento prevista dalla normativa fiscale e commerciale e le comunicazioni alle autorità quando la legge lo richiede.",
        legitimateInterests:
          "Legittimo interesse (art. 6, par. 1, lett. f GDPR): sicurezza della piattaforma, prevenzione di abusi e frodi, log degli errori, miglioramento del servizio con dati di utilizzo aggregati e gestione dei premi per gli inviti se indichi un codice al momento della registrazione.",
        idCheck:
          "Consenso esplicito (art. 6, par. 1, lett. a, art. 9, par. 2, lett. a e art. 22, par. 2, lett. c GDPR): la verifica dell’identità per l’API, compresi l’esame automatizzato da parte della nostra assistente IA e il confronto del volto. Legittimo interesse (art. 6, par. 1, lett. f GDPR): il limite dell’API per i nuovi pagamenti con carta e la conservazione di esito, prova del consenso e hash del file di una verifica.",
      },
    },
    security: {
      title: "Misure di sicurezza",
      description:
        "Adottiamo misure tecniche e organizzative adeguate per proteggere i tuoi dati personali da accessi non autorizzati, modifiche, divulgazione o distruzione. Tuttavia, nessun metodo di trasmissione su internet garantisce una sicurezza assoluta.",
      certificates:
        "Le nostre misure comprendono: accesso amministrativo ai server solo con chiavi SSH, database e archivio file non raggiungibili da internet, HTTPS per ogni connessione e password conservate solo come hash Argon2id. Non abbiamo certificazioni proprie, come la ISO 27001. Il nostro fornitore di hosting dichiara che Hostinger Operations, UAB è certificata ISO/IEC 27001:2022.",
    },
    rights: {
      title: "I tuoi diritti in materia di protezione dei dati",
      description:
        "La normativa sulla protezione dei dati ti riconosce determinati diritti sui tuoi dati personali:",
      items: {
        access: "Diritto di accesso ai tuoi dati personali",
        correction:
          "Diritto di rettificare i dati inesatti e integrare quelli incompleti",
        deletion:
          "Diritto alla cancellazione: elimina il tuo account dalle impostazioni per cancellare i tuoi dati personali",
        restriction: "Diritto alla limitazione del trattamento",
        portability:
          "Diritto alla portabilità: esporta i tuoi dati in formato JSON dalle impostazioni, con i link per scaricare i file caricati e generati",
        complaint:
          "Diritto di proporre reclamo a un'autorità di controllo. L'autorità competente per noi è l'Ufficio bavarese per la vigilanza sulla protezione dei dati (Bayerisches Landesamt für Datenschutzaufsicht, BayLDA), Ansbach.",
      },
      objectionTitle: "Diritto di opposizione",
      objection:
        "Puoi opporti in qualsiasi momento, per motivi legati alla tua situazione particolare, al trattamento basato sul legittimo interesse (art. 21, par. 1 GDPR). Puoi opporti in qualsiasi momento, senza indicarne il motivo, al trattamento per finalità di marketing diretto (art. 21, par. 2 GDPR).",
      request:
        "Usa le impostazioni per esportare i tuoi dati o eliminare il tuo account. Per tutto il resto, o se preferisci l'email, scrivici. Rispondiamo entro un mese.",
    },
    business: {
      title: "Clienti business",
      description:
        "Se usi {{appName}} per la tua attività e con esso tratti dati personali di altre persone, stipuliamo con te un accordo sul trattamento dei dati ai sensi dell'articolo 28 del GDPR. L'accordo indica il nostro hosting, i sub-responsabili e le misure di sicurezza.",
      link: "Accordo sul trattamento dei dati (modello)",
    },
    cookies: {
      title: "Cookie e codici di invito",
      description:
        "Il cookie per gli ospiti contiene un identificativo del browser generato a caso. Lo usiamo per associare alla sessione i crediti per gli ospiti e la tua conferma di maggiore età, e per proteggere da abusi l’accesso gratuito. Impostiamo il cookie per un massimo di 10 anni. Il browser può eliminarlo prima. Altri cookie necessari mantengono attivo l’accesso, ricordano la lingua o proteggono le richieste da falsificazioni (§ 25, comma 2, n. 2 della legge tedesca TDDDG). Per misurare le visite usiamo questo identificativo per collegare gli ingressi alla scheda visitatore del tuo browser. Al momento della registrazione usiamo il codice nel link o nel modulo per contabilizzare i premi per gli inviti.",
    },
    visitMeasurement: {
      title: "Misurazione delle visite",
      details:
        "Se arrivi su determinate pagine pubbliche senza aver effettuato l’accesso, registriamo sui nostri server l’ora, il percorso della pagina di ingresso, il nome host del sito di provenienza e alcuni parametri della campagna (UTM) e codici di invito. Dell’indirizzo di provenienza conserviamo solo il nome host, ad esempio google.com. Inseriamo questi dati nella tua scheda visitatore per collegare un’eventuale registrazione successiva a quella visita.",
      purpose:
        "Il nostro legittimo interesse è capire quali pagine e partner ci portano visite e registrazioni (art. 6, par. 1, lett. f del GDPR). Per farlo non usiamo cookie aggiuntivi, tecniche di identificazione tramite impronta del browser o servizi di analisi di terzi. Non trasmettiamo queste informazioni ai siti di provenienza né ai partner. Cancelliamo questi dati insieme alla scheda visitatore. La sezione sulla conservazione e sulla cancellazione spiega come richiederlo.",
      objection:
        "Puoi opporti in ogni momento alla misurazione delle visite per questo browser (art. 21 del GDPR). Registriamo la tua scelta nella scheda visitatore e smettiamo di annotarvi i nuovi ingressi. I crediti per gli ospiti e l’accesso restano disponibili. Se il browser elimina il cookie per gli ospiti, non potremo più riconoscere quella scheda nelle visite successive.",
      action: "Non misurare le mie visite",
      saved: "La misurazione delle visite è disattivata per questo browser.",
      error:
        "Non siamo riusciti a registrare la tua scelta. Ricarica la pagina e riprova.",
    },
    apiIdCheck: {
      title: "Verifica dell’identità per l’API",
      details:
        "Per prevenire frodi con carta e chargeback, i crediti pagati con carta su un nuovo account si possono usare tramite l’API (/v1) solo fino a un limite giornaliero nei primi 7 giorni dopo il primo pagamento con carta. La chat non è interessata, e i crediti pagati in criptovaluta o assegnati da noi non hanno limiti. Dopo un rimborso o un chargeback, i 7 giorni ripartono dal tuo pagamento con carta successivo. Se non vuoi aspettare, puoi sbloccare prima l’API con una verifica dell’identità nella pagina delle chiavi API. La verifica è facoltativa.",
      review:
        "Per la verifica carichi una foto del passaporto, della carta d’identità o della patente e un selfie in cui tieni il documento accanto a un codice monouso che ti mostriamo sullo schermo e che scrivi a mano. Il selfie dimostra che sei tu a tenere il documento in quel momento e che la foto è stata scattata per questa verifica. Puoi oscurare il numero del documento e tutto il resto tranne il tuo nome e la tua foto. Inviamo le immagini via e-mail alla nostra casella di revisione sul nostro server di posta in Svizzera, insieme al tuo indirizzo e-mail, al nome, alla data di creazione e all’ID utente del tuo account, al codice mostrato, all’indicazione se lo stesso file è già stato inviato da un altro account e ai dati che il nostro fornitore di pagamenti Whop ha registrato per i tuoi pagamenti con carta: data, importo, stato, nome del titolare, circuito della carta, ultime quattro cifre, paese di emissione e di fatturazione, esito 3-D Secure e segnalazioni di contestazione.",
      aiReview:
        "La verifica la svolge la nostra assistente IA Thea, non una persona. Thea legge il nome sul documento e lo confronta con il nome del titolare dei tuoi pagamenti con carta. Controlla che il file mostri un passaporto, una carta d’identità o una patente leggibile e valida, confronta il volto nel selfie con la foto del documento, controlla il codice scritto a mano e tiene conto dei dati di pagamento indicati sopra. Poi Thea approva o respinge la verifica in autonomia. Un rifiuto indica uno di questi motivi: il nome non corrisponde, la foto non è leggibile, il file non è un documento d’identità, il documento è scaduto, oppure non è stato possibile confermarla. Un’approvazione sblocca subito l’API completa; dopo un rifiuto il limite giornaliero resta. Si tratta di una decisione basata unicamente sul trattamento automatizzato ai sensi dell’art. 22 GDPR. Non usiamo servizi esterni di verifica dell’identità.",
      provider:
        "Thea funziona con i modelli Claude del nostro fornitore di modelli IA, Anthropic, PBC (USA). Per la verifica, l’e-mail con le tue immagini e i dati indicati viene trasmessa ad Anthropic, direttamente o tramite OpenRouter, Inc. (USA). Anthropic tratta questi contenuti solo per svolgere la verifica e, secondo le sue condizioni commerciali, non li usa per addestrare modelli IA. Le condizioni commerciali di Anthropic includono un accordo sul trattamento dei dati con le clausole contrattuali tipo della Commissione europea (art. 46, par. 2, lett. c GDPR); per OpenRouter vedi l’elenco dei fornitori di servizi. Le autorità statunitensi possono accedere ai dati in base alla legge locale. Non salviamo le immagini nel nostro database né nel nostro archivio di file.",
      purpose:
        "La base giuridica per il caricamento, il trasferimento al nostro fornitore di modelli IA e l’esame del tuo documento e dei tuoi dati di pagamento è il tuo consenso esplicito (art. 6, par. 1, lett. a GDPR). Il confronto del volto nel selfie con la foto del documento può costituire un trattamento di dati biometrici (art. 9, par. 1 GDPR); per questo ti chiediamo un consenso esplicito separato (art. 9, par. 2, lett. a GDPR). La decisione automatizzata è consentita perché vi acconsenti esplicitamente (art. 22, par. 2, lett. c e par. 4 GDPR). Dai entrambi i consensi spuntando due caselle separate, non preselezionate; senza entrambi non accettiamo alcun caricamento. Registriamo quale versione del testo di consenso hai accettato e quando. Se non acconsenti, l’unica conseguenza è che aspetti la fine dei 7 giorni.",
      rights:
        "Hai il diritto di ottenere l’intervento umano, di esprimere la tua opinione e di contestare la decisione (art. 22, par. 3 GDPR). Se Thea respinge la tua verifica, ti comunichiamo il motivo via e-mail. Puoi quindi chiedere un riesame nella pagina delle chiavi API e spiegarci perché la decisione è sbagliata: una persona, il gestore del servizio, riesamina personalmente la decisione e ti invia l’esito via e-mail. Puoi chiedere un esame umano anche via e-mail. Gli altri diritti sono elencati nella sezione «I tuoi diritti in materia di protezione dei dati».",
      withdrawal:
        "Puoi revocare i tuoi consensi in qualsiasi momento con effetto per il futuro, via e-mail o eliminando il tuo account. Se la decisione non è ancora stata presa, cancelliamo l’e-mail con le tue immagini senza esaminarla. Se la verifica ha già sbloccato la tua API, lo sblocco termina e tornano a valere le regole normali: l’API si sblocca 7 giorni dopo il tuo primo pagamento con carta. La revoca non pregiudica la liceità del trattamento effettuato prima.",
      retention:
        "Subito dopo la decisione, positiva o negativa, cancelliamo l’e-mail con le tue immagini da tutte le cartelle della casella di revisione. Anthropic cancella la richiesta di verifica dopo il periodo di conservazione previsto dalle sue condizioni commerciali. Conserviamo solo la decisione, il motivo in caso di rifiuto, il tipo di documento, se era allegato un selfie, le date di invio, decisione e cancellazione, la versione e l’ora dei tuoi consensi e un hash SHA-256 del file del documento. Dall’hash non si può ricostruire l’immagine; lo usiamo solo per riconoscere lo stesso file di documento su più account. Conserviamo questi dati finché esiste il tuo account e li cancelliamo insieme a esso. La base giuridica di questa conservazione, del limite giornaliero e della prova del tuo consenso (art. 7, par. 1 GDPR) è il nostro legittimo interesse a prevenire frodi nei pagamenti e chargeback (art. 6, par. 1, lett. f GDPR). Puoi opporti ai sensi dell’art. 21 GDPR.",
    },
    guestMedia: {
      title: "Contenuti multimediali creati senza account",
      description:
        "Conserviamo sui nostri server le immagini, gli audio e i video generati senza account, anche in modalità in incognito, per permetterti di visualizzarli e scaricarli. Se non crei un account, eliminiamo automaticamente questi file dopo 4 mesi.",
    },
    thirdPartySites: {
      title: "Siti web di terze parti",
      description:
        "Il nostro servizio può contenere link a siti di terze parti. Non siamo responsabili di come questi siti trattano i dati personali. Ti invitiamo a consultare le rispettive informative sulla privacy.",
    },
    children: {
      title: "Minori",
      description:
        "Il servizio è destinato a persone dai 13 anni in su. Non raccogliamo consapevolmente dati di minori di 13 anni. Se veniamo a sapere che è successo, li cancelliamo.",
      consent:
        "Quando trattiamo dati sulla base del consenso, per esempio per la newsletter, il consenso di una persona con meno di 16 anni è valido solo se prestato o autorizzato da chi esercita la responsabilità genitoriale (art. 8 GDPR).",
      adult:
        "I modelli senza censura sono riservati agli adulti. Prima del primo utilizzo confermi una sola volta di avere almeno 18 anni. Registriamo che lo hai confermato, quando e quale versione del testo di conferma hai accettato, insieme al tuo account o, se non hai un account, alla sessione del tuo browser. Puoi revocare la conferma nelle impostazioni.",
    },
    changes: {
      title: "Modifiche a questa informativa",
      description:
        "Possiamo aggiornare periodicamente questa informativa sulla privacy. Ti comunicheremo ogni modifica significativa.",
    },
    controller: {
      description:
        "Il titolare del trattamento dei tuoi dati ai sensi del GDPR è {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Conformità al GDPR",
      description:
        "Per gli utenti dell’Unione europea rispettiamo i diritti previsti dal GDPR. Puoi esportare i tuoi dati in qualsiasi momento dalle impostazioni. Cosa succede quando elimini l’account e per quanto tempo conserviamo gli altri dati è descritto nella sezione Periodi di conservazione e cancellazione. Conserviamo le statistiche anonime aggregate. Contattaci per ciò che non puoi fare dalle impostazioni.",
    },
  },
  post: {
    title: "Informativa sulla privacy",
    description: "Endpoint dell’informativa sulla privacy",
    form: {
      title: "Configurazione dell’informativa sulla privacy",
      description: "Configura i parametri dell’informativa sulla privacy",
    },
    response: {
      title: "Risposta",
      description: "Dati restituiti dall’informativa sulla privacy",
    },
    errors: {
      unauthorized: {
        title: "Non autorizzato",
        description: "Devi autenticarti",
      },
      validation: {
        title: "Errore di convalida",
        description: "Parametri della richiesta non validi",
      },
      server: {
        title: "Errore del server",
        description: "Si è verificato un errore interno del server",
      },
      unknown: {
        title: "Errore sconosciuto",
        description: "Si è verificato un errore sconosciuto",
      },
      network: {
        title: "Errore di rete",
        description: "Si è verificato un errore di rete",
      },
      forbidden: {
        title: "Accesso negato",
        description: "Non hai i permessi per accedere",
      },
      notFound: {
        title: "Risorsa non trovata",
        description: "La risorsa richiesta non esiste",
      },
      conflict: {
        title: "Conflitto",
        description: "Si è verificato un conflitto di dati",
      },
    },
    success: {
      title: "Operazione riuscita",
      description: "Operazione completata",
    },
  },
};
