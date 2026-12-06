import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfiction e IA: dalla bibbia alla revisione | {{appName}}",
    description:
      "Fanfiction con l'IA fedeli al canone: una bibbia letta dal modello a ogni turno, un controllo di continuità per capitolo e una revisione. Prompt inclusi.",
    category: "Guida alla scrittura",
    imageAlt:
      "Bibbia della storia, controllo di continuità e revisione per fanfiction con l'IA",
    keywords:
      "fanfiction IA, scrivere fanfiction con l'IA, IA per fanfic senza filtri, IA scrittore senza censura, IA per storie senza censura, bibbia della storia IA, continuità IA, fanfic IA, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida alla scrittura",
    readTime: "9 min di lettura",
    title:
      "Fanfiction con l'IA che rispetta il canone: bibbia, controllo, revisione",
    subtitle:
      "Un metodo in quattro passi per fanfiction lunghe con un'IA senza censura, mostrato su un mondo inventato da zero. Ogni prompt è pronto da copiare.",
  },
  intro: {
    lead: "Le fanfiction scritte con l'IA deragliano sempre per gli stessi motivi. Il modello ricorda il canone a metà, i personaggi perdono la loro voce e il giorno sei arriva prima del tre. Un prompt più furbo non basta. Servono una bibbia della storia, un controllo di continuità dopo ogni capitolo e una revisione che guidi tu.",
    p2: "Qui sotto: il metodo in quattro passi, applicato a un mondo inventato per questa guida, con i prompt esatti. Poi: quale dei {{fictionCount}} modelli di narrativa di {{appName}} usare per ogni passo, cosa dicono gli archivi e il diritto d'autore delle fanfiction scritte con l'aiuto dell'IA, e dove il metodo mostra ancora i suoi limiti.",
  },
  problems: {
    title: "Perché le fanfiction lunghe con l'IA si sfaldano",
    intro: "Quattro difetti, tutti risolvibili con la struttura.",
    canon:
      "Il canone che scivola. Il modello conosce il fandom a pezzi e riempie i buchi con invenzioni molto sicure di sé. Un colore degli occhi sbagliato nel capitolo due diventa una sottotrama nel dieci.",
    voice:
      "Personaggi fuori ruolo. Senza una guida scritta alla voce, alla lunga tutti parlano come lo stesso narratore educato.",
    timeline:
      "Cronologia spezzata. Le chat lunghe spingono i primi capitoli fuori dalla memoria del modello. Gli eventi si ripetono o arrivano nell'ordine sbagliato.",
    soften:
      "Canone ammorbidito. Se l'opera originale ha guerra, lutto o un cattivo brutale, gli assistenti mainstream tagliano. Un modello senza censura scrive il canone cupo com'è.",
  },
  example: {
    title: "L'esempio: un mondo originale",
    intro:
      "Usiamo una serie inventata, così non prendiamo in prestito i personaggi di nessuno.",
    premise:
      "Tidewater Lanterns è una serie immaginaria su un faro sull'isola di Gullrock. Nel canone l'apprendista Wren lascia l'isola dopo che la guardiana Maren Hale muore in una tempesta. La nostra fanfiction è un universo alternativo: Wren resta e tiene accesa la luce da sola. Per ragazzi. Lutto, tempeste, una morte fuori scena.",
    note: "Metti il tuo fandom al posto dell'esempio. La struttura resta la stessa: i fatti del canone che non romperai, il punto in cui la tua storia si separa e le regole di ogni personaggio.",
  },
  workflow: {
    title: "Il metodo in quattro passi",
    intro: "Una chat per ogni storia. Prima la bibbia, poi i capitoli.",
    branch:
      "Prima di una scena delicata, apri il menu di un messaggio e crea un ramo della conversazione da lì. Il filo originale resta com'era, il ramo prova l'altra versione. Per confrontare i modelli, rigenera una singola risposta con un altro modello dallo stesso menu.",
    illustrative:
      "Tutti i prompt di questa pagina sono input di esempio scritti da noi. Non mostriamo risposte dei modelli: cambiano da modello a modello e da un'esecuzione all'altra.",
  },
  bible: {
    title: "Scrivi la bibbia della storia",
    body: "La bibbia è l'unica fonte di verità che il modello legge a ogni turno. Tienila abbastanza corta da inviarla ogni volta, più o meno una pagina. I fatti vanno scritti come regole, non come prosa.",
    filename: "bibbia-storia.txt",
    template:
      "BIBBIA DELLA STORIA: Tidewater Lanterns, \"Tenere la luce\" (AU)\nFonte: serie inventata (esempio per questa guida)\n\nBIVIO\nCanone, stagione 2, episodio 9: Wren lascia Gullrock dopo il funerale di Maren.\nQuesta storia: Wren resta e tiene la luce da sola.\n\nPUBBLICO: ragazzi. Lutto, tempeste, una morte fuori scena. Niente di esplicito.\n\nFATTI DEL CANONE (mai modificare)\n- Maren Hale ha custodito il faro di Gullrock per 22 anni. È morta nella tempesta di ottobre.\n- La lampada va a olio. La radio dell'isola è muta dall'episodio 4.\n- Wren ha 17 anni, è mancina e ha paura della cantina.\n\nPERSONAGGI\n- Wren: frasi brevi, umorismo asciutto, non dice mai \"sto bene\".\n  Vuole: dimostrare di saper tenere la luce. Segreto: ha mancato l'allerta tempesta.\n- Tobias Reed: contrabbandiere. Educato. Mente solo sulle piccole cose.\n\nCRONOLOGIA\nGiorno 1 funerale. Giorno 3 la barca dei rifornimenti non arriva. Giorno 6 sbarca Tobias.\n\nSTILE\nPassato, terza persona vicina a Wren, massimo 2.500 parole per capitolo.\n\nFILI APERTI (da non risolvere ancora)\n- Chi ha tagliato il cavo della radio.\n- L'ultima pagina mancante del diario di bordo di Maren.",
    where:
      "Due posti dove tenerla. Incollala come primo messaggio della chat della storia. Oppure crea una skill con la bibbia come prompt di sistema e il tuo modello di scrittura fissato: ogni nuova chat di capitolo parte con la bibbia già caricata.",
    skillLink: "Come creare una skill",
  },
  scene: {
    title: "Una scena per richiesta",
    body: "Indica punto di vista, snodo, lunghezza e cosa deve restare aperto. Le richieste piccole tengono la voce compatta e rendono economico il controllo del passo 3.",
    filename: "prompt-scena.txt",
    prompt:
      "Usando la bibbia della storia, scrivi il capitolo 3, scena 2.\nPunto di vista: Wren.\nSnodo: Tobias chiede di restare per la notte. Wren lo fa entrare ma nasconde il diario di bordo.\nLunghezza: circa 900 parole.\nChiudi con una battuta di dialogo.\nNon risolvere il filo del cavo della radio.",
  },
  check: {
    title: "Fai un controllo di continuità",
    body: "Dopo ogni capitolo chiedi un elenco di problemi, non una riscrittura. Un elenco ti mostra cosa non va. Una riscrittura lo nasconde.",
    filename: "controllo-continuita.txt",
    prompt:
      "Controlla il capitolo qui sotto rispetto alla bibbia della storia. Non riscrivere nulla.\nElenca ogni problema in questo formato:\ncitazione | riga della bibbia violata | perché\nControlla: fatti del canone, giorni della cronologia, voce di ogni personaggio, fili aperti risolti troppo presto.\nSe non trovi nulla, dillo.\n\n[incolla il capitolo]",
    secondModel:
      "Fai il controllo con un modello diverso da quello che ha scritto il capitolo. Un modello tende a non vedere i propri errori.",
  },
  revise: {
    title: "Rivedi in tre passate",
    body: "Un tema per passata. Se mescoli tutto, il modello riscrive tutto in una volta.",
    pass1: "Continuità: correggi solo quello che il controllo ha segnalato.",
    pass2: "Voce: ogni riga suona come la bibbia descrive quel personaggio?",
    pass3: "Editing: ritmo, ripetizioni, verbi deboli. La trama non si tocca.",
    filename: "passata-revisione.txt",
    prompt:
      "Passata 2, solo voce.\nSegna ogni riga in cui Wren non suona come nella bibbia della storia.\nProponi una sostituzione per ognuna.\nTrama e lunghezza restano invariate.",
  },
  models: {
    title: "Quale modello per quale passo",
    intro:
      "{{fictionCount}} modelli senza censura di {{appName}} sono indicati per la narrativa. Qui contano soprattutto due compiti. Dati in tempo reale dal nostro registro dei modelli.",
    longTitle: "Bibbia e tanti capitoli: {{longestName}}",
    long: "La memoria più ampia tra i modelli di narrativa: circa {{longestPages}} pagine. Bibbia, scaletta e capitoli già scritti ci stanno insieme. {{longestPrice}} per messaggio di riferimento.",
    cheapTitle: "Bozze e controlli economici: {{cheapestName}}",
    cheap:
      "Il più economico degli altri modelli di narrativa, circa {{cheapestPages}} pagine di memoria. Va bene per dieci incipit diversi o per un controllo di continuità come secondo parere. {{cheapestPrice}} per messaggio di riferimento.",
    chatLink: "Scrivi con {{model}}",
    ruleFit:
      "Prova di spazio: bibbia e ultimi capitoli devono stare nella memoria del modello. Se non ci stanno, passa a un modello con più pagine o riassumi.",
    ruleSummary:
      "Ogni tanto chiedi un riassunto degli eventi e aggiungilo alla cronologia della bibbia. Poi apri una nuova chat con la bibbia aggiornata.",
    ruleDark:
      "Canone con guerra, lutto o crudeltà: scrivi la bozza di quelle scene con un modello senza censura, così non si perde nulla, poi rivedi come al solito.",
    writerSkill: "Skill Uncensored Writer: narrativa cupa senza ammorbidire",
    storytellerSkill: "Skill Storyteller: struttura e ritmo per storie lunghe",
  },
  posting: {
    title: "Pubblicare fanfiction scritte con l'IA: cosa dicono le regole",
    intro:
      "Controlla le regole del sito dove pubblichi. Due riferimenti attuali.",
    ao3: "Archive of Our Own: secondo il comunicato del 13 maggio 2023, nulla nei suoi termini di servizio vieta fanwork generati in tutto o in parte con strumenti di IA, se per il resto sono fanwork.",
    spam: "Lo stesso comunicato avverte che le opere generate con l'IA possono violare le regole antispam, per esempio pubblicandone molte in poco tempo.",
    copyright:
      "US Copyright Office, gennaio 2025: i prompt da soli non danno controllo sufficiente per la tutela. La tua scrittura, e la tua selezione, disposizione e modifica creative del testo dell'IA, possono essere tutelate.",
    canon:
      "Una fanfiction usa il mondo di qualcun altro. La questione esiste con o senza IA, e la decide la politica del titolare dei diritti. Questa pagina non è una consulenza legale.",
  },
  limits: {
    title: "Dove il metodo fallisce ancora",
    intro: "La struttura aiuta. Non rende il modello affidabile.",
    invent:
      "Il modello può ancora inventare canone. Tutto ciò che non è nella bibbia è un'ipotesi. Metti per iscritto quello che ti sta a cuore.",
    miss: "Un controllo di continuità può mancare problemi o segnalarne di falsi. La decisione finale è tua.",
    memory:
      "Le storie molto lunghe superano qualsiasi memoria. I riassunti perdono dettagli. Tieni aggiornata la bibbia invece di fidarti della cronologia della chat.",
    privacy:
      "Le chat in incognito restano nel tuo browser, non sui nostri server. Il provider che esegue il modello vede comunque ogni prompt per rispondere.",
    callout:
      "I modelli senza censura richiedono una conferma unica dei 18 anni. I nostri termini vietano comunque i contenuti illegali e tutto ciò che prende di mira persone reali, qualunque sia il fandom.",
  },
  faq: {
    title: "Domande frequenti",
    best: {
      q: "Qual è la migliore IA senza censura per scrivere fanfic?",
      a: "Per le fanfiction lunghe, quella che tiene insieme bibbia e ultimi capitoli: su {{appName}} è {{longestName}}, circa {{longestPages}} pagine. Per bozze e controlli basta un modello più economico come {{cheapestName}}. Tutti i {{fictionCount}} modelli di narrativa sono senza censura e funzionano nella stessa chat.",
    },
    canon: {
      q: "Come evito che l'IA rompa il canone?",
      a: "Scrivi i fatti del canone in una bibbia della storia e di' al modello di non cambiarli mai. Dopo ogni capitolo, fai un controllo di continuità che elenchi i problemi rispetto alla bibbia invece di riscrivere.",
    },
    length: {
      q: "Quanto può essere lunga una fanfiction con l'IA prima di perdere il filo?",
      a: "Finché bibbia e ultimi capitoli stanno nella memoria del modello. Il modello di narrativa più grande qui tiene circa {{longestPages}} pagine. Oltre, riassumi i vecchi capitoli nella cronologia della bibbia e apri una nuova chat.",
    },
    ao3: {
      q: "Posso pubblicare su AO3 una fanfiction scritta con l'IA?",
      a: "Secondo il comunicato di AO3 del 13 maggio 2023, i termini non vietano fanwork generati in tutto o in parte con l'IA se sono fanwork. Pubblicarne molti in poco tempo può essere considerato spam. Controlla le regole attuali prima di pubblicare.",
    },
    rights: {
      q: "Una fanfiction scritta con l'IA è mia?",
      a: "Su {{appName}} mantieni i diritti sul tuo testo. Secondo lo US Copyright Office (gennaio 2025) contano la tua scrittura e le tue modifiche creative, non i prompt da soli. I personaggi restano del titolare dei diritti.",
    },
    adult: {
      q: "Posso scrivere fanfiction cupe o per adulti?",
      a: "Sì, dopo una conferma unica dei 18 anni. I modelli senza censura scrivono il canone cupo senza tagli. I contenuti illegali restano vietati dai nostri termini, qualunque sia il fandom.",
    },
    writerLink: "IA senza censura per scrivere storie: modelli e prezzi",
    roleplayLink: "Gioco di ruolo IA senza censura",
    bestLink: "Il miglior LLM senza censura, scelto per compito",
  },
  sources: {
    title: "Fonti",
    intro:
      "Fatti esterni di questa pagina, verificati il {{date}}. Nomi dei modelli, pagine e prezzi vengono dal nostro registro dei modelli.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13 maggio 2023: fanwork generati con l\'IA ammessi, avvertenza sullo spam.',
    ao3Content:
      "Content Policy di Archive of Our Own, in vigore dal 19 novembre 2024: le opere devono essere fanwork, regole antispam.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, gennaio 2025.",
    own: "Dalla nostra parte: il registro dei modelli e le skill integrate Writer e Storyteller, letti in tempo reale quando la pagina viene generata.",
  },
  cta: {
    title: "Prima la bibbia. Poi la storia.",
    subtitle:
      "{{guestCredits}} crediti gratuiti al mese, senza account. Parti dal modello che tiene più pagine.",
    start: "Inizia la tua fanfiction",
    skills: "Sfoglia le skill di scrittura",
  },
};
