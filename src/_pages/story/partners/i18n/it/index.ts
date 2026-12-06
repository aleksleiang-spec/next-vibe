import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title:
      "Programma partner {{appName}}: {{directPct}} ricorrente, senza tetto",
    category: "Partner",
    description:
      "Creator, newsletter e directory: guadagna il {{directPct}} su ogni acquisto portato su {{appName}}. Ricorrente, senza limiti. Pagamento in crediti o BTC/USDC.",
    imageAlt: "Programma partner {{appName}}",
    keywords:
      "{{appName}}, programma di affiliazione, programma partner, affiliazione AI senza censura, commissione ricorrente, programma per creator, sponsorizzazione newsletter",
  },
  hero: {
    eyebrow: "Programma partner",
    title:
      "Il tuo pubblico vuole un’IA che risponde. Guadagna quando gliela fai scoprire.",
    subtitle:
      "Ricevi il {{directPct}} di ogni acquisto, finché continuano a pagare. Senza tetto. Usa un link tracciato per ogni video, numero della newsletter o scheda, così sai quale porta nuovi clienti.",
    ctaPrimary: "Ottieni il tuo link partner",
    ctaSecondary: "Leggi le condizioni",
  },
  facts: {
    commission: "di ogni acquisto, ricorrente",
    capValue: "Senza tetto",
    cap: "su referral e guadagni",
    holdValue: "{{holdDays}} giorni",
    hold: "periodo di rimborso, poi sono tuoi",
    minPayout: "prelievo minimo",
  },
  audience: {
    label: "Per chi è",
    title: "Pensato per chi parla già di AI",
    intro:
      "Se il tuo pubblico si scontra con rifiuti, filtri o prezzi proibitivi, hai già l'argomento giusto. Noi ti diamo il link e i numeri.",
    creators: {
      title: "Creator",
      body: "YouTube, TikTok, live. Metti un link per video nella descrizione. Vedi quale video porta utenti paganti, non solo clic.",
    },
    newsletters: {
      title: "Newsletter e blog",
      body: "Un link per numero o articolo. I lettori che si registrano restano attribuiti a te, così una sola menzione continua a rendere.",
    },
    directories: {
      title: "Directory e siti di recensioni",
      body: "Inseriscici con il tuo link. Ogni utente che si registra dalla tua scheda resta legato a te per sempre.",
    },
  },
  steps: {
    label: "Come funziona",
    title: "Operativo in cinque minuti",
    intro:
      "Nessuna candidatura, nessuna coda di approvazione, nessun pubblico minimo.",
    step1: {
      title: "Crea un account gratuito",
      body: "Registrati. Subito dopo si apre la pagina referral.",
    },
    step2: {
      title: "Scegli un codice, poi un link per ogni contenuto",
      body: "Scegli il tuo codice referral una volta sola. Poi crea un link tracciato per ogni video, numero o scheda. Ognuno conta le sue visite, registrazioni e guadagni.",
    },
    step3: {
      title: "Condividilo",
      body: "Descrizione, commento fissato, footer della newsletter, scheda in directory. Chiunque si registra da lì è tuo.",
    },
    step4: {
      title: "Guadagna su ogni acquisto",
      body: "Il {{directPct}} di ogni pagamento di abbonamento e di ogni pacchetto di crediti che acquistano. Dopo i {{holdDays}} giorni del periodo di rimborso diventa credito da spendere o prelevare.",
    },
  },
  terms: {
    label: "Le condizioni",
    title: "Tutto quello che decide quanto guadagni",
    intro:
      "Nessun livello da raggiungere. Tutto ciò che decide quanto guadagni è in questa tabella.",
    rows: {
      commission: {
        term: "Commissione",
        value:
          "Il {{directPct}} di ogni acquisto degli utenti che porti: abbonamenti e pacchetti di crediti.",
      },
      duration: {
        term: "Durata",
        value:
          "Ricorrente, finché continuano a pagare. Una volta che qualcuno si registra tramite il tuo link, resta tuo.",
      },
      cap: {
        term: "Tetto",
        value: "Nessuno. Né sugli utenti né sui guadagni.",
      },
      hold: {
        term: "Periodo di rimborso",
        value:
          "I nuovi guadagni restano in sospeso per {{holdDays}} giorni. Un rimborso o uno storno in quel periodo li annulla. Dopo, sono confermati.",
      },
      payout: {
        term: "Pagamento",
        value:
          "Spendi i guadagni confermati come crediti 1:1, oppure prelevali in BTC o USDC.",
      },
      minimum: {
        term: "Prelievo minimo",
        value:
          "{{minPayout}}. I pagamenti in cripto vengono elaborati entro {{cryptoPayoutHours}} ore dall'approvazione.",
      },
      second: {
        term: "Secondo livello",
        value:
          "Quando una persona che hai portato porta a sua volta altri utenti, guadagni anche il {{level2Pct}} di quello che pagano.",
      },
      tracking: {
        term: "Tracciamento",
        value:
          "Codice referral più tag UTM su ogni link. Visite, registrazioni, utenti paganti e guadagni per link, in tempo reale sulla tua pagina referral.",
      },
    },
  },
  product: {
    label: "Dove li mandi",
    title: "Una piattaforma AI che il tuo pubblico può consigliare davvero",
    intro: "Facile da proporre, perché risolve ciò di cui la gente si lamenta.",
    choice: {
      title: "Modelli mainstream, aperti e senza censura",
      body: "I modelli più noti accanto a quelli aperti e senza censura, in un'unica chat. I senza censura sono di due tipi: modelli mainstream a cui sono stati tolti i rifiuti, e UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream. Gli utenti cambiano modello quando vogliono.",
    },
    control: {
      title: "Il livello di filtro lo scelgono loro",
      body: "Nessun rifiuto silenzioso deciso al posto loro. Ogni utente sceglie quanto filtro vuole.",
    },
    free: {
      title: "Gratis per iniziare",
      body: "I nuovi utenti provano la chat senza carta. Un sì facile per il tuo pubblico, una conversione facile per te. Sviluppatori: l'API richiede un piano qualsiasi, da {{subPrice}} al mese.",
    },
  },
  press: {
    label: "Recensito da",
    title: "Messo alla prova su un progetto vero",
    intro:
      "Testate indipendenti ci hanno messo al lavoro e hanno pubblicato i risultati.",
    items: {
      tudoSobreIa: {
        meta: "Brasile · novembre 2026",
        body: "Hanno creato la loro mascotte e un film di 50 secondi con i nostri modelli di immagini, video, voce e musica. Verdetto: ne vale la pena per chi crea contenuti.",
        link: "Leggi la recensione (in portoghese)",
      },
      companaya: {
        meta: "Recensioni app IA · novembre 2026",
        body: "Hanno testato catalogo modelli, fascia senza censura, crediti gratis e costo mensile reale rispetto alle app di compagnia. Voto: 7,9/10, 5/5 per la scelta di modelli.",
        link: "Leggi la recensione (in inglese)",
      },
    },
  },
  faq: {
    label: "FAQ",
    title: "Le domande dei partner",
    items: {
      audience: {
        q: "Serve un pubblico minimo?",
        a: "No. Nessuna candidatura, nessun numero minimo di follower. Un lettore che si abbona ti paga ogni mese in cui resta.",
      },
      counts: {
        q: "Cosa conta come acquisto?",
        a: "Ogni pagamento di abbonamento e ogni pacchetto di crediti acquistato da un utente che hai portato. Anche i rinnovi contano, ogni volta.",
      },
      attribution: {
        q: "Quanto dura l'attribuzione?",
        a: "Per sempre. Quando qualcuno si registra tramite il tuo link, resta collegato al tuo account. Nessun cookie che scade dopo la registrazione.",
      },
      placements: {
        q: "Posso tracciare ogni contenuto separatamente?",
        a: "Sì. Crea un link tracciato per ogni video, numero o scheda nella tua pagina referral. Ognuno mostra visite, registrazioni, utenti paganti e guadagni.",
      },
      refunds: {
        q: "Cosa succede in caso di rimborso?",
        a: "I guadagni restano in sospeso per {{holdDays}} giorni. Se in quel periodo l'acquisto viene rimborsato o stornato, il guadagno viene annullato. Dopo, è tuo.",
      },
      payout: {
        q: "Come vengo pagato?",
        a: "I guadagni confermati arrivano come crediti da spendere sulla piattaforma. Oppure richiedi un prelievo in BTC o USDC da {{minPayout}}, elaborato entro {{cryptoPayoutHours}} ore dall'approvazione.",
      },
    },
  },
  cta: {
    title: "Il tuo link è a cinque minuti da qui.",
    subtitle:
      "Account gratuito. Nessuna approvazione. Il {{directPct}} di ogni acquisto, ricorrente, senza tetto.",
    primary: "Ottieni il tuo link partner",
    secondary: "Come funzionano i referral",
  },
};
