import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Condizioni di servizio | {{appName}}",
    category: "Informazioni legali",
    description:
      "Condizioni di servizio di {{appName}}: abbonamenti, pacchetti crediti senza scadenza, recesso di 14 giorni, uso consentito e legge tedesca.",
    imageAlt: "Condizioni di servizio",
    keywords:
      "condizioni di servizio, termini e condizioni, accordo con l’utente, condizioni {{appName}}",
    ogTitle: "Condizioni di servizio | {{appName}}",
    ogDescription:
      "Condizioni di servizio di {{appName}}: abbonamenti, pacchetti crediti senza scadenza, recesso di 14 giorni, uso consentito e legge tedesca.",
    twitterTitle: "Condizioni di servizio | {{appName}}",
    twitterDescription:
      "Condizioni di servizio di {{appName}}: abbonamenti, pacchetti crediti senza scadenza, recesso di 14 giorni, uso consentito e legge tedesca.",
  },
  printAriaLabel: "Stampa le condizioni di servizio",
  onThisPage: "In questa pagina",
  printButton: "Stampa",
  title: "Condizioni di servizio",
  lastUpdated: "Ultimo aggiornamento: 8 dicembre 2026",
  bindingVersionNotice:
    "Questa traduzione è fornita a titolo informativo. Fa fede la versione in lingua tedesca.",
  introduction:
    "Queste condizioni disciplinano l’uso della piattaforma di chat con IA {{appName}}, fornita da {{operator}}, in Germania.",
  sections: {
    agreement: {
      title: "Accettazione delle condizioni",
      content:
        "Quando crei un account accetti queste condizioni d’uso. Se usi {{appName}} senza account, trovi il link alle condizioni accanto alla casella in cui scrivi i messaggi. Inviando un messaggio, accetti le condizioni.",
    },
    description: {
      title: "Descrizione del servizio",
      content:
        "{{appName}} offre accesso a modelli di chat IA senza censura di diversi fornitori. Offriamo piani gratuiti e a pagamento con funzionalità e limiti di utilizzo differenti. I modelli di IA possono dare risposte errate o incomplete. Verifica le informazioni importanti prima di farvi affidamento.",
    },
    age: {
      title: "Età minima e minori",
      content:
        "Per usare {{appName}} devi avere almeno 13 anni. I modelli senza censura, compresi i modelli abliterati, e i contenuti per adulti sono riservati ai maggiorenni (dai 18 anni in su). Prima di usare per la prima volta un modello senza censura, confermi una sola volta di avere almeno 18 anni. Se sei più giovane, non puoi dare questa conferma né richiedere contenuti per adulti.",
      minors:
        "Se hai meno di 18 anni, puoi concludere contratti a pagamento (abbonamenti e pacchetti di crediti) solo con il consenso dei genitori o di un altro rappresentante legale (§§ 106 e seguenti del codice civile tedesco, BGB). Se hai meno di 16 anni, il consenso al trattamento dei tuoi dati, per esempio per la newsletter, è valido solo se prestato o autorizzato da chi esercita la responsabilità genitoriale (art. 8 GDPR). I dettagli sono nell'informativa sulla privacy.",
    },
    subscriptions: {
      title: "Abbonamenti e fatturazione",
      plans: {
        title: "Piani di abbonamento",
        content:
          "Offriamo abbonamenti su più livelli e pacchetti di crediti. I pacchetti di crediti non scadono mai, neppure al termine dell’abbonamento.",
      },
      billing: {
        title: "Fatturazione",
        content:
          "Gli abbonamenti si pagano ogni mese o ogni anno. Anche con il piano annuale i crediti vengono accreditati ogni mese. I pacchetti di crediti sono ricariche acquistabili singolarmente da chi ha un abbonamento attivo e non scadono mai. I nuovi pagamenti con carta passano tramite Whop, quelli in criptovalute tramite NOWPayments. Gli abbonamenti sottoscritti in precedenza tramite Stripe continuano a essere addebitati da Stripe finché non terminano o non vengono trasferiti su Whop.",
      },
      cancellation: {
        title: "Disdetta",
        content:
          "Puoi disdire l’abbonamento in qualsiasi momento. La disdetta ha effetto alla fine del periodo di fatturazione in corso. I pacchetti di crediti non sono rimborsabili, salvo nei casi in cui si applichi il diritto di recesso previsto dalla legge (vedi la sezione Diritto di recesso dei consumatori). I diritti previsti dalla legge in caso di difetti restano fermi. Ai professionisti si applica anche la sezione su responsabilità e rimedi per difetti nei contratti con i professionisti.",
      },
    },
    withdrawal: {
      title: "Diritto di recesso dei consumatori",
      intro:
        "Se sei un consumatore ai sensi del § 13 del codice civile tedesco (BGB), hai diritto per legge di recedere dai contratti di acquisto di pacchetti di crediti e di abbonamento che concludi con noi tramite {{appName}}, secondo quanto indicato nella seguente informativa sul diritto di recesso.",
      notice: {
        title: "Informativa sul diritto di recesso",
        right:
          "Hai il diritto di recedere dal contratto entro quattordici giorni senza indicarne il motivo. Il periodo di recesso è di quattordici giorni dalla data di conclusione del contratto.",
        exercise:
          "Per esercitare il diritto di recesso devi informarci ({{operator}}, {{address}}, email: {{email}}) della tua decisione di recedere dal contratto mediante una dichiarazione inequivocabile, ad esempio con una lettera inviata per posta o un’email. Puoi usare il modulo tipo riportato qui sotto, ma non è obbligatorio. È sufficiente una semplice email.",
        deadline:
          "Per rispettare il termine di recesso, è sufficiente inviare la comunicazione relativa all’esercizio del diritto prima della scadenza del periodo di recesso.",
      },
      effects: {
        title: "Effetti del recesso",
        refund:
          "Se recedi dal contratto, ti rimborseremo tutti i pagamenti ricevuti senza indebito ritardo e comunque entro quattordici giorni dalla data in cui riceviamo la tua comunicazione di recesso. Useremo lo stesso mezzo di pagamento che hai usato per la transazione originaria, salvo diverso accordo espresso con te. Non dovrai sostenere alcun costo per il rimborso.",
        compensation:
          "Se hai chiesto che la prestazione dei servizi inizi durante il periodo di recesso, ci dovrai versare un importo ragionevole, proporzionato alla parte dei servizi già fornita al momento in cui ci comunichi che eserciti il diritto di recesso dal contratto, rispetto al totale dei servizi previsti dal contratto.",
        end: "Fine dell’informativa sul diritto di recesso",
      },
      expiry: {
        title: "Estinzione anticipata del diritto di recesso",
        digitalContent:
          "Per un contratto di fornitura di contenuti digitali senza supporto materiale, il diritto di recesso si estingue ai sensi del § 356, comma 5, BGB se abbiamo iniziato a eseguire il contratto dopo che hai espressamente acconsentito all’inizio dell’esecuzione prima della scadenza del periodo di recesso, hai confermato di sapere che con tale consenso perdi il diritto di recesso all’inizio dell’esecuzione e ti abbiamo fornito una conferma del contratto.",
        services:
          "Per un contratto di prestazione di servizi, il diritto di recesso si estingue ai sensi del § 356, comma 4, BGB se abbiamo fornito integralmente il servizio e abbiamo iniziato a eseguirlo solo dopo che hai dato il tuo consenso espresso e confermato contestualmente di sapere che avresti perso il diritto di recesso una volta eseguito integralmente il contratto.",
        credits:
          "Se il tuo diritto di recesso non si è estinto ai sensi di queste disposizioni, per i crediti vale quanto segue. Rimborsiamo per intero la parte del prezzo corrispondente ai crediti inutilizzati del contratto da cui recedi e li rimuoviamo dal tuo account al momento del recesso. Per i crediti già utilizzati addebitiamo, nei limiti consentiti dalla legge, un importo proporzionale al rapporto tra i crediti utilizzati e quelli acquistati con il contratto. Il recesso da un abbonamento comporta anche la sua cessazione.",
      },
      form: {
        title: "Modulo tipo di recesso",
        intro:
          "(Se intendi recedere dal contratto, compila questo modulo e inviacelo.)",
        recipient: "A {{operator}}, {{address}}, email: {{email}}",
        statement:
          "Con la presente comunico/comunichiamo (*) il recesso dal mio/nostro (*) contratto per la fornitura dei seguenti contenuti digitali (*)/per la prestazione del seguente servizio (*):",
        orderedOn: "Ordinato il (*)/ricevuto il (*)",
        name: "Nome del consumatore o dei consumatori",
        address: "Indirizzo del consumatore o dei consumatori",
        signature:
          "Firma del consumatore o dei consumatori (solo se il modulo è inviato su carta)",
        date: "Data",
        footnote: "(*) Cancellare la dicitura non pertinente.",
        accountHint:
          "Per aiutarci a risalire rapidamente all’acquisto, indica l’indirizzo email del tuo account. Non è un requisito per la validità del recesso.",
      },
    },
    userAccounts: {
      title: "Account utente",
      creation: {
        title: "Creazione dell’account",
        content:
          "Quando crei un account devi fornire informazioni esatte. Sei responsabile della sicurezza delle tue credenziali di accesso.",
      },
      responsibilities: {
        title: "Responsabilità dell’utente",
        content:
          "Sei responsabile delle attività svolte con il tuo account quando ti sono imputabili, per esempio perché hai condiviso le credenziali di accesso o non le hai custodite in modo sicuro. Non puoi condividere l’account con altri o usare il servizio per scopi illeciti.",
      },
    },
    userContent: {
      title: "Contenuti degli utenti",
      ownership: {
        title: "Titolarità dei contenuti",
        content:
          "Mantieni tutti i diritti sulle tue conversazioni e sui tuoi dati. Non rivendichiamo la titolarità dei tuoi contenuti. Solo tu puoi accedere alle tue cartelle private.",
      },
      guidelines: {
        title: "Regole sui contenuti",
        intro:
          "Pur offrendo accesso all’IA senza censura, non puoi usare il servizio per:",
        items: {
          item1: "Svolgere attività illecite",
          item2: "Molestare, minacciare o danneggiare altre persone",
          item3: "Violare diritti di proprietà intellettuale",
          item4:
            "Tentare di accedere alla piattaforma senza autorizzazione o comprometterla",
        },
      },
    },
    illegalUse: {
      title: "Uso illecito e persone reali",
      stance:
        "Non aggiungiamo filtri sui contenuti né meccanismi di rifiuto propri. Decidi tu cosa chiedere, leggere e creare, nel rispetto delle regole sull'età della sezione Età minima e minori. I contenuti offensivi, provocatori o controversi ma leciti sono consentiti. Sei responsabile di ciò che generi e dell'uso che ne fai, in particolare quando lo pubblichi.",
      intro:
        "Alcuni usi sono illeciti a prescindere dal comportamento di un modello. Su {{appName}} sono vietati:",
      items: {
        csam: "Rappresentazioni sessuali di minori in qualsiasi forma, comprese quelle disegnate, di fantasia o generate dall'IA.",
        intimate:
          "Immagini, video o audio intimi o sessuali di una persona reale e identificabile senza il suo consenso, compresi i deepfake.",
        deepfakes:
          "Deepfake o cloni vocali di persone reali spacciati per autentici allo scopo di ingannare, diffamare, molestare o ricattare.",
        impersonation:
          "Spacciarsi per persone, aziende o autorità reali per commettere frodi, phishing o altri raggiri.",
        otherLaw:
          "Qualsiasi altro uso che violi la legge applicabile a te o a noi, per esempio l'istigazione alla violenza.",
      },
      labelling:
        "Se pubblichi immagini, video o audio realistici generati o modificati dall'IA che ritraggono persone, luoghi o eventi reali, indica che sono generati dall'IA quando la legge lo richiede (per esempio ai sensi dell'articolo 50 del regolamento UE sull'IA, AI Act).",
      enforcement:
        "Se veniamo a conoscenza di un uso di questo tipo, possiamo rimuovere i contenuti e chiudere l'account senza preavviso. Quando la legge lo impone, in particolare per il materiale pedopornografico, lo segnaliamo alle autorità.",
    },
    aiOutput: {
      title: "Contenuti generati dall'IA",
      ownership:
        "Non rivendichiamo alcuna titolarità su testi, immagini, video, audio o altri contenuti che generi su {{appName}}. Gli eventuali diritti su tali contenuti spettano a te.",
      licenses:
        "I contenuti sono prodotti da modelli di terze parti. Oltre a queste condizioni si applicano la licenza di ciascun modello e le condizioni del relativo fornitore. Alcuni modelli consentono solo l'uso non commerciale o limitano determinati usi. Questi modelli sono contrassegnati nell'app.",
      copyright:
        "I contenuti generati dall'IA potrebbero non essere protetti dal diritto d'autore e potrebbero somigliare a opere esistenti o a contenuti generati per altri utenti. Sei responsabile di verificare la licenza del modello che utilizzi prima di usarne i contenuti, in particolare per scopi commerciali.",
    },
    providerPolicies: {
      title: "Regole dei fornitori dei modelli",
      compliance:
        "Quando usi modelli di terze parti, in chat o tramite l'API, devi rispettare anche le regole d'uso del fornitore del modello (ad esempio Anthropic, OpenAI o Google).",
      training:
        "Non puoi usare i contenuti generati per sviluppare o addestrare modelli in concorrenza con questi fornitori.",
    },
    intellectualProperty: {
      title: "Proprietà intellettuale",
      content:
        "La piattaforma {{appName}}, compresi il design, le funzionalità e il codice, è tutelata dalla normativa sulla proprietà intellettuale. Non puoi copiare, modificare o distribuire la nostra piattaforma senza autorizzazione.",
    },
    limitation: {
      title: "Limitazione di responsabilità",
      content:
        "Rispondiamo senza limiti in caso di dolo e colpa grave, di lesioni alla vita, all'integrità fisica o alla salute, ai sensi della legge tedesca sulla responsabilità per danno da prodotti (Produkthaftungsgesetz), per i difetti che abbiamo occultato con dolo e quando abbiamo prestato una garanzia. In caso di colpa lieve rispondiamo solo se violiamo un obbligo contrattuale essenziale. Si tratta degli obblighi il cui adempimento rende possibile la corretta esecuzione del contratto e sul cui rispetto puoi normalmente fare affidamento. In tal caso la nostra responsabilità è limitata al danno prevedibile al momento della conclusione del contratto e tipico per questo tipo di contratto. Per il resto, la nostra responsabilità per colpa lieve è esclusa. Queste regole valgono anche per i nostri rappresentanti legali e per le persone di cui ci avvaliamo per eseguire il contratto. I diritti previsti dalla legge in caso di difetti restano fermi. Ai professionisti si applica anche il paragrafo seguente.",
      businessTitle:
        "Responsabilità e rimedi per difetti nei contratti con i professionisti",
      businessLiability:
        "Le regole di responsabilità qui sopra valgono anche per i professionisti ai sensi del § 14 del Codice civile tedesco (BGB). In caso di colpa lieve rispondiamo solo se violiamo un obbligo contrattuale essenziale, nei limiti del danno tipico del contratto e prevedibile al momento della sua conclusione. Restano fermi i casi di responsabilità illimitata indicati sopra.",
      businessWarranty:
        "Le pretese dei professionisti per difetti si prescrivono in un anno dalla data in cui la prescrizione inizia a decorrere per legge. Il termine ridotto non si applica ai difetti che abbiamo occultato con dolo, alle garanzie che abbiamo assunto o alle domande di risarcimento nei casi di responsabilità illimitata indicati sopra. Restano fermi i termini legali inderogabili più lunghi.",
    },
    indemnification: {
      title: "Manleva",
      content:
        "Se un terzo avanza una pretesa nei nostri confronti perché hai violato con colpa queste condizioni o la legge applicabile, per esempio con contenuti che hai pubblicato, ci tieni indenni da tale pretesa. Ciò comprende le spese ragionevoli della nostra difesa legale.",
    },
    termination: {
      title: "Cessazione",
      content:
        "Se violi queste condizioni, possiamo sospendere temporaneamente il tuo account o recedere dal contratto senza preavviso per giusta causa. Per le violazioni meno gravi ti inviamo prima un avvertimento. Puoi eliminare il tuo account in qualsiasi momento dalle impostazioni. Restano salvi i tuoi diritti di legge.",
    },
    changes: {
      title: "Modifica delle condizioni",
      content:
        "Possiamo modificare queste condizioni di servizio per il futuro. Le modifiche si applicano ai contratti che hai già concluso con noi solo se le accetti. Fino ad allora, a tali contratti si applicano le condizioni precedenti.",
    },
    governingLaw: {
      title: "Legge applicabile",
      content:
        "Queste condizioni di servizio sono disciplinate dalla legge della Repubblica federale di Germania. Se sei un consumatore, questa scelta non ti priva della tutela offerta dalle norme inderogabili del paese in cui risiedi abitualmente. Se sei un commerciante (Kaufmann ai sensi del codice di commercio tedesco, HGB), una persona giuridica di diritto pubblico o un patrimonio speciale di diritto pubblico, il foro competente per tutte le controversie derivanti da queste condizioni è quello della sede del gestore a Simbach am Inn, in Germania. In tutti gli altri casi si applica il foro previsto dalla legge.",
    },
  },
  post: {
    title: "Condizioni di servizio",
    description: "Endpoint delle condizioni di servizio",
    form: {
      title: "Configurazione delle condizioni di servizio",
      description: "Configura i parametri delle condizioni di servizio",
    },
    response: {
      title: "Risposta",
      description: "Dati restituiti dalle condizioni di servizio",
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
