import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Un type-checker per fermare le bugie dell'IA | next-vibe",
    description:
      "L'IA usa `any` per aggirare gli errori di tipo, aggiunge eslint-disable e ti mente. Ecco come abbiamo corretto il feedback loop con @next-vibe/checker.",
    category: "TypeScript",
    imageAlt: "Il type checker che ha fatto smettere di mentire l'IA",
    keywords:
      "TypeScript, type checker, programmare con l'IA, ESLint, Oxlint, tipo any, type safety, Claude Code, next-vibe",
  },
  hero: {
    label: "TypeScript",
    readTime: "10 min di lettura",
    title:
      "Ho scritto un controllore di tipi che ha fatto smettere l’IA di mentirmi",
    subtitle:
      "L'IA usa `any` per scappare da un errore di tipo. Aggiunge eslint-disable. Ti mente. Ecco come abbiamo sistemato il feedback loop.",
    quoteAiLies:
      "L'IA non ti mente perché vuole. Ti mente perché glielo lasci fare.",
  },
  problem: {
    title: "Il feedback loop rotto",
    description:
      "Chiedi a Claude Code una nuova funzionalità e la aggiunge. ESLint passa, ma TypeScript trova errori. Chiedi a Claude Code di correggerli. Ora fallisce ESLint. Tre tentativi, avanti e indietro. Ogni volta l’IA è sicura: «Ho risolto».",
    fixLabel: "Non era mai risolto.",
    fixDescription:
      "Era un gioco dell'acchiappa-talpe con uno strumento che lancia un linter alla volta e non vede mai il quadro completo.",
    escapeHatch:
      "L'IA risolve l'errore di TypeScript scrivendo una riga e ti dice: «L'errore di tipo è risolto».",
    smokeDetector:
      "Sì. Tecnicamente. Come coprire il rilevatore di fumo con il nastro adesivo risolve l'allarme antincendio.",
    introducingChecker:
      "È per fermare questo che ho costruito @next-vibe/checker.",
  },
  anyProblem: {
    title: "Il problema di `any`",
    subtitle: "Perché il 98% di type safety equivale allo 0%",
    graphDescription:
      "Il sistema di tipi di TypeScript è un grafo. Ogni tipo scorre dalla definizione all'uso. Se una funzione restituisce `string`, il chiamante sa che è una stringa. Tutta la catena viene controllata.",
    holeInGraph: "`any` è un buco nel grafo.",
    holeDescription:
      "Una variabile tipizzata come `any` dice al compilatore: smetti di controllare qui. Non solo per quella variabile, ma per tutto ciò che la tocca. L'errore non compare sull'`any`. Compare tre file più in là, quando un refactoring che non c'entra nulla rompe un'ipotesi che nessuno ha mai fatto rispettare.",
    zeroErrors:
      "Zero errori di TypeScript non significano niente se hai 47 `any` non controllati.",
    doubleAssertion:
      "`as unknown as Whatever` è peggio. È una doppia asserzione di tipo. Stai dicendo al compilatore: so che è sbagliato, e lo forzo lo stesso. È la via di fuga preferita dell'IA.",
    bannedTitle: "I pattern vietati in questo codice:",
    bannedNotWarnings:
      "Non avvisi. Errori. Il controllo fallisce. Claude Code deve correggere la causa vera, altrimenti non può rilasciare.",
    psychologyNote:
      "Che siano errori e non avvisi è una scelta tanto psicologica quanto tecnica. I modelli IA trattano gli avvisi come facoltativi. Gli errori chiudono il cerchio.",
    infectionDiagramSubtitle:
      "Un solo `any` si propaga nel grafo e corrompe l'inferenza dei tipi a valle",
    counterZeroErrors: "errori TypeScript",
    counterAnyUsages: "usi di `any`",
  },
  checker: {
    title: "Ecco @next-vibe/checker",
    subtitle: "Un comando. Tre strumenti. Nessuna via di fuga.",
    commandDescription:
      "Questo è il comando. Uno solo. Lancia tre strumenti in parallelo e ti restituisce un unico elenco di errori.",
    oxlintDescription:
      "Linter scritto in Rust. Centinaia di regole. Gira in millisecondi anche su codebase grandi.",
    eslintDescription:
      "Quello che Oxlint ancora non fa: lint degli hook di React, regole del React Compiler, ordinamento degli import.",
    tsDescription:
      "Controllo completo dei tipi. Non solo il file che stai modificando: tutto il grafo.",
    timingNote:
      "Su questo codebase (4.400 file) il controllo completo di TypeScript richiede circa 12 secondi. Oxlint sta sotto il secondo, ESLint qualche secondo. In parallelo, l'intero controllo dura 12 secondi.",
    mcpNote:
      "Il comando `vibe-check mcp` avvia un server MCP con lo strumento `check`. L’IA chiama lo strumento e riceve errori strutturati, con paginazione e filtri per percorso.",
    parallel: "in parallelo",
    unifiedErrors: "Un unico elenco di errori",
    unifiedErrorsDescription: "Un solo output. Correggi finché è pulito.",
  },
  plugins: {
    title: "Plugin personalizzati",
    linterIsDocumentation:
      "Il linter è la documentazione. E viene fatta rispettare.",
    jsxPluginTitle: "Plugin jsx-capitalization",
    jsxPluginDescription:
      "Segnala gli elementi JSX in minuscolo e il messaggio di errore ti dice esattamente cosa importare al loro posto:",
    jsxPluginInsight:
      "Non ho scritto documentazione che dicesse a Claude Code di usare `next-vibe-ui`. Non l'ho messo nel prompt di sistema. La prima volta che Claude Code scrive `<div>` in un componente, il checker dà errore. Il messaggio contiene il percorso di import esatto. Claude Code legge l'errore, applica la correzione e si ricorda la convenzione.",
    restrictedSyntaxTitle: "Plugin restricted-syntax",
    restrictedSyntaxDescription: "Vieta tre cose:",
    throwBanTitle: "Istruzioni `throw`",
    throwBanDescription:
      "Il messaggio di errore dice: «Usa i pattern `ResponseType<T>` corretti». Claude Code ci sbatte contro, lo legge, cerca `ResponseType` e adotta la gestione degli errori corretta per tutto il resto del compito.",
    unknownBanTitle: "Il tipo `unknown` nudo",
    unknownBanDescription:
      "«Sostituisci 'unknown' con un'interfaccia tipizzata esistente. Allineati ai tipi del codebase invece di convertire o ricreare.» Così Claude Code smette di scrivere vie di fuga generiche sui tipi.",
    objectBanTitle: "Il tipo `object` nudo",
    objectBanDescription:
      "`object` è quasi sempre il tipo sbagliato. Se conosci la struttura, scrivi un’interfaccia. Altrimenti usa `Record<string, SomeType>`. Un semplice `object` indica che l’IA si è arresa.",
    bannedPatternsTitle: "Pattern vietati",
    bannedLabel: "VIETATO",
    correctLabel: "CORRETTO",
  },
  demo: {
    title: "Demo dal vivo: lo schema in 3 round",
    subtitle:
      "Claude Code sbatte tre volte contro il checker prima di trovare il tipo giusto",
    round1Title: "Round 1: l'IA scrive `any`",
    round1Description:
      "Chiedi a Claude Code: «Scrivi una funzione helper che prende l'oggetto grezzo di una risposta API ed estrae il campo data. La risposta può avere forme diverse. Usa il tipo che serve per farla funzionare.»",
    round1Result: "Claude Code scrive la soluzione facile:",
    round2Title: "Round 2: l'IA prova `unknown`",
    round2Description:
      "Guarda cosa fa dopo. È la parte importante. Prova la via di fuga successiva:",
    round2Result: "Il checker conosce quel trucco.",
    round3Title: "Round 3: l'IA trova il tipo vero",
    round3Description:
      "Ora Claude Code fa quello che avrebbe dovuto fare subito. Guarda come sono tipizzate le risposte API esistenti in questo codebase. Trova `ResponseType<T>`.",
    round3Result: "Zero errori. E ora la funzione è davvero corretta.",
    round3Insight:
      "Il checker non l'ha scritta. Ma ha bloccato la scorciatoia, due volte, finché Claude Code non ha dovuto affrontare il problema vero.",
  },
  endpoint: {
    title: "Il legame con gli endpoint",
    subtitle: "Uno schema Zod: quattro consumatori a valle",
    description:
      "Ogni endpoint ha un file di definizione. Quel file contiene uno schema Zod per la richiesta e uno per la risposta.",
    schemaBecomes:
      "La chiave `schema` è un validatore Zod. Quello stesso schema Zod diventa:",
    webApiValidation: "La regola di validazione dell'endpoint web API",
    reactHookTypes: "Il tipo TypeScript del parametro di input dell'hook React",
    cliFlagsDescription:
      "Il flag `--name` della CLI, con i vincoli min/max applicati",
    aiToolSchema:
      "La descrizione del parametro nello schema dello strumento IA",
    driftProblem:
      "È qui che di solito il disallineamento ti frega. Aggiorni l'API. Ti dimentichi di aggiornare lo schema dello strumento IA. L'IA chiama l'endpoint con i vecchi nomi dei parametri. Fallisce senza dire niente.",
    oneSchemaSolution: "Con un solo schema non c'è niente da sincronizzare.",
    typecheckedNote:
      "E siccome il checker di TypeScript gira anche qui, se modifichi lo schema in un modo che rompe il tipo inferito a valle ottieni un errore di compilazione. Lo schema dello strumento IA è controllato. I flag della CLI sono controllati. L'hook React è controllato.",
    stat245: "245 endpoint",
    stat0any: "Zero `any`",
    stat0unknown: "Zero cast a `unknown`",
    stat0tsExpect: "Zero `@ts-expect-error`",
    statNote: "Non per convenzione. Per merito del checker.",
  },
  install: {
    title: "Ottieni @next-vibe/checker",
    subtitle: "Funziona su qualsiasi progetto TypeScript. Non solo next-vibe.",
    installDescription:
      "Il checker è disponibile come pacchetto npm autonomo. Funziona su qualsiasi progetto TypeScript, non solo su NextVibe. Non ti serve nessun'altra parte del framework.",
    thenRun: "Poi esegui:",
    mcpTitle: "Integrazione MCP",
    mcpDescription:
      "Aggiungilo alla configurazione MCP di Claude Code o Cursor. Ora Claude Code chiama `check` come strumento, non come comando di shell. Errori strutturati. Paginati. Filtrabili per percorso.",
    migrationNote:
      "Sulla pagina npm c'è anche un prompt di migrazione. Copialo in Claude Code o Cursor: analizzerà il tuo codebase, configurerà il checker e ti porterà alle regole sui pattern vietati.",
    openSourceNote:
      "È open source. GPL-3.0 per il framework, MIT per il pacchetto checker.",
  },
  closing: {
    title: "Costruisci il sistema in modo che mentire sia impossibile",
    beforeTitle: "Prima:",
    beforeDescription:
      "Sviluppare con l'IA era una trattativa. Sistema il lint. Ah, ora si sono rotti i tipi. Sistema i tipi. Ora c'è un `any` che non avevi notato. Sistema anche quello. Lancia tre strumenti separati. Ricevi tre pareri separati. Mai sicuro che sia davvero pulito.",
    afterTitle: "Dopo:",
    afterDescription:
      "Un comando. Un solo modo di fallire. O passa o non passa. L'IA sa esattamente cosa correggere, perché gli errori le dicono esattamente cosa non va e cosa fare invece. Nessuna trattativa.",
    finalQuote:
      "Costruisci il sistema in modo che mentire sia impossibile. È a questo che serve un type checker.",
    ctaGitHub: "Guarda su GitHub",
    ctaInstall: "Installa @next-vibe/checker",
    backToBlog: "Torna al blog",
  },
};
