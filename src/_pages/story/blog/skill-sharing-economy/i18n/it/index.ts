import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Crea una skill. Condividi il link. Guadagna ogni mese.",
    description:
      "Le skill di {{appName}} sono configurazioni IA da creare una volta e condividere ovunque. Il tuo link rende il 10% di ogni pagamento, più il 5% via altri.",
    category: "Economia delle skill",
    imageAlt:
      "Una persona che crea skill IA e guadagna entrate ricorrenti condividendole",
    keywords:
      "skill IA, reddito passivo, programma referral, {{appName}}, IA personalizzata, condivisione di skill, economia delle skill",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Economia delle skill",
    readTime: "7 min di lettura",
    title: "Crea una skill. Condividi il link. Guadagna ogni mese.",
    subtitle:
      "Configura un'IA una volta sola. Condividila ovunque. Guadagna il 10% ricorrente su ogni pagamento che faranno le persone iscritte tramite il tuo link.",
    quote:
      "«Ho creato una skill di ragionamento clinico per studenti di medicina. Dopo tre mesi mi paga l'abbonamento, e avanza pure qualcosa.»",
  },
  whatAreSkills: {
    title: "Cosa sono le skill su {{appName}}?",
    p1: "Una skill raccoglie prompt di sistema, personalità del companion, scelta del modello per ogni modalità, voce e impostazioni delle immagini in una configurazione IA riutilizzabile. Pensala come una ricetta: trovi gli ingredienti giusti una volta, poi chiunque può usarla.",
    p2: "La piattaforma ha {{modelCount}} modelli: mainstream, open source, senza censura. Ogni skill stabilisce quale modello usare per la conversazione, quale per la visione, quale per generare immagini e con quale voce parlare. La maggior parte degli utenti non toccherà mai queste impostazioni. Usa semplicemente la skill. Tu, che la crei, ci pensi una volta sola.",
    p3: "Creare skill è gratis. Nessun abbonamento a pagamento richiesto. Niente codice. Se sai descrivere cosa vuoi che faccia un'IA, sai creare una skill.",
    buildTitle: "Tre modi per creare una skill",
    build1Title: "A mano, nella pagina della skill",
    build1Body:
      "Controllo totale. Configuri ogni impostazione direttamente. Ideale se sai esattamente cosa vuoi.",
    build2Title: "Chiedi a Thea o a Hermes in chat",
    build2Body:
      "Descrivi cosa vuoi costruire. Fai brainstorming con loro: lascia che scrivano la bozza del prompt di sistema, che contestino le tue idee, e ripeti. È il modo migliore per costruire qualcosa di sfumato. Conoscono la piattaforma.",
    build3Title: "Per chi sviluppa: genera un file skill.ts",
    build3Body:
      "Chiedi al tuo agente di creare un file di skill. Ti restituisce uno skill.ts con la stessa struttura delle skill companion integrate: pronto da committare e da usare subito.",
  },
  shareLink: {
    title: "Il link di condivisione: come guadagni davvero",
    p1: "Quando premi Condividi e guadagna su una skill qualsiasi, ottieni un URL che fa due cose insieme:",
    bullet1:
      "Mostra ai visitatori la skill, come è configurata, cosa fa e che tipo di IA usa.",
    bullet2:
      "Ti inserisce nella catena dei referral: chiunque si iscriva da questo link viene attribuito a te",
    p2: "In pratica: quando qualcuno si iscrive dal link della tua skill, sei il suo referrer diretto. Guadagni il 10% di ogni pagamento che farà, per sempre. E quando un altro membro condivide la tua skill con il proprio link, come creatore della skill guadagni comunque il 5%, su utenti che non hai mai nemmeno incontrato.",
    p3: "Guadagni il 10% a ogni rinnovo dell’abbonamento, ricarica o acquisto. Ti basta condividere il link una volta.",
    p4: "L'URL ha questa forma: {{appName}}/track?ref=YOUR_CODE&url=/en/skill/SKILL_ID",
  },
  examples: {
    title: "Skill che la gente condivide davvero e da cui guadagna",
    p1: "Le skill di maggior successo risolvono un problema specifico e ricorrente, difficile da spiegare senza mostrarlo. Ecco gli schemi che funzionano:",
    example1Title: "Il companion specialista",
    example1Body:
      "Uno studente di medicina crea una skill che ti parla come un collega clinico esperto: casi, diagnosi differenziali, ragionamento sotto pressione. La condivide nei forum di medicina. Ogni iscritto da quella community paga ogni mese.",
    example2Title: "Il vero prodotto di chi vende competenze",
    example2Body:
      "Coach, consulenti, creatori di corsi. Finora hanno venduto PDF e call su Zoom. Una skill fatta bene con la loro esperienza reale porta entrate ricorrenti senza i costi. Meglio di un corso.",
    example3Title: "L'opzione senza censura",
    example3Body:
      "Skill che usano modelli senza censura per scrittura creativa, roleplay o dibattito. Condivise nelle community dove la censura delle IA mainstream è una frustrazione quotidiana. Chi arriva ha una gran voglia di iscriversi.",
    example4Title: "Il code reviewer per sviluppatori",
    example4Body:
      "Conosce il tuo stack e fa rispettare le convenzioni del tuo team. Condivisa in community di sviluppatori piene di persone che spendono 100-200 $ al mese in IA. Iscritti di valore che restano.",
  },
  theMath: {
    title: "I conti: 10% per utente al mese, per sempre",
    p1: "Quando qualcuno si iscrive dal link della tua skill e si abbona, guadagni il 10% di ogni suo pagamento. Altri condividono la tua skill? Guadagni il 5% anche sui loro iscritti. Non solo il primo mese. Ogni mese, finché restano abbonati.",
    tableHeaderProfile: "Profilo utente",
    tableHeaderSpend: "Spesa mensile",
    tableHeaderEarn: "Guadagni al mese (dal link della skill)",
    row1Profile: "Abbonato Starter",
    row1Spend: "{{planPrice}}/mese",
    row1Earn: "{{planEarn}}/mese",
    row2Profile: "Starter + 1 pacchetto di crediti",
    row2Spend: "{{plusPackSpend}}/mese",
    row2Earn: "{{plusPackEarn}}/mese",
    row3Profile: "Utente assiduo: Starter + {{heavyPacks}} pacchetti",
    row3Spend: "{{heavySpend}}/mese",
    row3Earn: "{{heavyEarn}}/mese",
    row4Profile: "Power user: Starter + {{powerPacks}} pacchetti",
    row4Spend: "{{powerSpend}}/mese",
    row4Earn: "{{powerEarn}}/mese",
    p2: "La skill è l'esca. Il link è l'entrata. Guadagni sia che qualcuno usi la tua skill ogni giorno sia che passi ad altro: l'attribuzione del referral resta tua comunque.",
    p3: "Condividi una skill in cinque posti. Una parte clicca. Una parte si iscrive. Quegli iscritti ti pagano il 10% ogni mese. Il mese dopo condividi un'altra skill. I tuoi guadagni crescono senza che il lavoro cresca allo stesso ritmo.",
  },
  chain: {
    title: "Guadagni anche quando i tuoi utenti invitano altri",
    p1: "Quando gli utenti che hai portato invitano a loro volta altre persone, guadagni una quota anche su quei pagamenti: fino a 5 livelli, e a ogni livello la quota si dimezza:",
    level1: "Livello 2 (gli invitati dei tuoi invitati): ~5% di ogni pagamento",
    level2: "Livello 3: ~2,5% di ogni pagamento",
    level3: "Livello 4: ~1,25% di ogni pagamento",
    level4: "Livello 5: ~0,625% di ogni pagamento",
    p2: "Detto onestamente: i bonus della catena diventano piccoli in fretta. Quasi tutto il tuo reddito arriva dal 10% sui referral diretti delle skill. Considera la catena un extra: non puntare alla profondità, punta a condivisioni di qualità.",
  },
  howTo: {
    title: "5 minuti per il tuo primo link di condivisione",
    step1Title: "Crea o trova una skill",
    step1Body:
      "Creane una da zero nella pagina delle skill, chiedi a Thea o a Hermes di aiutarti a scriverla, oppure trova una skill integrata che valga la pena condividere.",
    step2Title: "Apri la skill",
    step2Body:
      "Clicca sulla skill per vedere la sua pagina di dettaglio. Lì trovi il pulsante Condividi e guadagna.",
    step3Title: "Genera il tuo link di condivisione",
    step3Body:
      "Clicca su Condividi e guadagna. Se hai un codice referral, selezionalo. Altrimenti creane uno in tre secondi. Il link contiene il tuo codice referral e l'ID della skill: l'attribuzione viene tracciata in automatico.",
    step4Title: "Condividilo dove conta",
    step4Body:
      "Pubblicalo nelle community dove la gente userebbe davvero la skill: server Discord, subreddit, thread di forum, post di blog, canali Slack. Meglio specifico che generico.",
    step5Title: "Tieni d'occhio la dashboard",
    step5Body:
      "La dashboard dei referral mostra visitatori, iscrizioni e guadagni in tempo reale. Ogni nuovo iscritto dal tuo link vale il 10% di entrate ricorrenti.",
  },
  close: {
    title: "La skill è il prodotto. Il link è l'entrata.",
    p1: "Quasi tutti pensano ai programmi referral come alla condivisione di un generico link di iscrizione. Funziona, ma è difficile da vendere. «Ecco un link a una piattaforma IA» non porta da nessuna parte. «Ecco un'IA che ragiona come un clinico esperto» è una cosa che la gente manda davvero.",
    p2: "Costruisci quello che vorresti usare tu. Rendilo specifico. Poi condividi il link. Il 10% arriva da sé.",
    createSkill: "Crea la tua prima skill",
    referralPage: "Imposta il tuo codice referral",
  },
};
