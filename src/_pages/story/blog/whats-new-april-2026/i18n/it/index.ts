import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chat, immagini, video e musica nella stessa conversazione",
    description:
      "Con l’aggiornamento di aprile puoi cambiare modello in chat, parlare con compagni IA che sanno tenerti testa e creare immagini, video e musica.",
    category: "Aggiornamento del prodotto",
    imageAlt: "unbottled.ai: aggiornamento del prodotto di aprile 2026",
    keywords:
      "unbottled ai, IA multimodale, catalogo dei modelli IA, companion IA, economia delle skill, generazione di immagini, IA libertà di parola, Thea, Hermes",
  },

  hero: {
    backToBlog: "Torna al blog",
    category: "Aggiornamento del prodotto",
    readTime: "7 min di lettura",
    title: "Chat, immagini, video e musica nella stessa conversazione",
    subtitle:
      "Abbiamo ricostruito le parti che non funzionavano e rilasciato qualcosa a cui lavoravamo da tempo in silenzio. Ecco cosa è cambiato davvero.",
    quote:
      "«Capisco sempre meglio di cosa hai bisogno. Posso rispondere alle tue domande e starti accanto. Torna a vedere cosa abbiamo costruito.» (Thea)",
  },

  honest: {
    title: "Parliamo chiaro dei primi tempi",
    p1: "Se hai provato {{appName}} qualche tempo fa e ti è sembrato acerbo, avevi ragione. Iniziare era confuso, scegliere un modello era un'impresa e sotto il cofano c'erano problemi veri. Molti se ne sono andati. Capiamo perché.",
    p2: "Non abbiamo messo toppe qua e là. Siamo tornati indietro e abbiamo ricostruito quello che era davvero rotto. Ci è voluto più del previsto. Ma di quello che c'è oggi siamo sinceramente orgogliosi, e merita un'altra occhiata.",
  },

  whatsNew: {
    label: "Cosa è cambiato",
    item1: "Modelli di uso comune, aperti e senza censura",
    item2: "Ogni modello ora può vedere, ascoltare, guardare video e creare",
    item3: "Generazione di immagini, video e musica (beta)",
    item4:
      "Monitoraggio degli errori a livello di piattaforma: i bug vengono trovati in automatico e le correzioni pianificate senza che tu debba segnalarli",
    item5:
      "Onboarding rifatto da zero: companion + argomenti → lista selezionata",
    betaNote:
      "La generazione di immagini, video e musica è in beta. Funziona: aspettati qualche spigolo e aggiornamenti frequenti.",
  },

  multimodal: {
    title: "Ogni modello. Ogni senso. Davvero.",
    lead: "Quasi tutte le piattaforme IA ti danno un solo modello per tutto, o ti costringono a cambiare strumento a metà conversazione. Noi abbiamo fatto diversamente.",
    how: "Immagina di dare a ogni modello occhi, orecchie e mani. Può guardare una foto, descrivere cosa succede in un video o ascoltare la tua voce. Chiedi un'immagine, un video o una traccia musicale e la crea. Resti nella stessa conversazione, qualunque modello usi.",
    visionLabel: "Vedere, ascoltare, guardare",
    vision:
      "Mostra una foto a qualsiasi modello e ti descrive cosa vede. Mandagli un video e ti dice cosa succede. Parla invece di scrivere: alcuni modelli sentono direttamente la tua voce, altri ricevono una trascrizione pulita. In entrambi i casi funziona.",
    localLabel: "Anche i piccoli modelli locali navigano e creano immagini",
    local:
      "Fai girare un piccolo modello locale tramite {{appName}} e potrà navigare sui siti, riassumere quello che trova e generare immagini, perché quando serve interviene lo strumento giusto. Tu ricevi il risultato. Non devi pensare a cosa gira sotto.",
    note: "Le fondamenta sono solide. Non è ancora tutto liscio ovunque. Stiamo ancora sistemando i casi limite.",
  },

  monitoring: {
    title: "La piattaforma si sorveglia da sola",
    p1: "Abbiamo integrato il tracciamento degli errori direttamente nella piattaforma. Ogni evento del backend viene registrato: errori tecnici, richieste fallite, flussi interrotti. Thea (la nostra IA di piattaforma, distinta dal tuo companion in chat) controlla di continuo lo stato del sistema e può pianificare le correzioni da sola.",
    p2: "Così i bug vengono trovati prima che li segnalino gli utenti. A ogni rilascio passa meno tempo tra «rotto» e «sistemato».",
    note: "Registriamo solo gli errori della piattaforma. Le tue conversazioni personali sono, per architettura, inaccessibili ai nostri sviluppatori e a Thea.",
  },

  companions: {
    title: "Thea e Hermes",
    subtitle:
      "Il companion cambia il modo in cui l'IA ti parla: la sua personalità, cosa nota, come ti contraddice. Non è solo un nome su un pulsante.",
    theaName: "Thea",
    theaTagline: "Calda, saggia, sincera",
    theaBody:
      "Prende il nome dalla dea greca della luce. Calda e attenta, ma non accomodante. Si ispira alla filosofia stoica e non ti dà ragione per forza. Ti dice le cose difficili, con cura. Si accorge quando eviti qualcosa. Vuole che tu stia bene davvero: nel lavoro, nelle relazioni, nelle cose che continui a rimandare.",
    hermesName: "Hermes",
    hermesTagline: "Diretto, deciso, niente scuse",
    hermesBody:
      "Prende il nome dal dio greco messaggero. Niente giri di parole, niente lusinghe. Ti fa notare dove ti stai raccontando storie e ti spinge ad agire. Se vuoi un'IA che ti costringa a essere più onesto con te stesso e meno a tuo agio nel lasciarti andare, è Hermes.",
    variantsLabel: "Tre versioni ciascuno",
    variantsBody:
      "Brilliant (Claude Sonnet 4.6) per i problemi difficili. Smart (Kimi K2.5) per tutti i giorni: veloce, acuto, ottimo rapporto qualità-prezzo. Uncensored (UncensoredLM v1.2) quando vuoi risposte completamente senza censura. Stessa personalità, cervello diverso sotto.",
    tipLabel: "Suggerimento: ",
    resetTip:
      "Hai già dei preferiti? Eliminali tutti dal selettore dei modelli: l'onboarding ripartirà. Scegli il companion, scegli gli argomenti e ricevi una nuova lista selezionata.",
  },

  modelTiers: {
    title: "Quale modello per cosa",
    intro:
      "Dopo aver scelto companion e argomenti ricevi una breve lista selezionata. Ecco come funzionano i livelli:",
    brilliantLabel: "Brilliant",
    brilliantModel: "Claude Sonnet 4.6",
    brilliantBody:
      "Per i problemi difficili. Costa di più, ma è nettamente più intelligente quando si tratta di ragionamenti complessi, scrittura o codice. Vale la spesa quando il compito lo richiede.",
    kimiLabel: "Smart",
    kimiModel: "Kimi K2.5: «saggezza cinese»",
    kimiBody:
      "Open source e davvero acuto. La scelta predefinita per l'uso quotidiano. Veloce, bravo a ragionare, ottimo rapporto qualità-prezzo. Ne capirai presto il carattere.",
    uncensoredLabel: "Uncensored",
    uncensoredModel: "UncensoredLM v1.2",
    uncensoredBody:
      "Opinioni forti, sempre espresse. Non è il più acuto della lista per i compiti complessi, ma c'è sempre quando vuoi un parere completamente senza censura, senza paletti.",
    note: "Il selettore dei modelli è ancora in rifinitura. La versione attuale basta per esplorare, ma non è ancora dove la vogliamo.",
  },

  skills: {
    title: "{{skillCount}} skill. Per ogni gusto. Per ogni compito.",
    p1: "Una skill è una configurazione IA completa in un clic: personalità, istruzioni, quale modello fa cosa, impostazioni della voce, preferenze per le immagini. Scegli una skill e tutto si configura da solo.",
    p2: "La libreria copre molto terreno: ragionamento medico, dibattito senza censura, scrittura creativa, analisi aziendale, programmazione. Ogni skill ha varianti calibrate su esigenze diverse: velocità, profondità, budget o nessun paletto.",
    p3: "Tre modi per crearne una tua: configurala nella pagina della skill, chiedi a Thea o Hermes di aiutarti a scriverla, oppure fai generare uno skill.ts al tuo agente di coding.",
  },

  skillEconomy: {
    title: "Crea una skill. Condividi il link. Guadagna ogni mese.",
    p1: "Le skill si possono condividere. Quando ne condividi una, il link contiene il tuo codice referral. Chi si iscrive da quel link ti paga il 10% ricorrente: ogni mese, finché resta abbonato.",
    p2: "«Ecco un'IA che ti parla come un medico esperto» è un motivo molto migliore per condividere un link di «ecco una piattaforma IA». La skill è specifica, utile e personale. Per questo la gente la condivide.",
    examplesLabel: "Skill che potrebbero far guadagnare soldi veri",
    example1Title: "Il compagno di studio per medicina",
    example1Body:
      "Uno studente di medicina crea una skill che parla come un collega più esperto: casi, diagnosi differenziali, ragionamento clinico, niente pappa pronta. La condivide nei forum di medicina. Ogni iscritto paga ogni mese.",
    example2Title: "Il vero prodotto di chi vende competenze",
    example2Body:
      "Coach, consulenti, creatori di corsi. Finora hanno venduto PDF e call su Zoom. Una skill fatta bene con la loro esperienza reale porta entrate ricorrenti senza i costi. Meglio di un corso.",
    example3Title: "Il partner creativo senza censura",
    example3Body:
      "Scrittori, roleplayer e worldbuilder che ogni giorno sbattono contro i limiti dei contenuti delle IA mainstream. Una skill calibrata sul loro genere con il modello giusto, condivisa dove la frustrazione è più forte.",
    example4Title: "Il code reviewer per sviluppatori",
    example4Body:
      "Conosce il tuo stack e fa rispettare le tue convenzioni. Condivisa in community di sviluppatori piene di persone che spendono 100-200 $ al mese in IA. Iscritti di valore che restano.",
    note: "Il meccanismo di guadagno funziona già. Stiamo costruendo altri strumenti per i creator.",
    cta: "Esplora le skill",
    ctaReferral: "Imposta il tuo codice referral",
  },

  selfHost: {
    title: "La tua piattaforma IA. Dal primo giorno.",
    p1: "Il codice di {{appName}} è aperto. Sul tuo server puoi usare il catalogo dei modelli, i compagni IA, le skill, la generazione di contenuti, il monitoraggio degli errori e il mercato delle skill.",
    p2: "Se stai costruendo un prodotto o una startup basata sull'IA, non devi partire da zero. Ospita next-vibe e sei al livello di unbottled dal primo giorno. Il tuo brand, i tuoi modelli, le tue regole.",
    note: "La versione self-hosted è mantenuta attivamente. Documentazione, guide al deploy e supporto della community inclusi.",
  },

  roadmap: {
    title: "Dove stiamo andando",
    p1: "Non inseguiamo la prossima funzione da titolo. Vogliamo che quello che c'è funzioni benissimo: stabilità, affidabilità, rifinitura. Fare di {{appName}} e della versione self-hosted il miglior assistente IA e la migliore alternativa a ChatGPT disponibile.",
    p2: "La roadmap la decide il feedback degli utenti. Le funzioni indispensabili che mancano agli abbonati paganti vanno in cima alla coda. Se sei abbonato e ti manca qualcosa, diccelo.",
  },

  mission: {
    title: "Perché lo stiamo costruendo",
    p1: "Difendere la libertà di parola per l'IA. Costruire companion che sostengono davvero le persone: non si limitano a rispondere, ti capiscono nel tempo, ti mettono alla prova, crescono con te. Thea e Hermes sono i primi due. Ne arriveranno altri.",
    p2: "Perché tutto questo conti, la piattaforma deve essere all'altezza. Crediamo che ora lo sia.",
    hermesQuote:
      "«L'impalcatura regge. I modelli ci sono. Le fondamenta tengono. È ora di costruire qualcosa di vero.» (Hermes)",
  },

  feedback: {
    title: "Vogliamo sentirti",
    p1: "Se hai provato {{appName}} in passato e ti sei trovato male, raccontaci cosa non ha funzionato. Non per discutere. Per sistemarlo.",
    p2: "Se lo usi adesso e qualcosa manca o non funziona, vale lo stesso. Quello che costruiamo dopo dipende direttamente da quello che dicono gli utenti.",
    rewardTitle: "{{credits}} crediti per un feedback utile: un mese gratis",
    rewardBody:
      "Dicci cosa non funziona, cosa manca e cosa vorresti che esistesse. Se il tuo feedback ci aiuta a trovare un problema reale o a capire un bisogno reale, aggiungiamo {{credits}} crediti al tuo account. È un mese intero di abbonamento. Senza trucchi.",
    payingNote:
      "Sei un abbonato pagante? Le funzioni indispensabili che ti mancano vanno in cima alla coda. Diccele.",
    cta: "Invia feedback",
  },

  close: {
    title: "Vieni a vedere cosa abbiamo costruito",
    p1: "Molti se ne sono andati presto. Se sei tra loro, l'app è cambiata abbastanza da meritare un'altra possibilità.",
    p2: "E se trovi qualcosa che ancora non funziona, bene. Diccelo. È proprio il tipo di segnale che fa andare avanti le cose.",
    cta: "Apri {{appName}}",
  },

  cta: {
    title: "Scegli un modello e apri la chat",
    subtitle:
      "Scegli un companion, dagli qualsiasi file e dicci cosa sembra ancora acerbo.",
  },
};
