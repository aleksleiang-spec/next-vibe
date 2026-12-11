import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "La tua IA delega il lavoro a Claude Code: {{appName}}",
    description:
      "Con coding-agent la tua IA affida modifiche al codice a Claude Code o OpenCode: in background o dal vivo in un terminale che riferisce. Anche tra istanze.",
    category: "Agente di programmazione",
    imageAlt:
      "Agente di programmazione interattivo: Claude Code in una finestra del terminale",
    keywords:
      "agente di coding, Claude Code, OpenCode, terminale IA, MCP complete-task, IA self-hosted, next-vibe, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Agente di programmazione",
    readTime: "5 min di lettura",
    title: "La tua IA apre il terminale e passa il lavoro a Claude Code.",
    subtitle:
      "Le chat di IA parlano di codice. Gli agenti di programmazione lo modificano. Coding-agent li mette in contatto. In modalità interattiva segui il lavoro in un terminale vero.",
  },
  intro: {
    p1: "Chiedi alla tua IA di sistemare un test che fallisce. Ti sa spiegare la correzione. Non può modificare il tuo repo, lanciare i test e ripetere finché non è tutto verde. Claude Code e OpenCode sì.",
    p2: "Lo strumento coding-agent affida il compito a uno dei due, sulla macchina dove si trova il codice, e riporta il risultato nella tua conversazione.",
  },
  modes: {
    title: "Due modalità",
    intro: "Lancia e raccogli, oppure guarda e guida.",
    batch: {
      label: "Predefinita",
      title: "Batch",
      body: "Gira senza interfaccia. Raccoglie tutto ciò che l'agente stampa e lo restituisce nella conversazione. Si ferma dopo 30 minuti.",
    },
    interactive: {
      label: "Guarda e guida",
      title: "Interattiva",
      body: "Apre una vera finestra di terminale con una sessione dal vivo. Segui il lavoro, rispondi alle sue domande, cambia direzione. Nessun limite di tempo. Il risultato arriva nel tuo thread quando la sessione lo comunica.",
    },
  },
  handBack: {
    title: "Come il risultato torna indietro",
    intro:
      "La sessione nel terminale è un processo separato. Ecco come la sua risposta arriva comunque nel thread giusto.",
    step1Title: "La tua IA chiama lo strumento",
    step1Body: "Con il tuo prompt e la modalità interattiva attiva.",
    step2Title: "Viene creata un'attività tracciata",
    step2Body: "Il thread aspetta quell'attività, non il terminale.",
    step3Title: "Si apre una finestra di terminale",
    step3Body:
      "Terminal su macOS, il tuo $TERMINAL o il primo emulatore trovato su Linux, una nuova console PowerShell su Windows.",
    step4Title: "L'agente riceve le istruzioni",
    step4Body:
      "Il prompt contiene una riga in più: quando hai finito, chiama complete-task sul server MCP di questa istanza con questo id di attività.",
    step5Title: "Il risultato arriva nel tuo thread",
    step5Body: "complete-task consegna l'output e la conversazione riprende.",
    codeCaption: "La riga aggiunta a ogni prompt interattivo di Claude Code:",
  },
  whatsNew: {
    title: "Novità: funziona tra istanze diverse",
    intro:
      "Ora Thea nel cloud può chiedere a Hermes sulla tua macchina di avviare una sessione di coding.",
    item1:
      "Sull'istanza remota la sessione gira come attività in background tracciata, quindi niente resta bloccato mentre lavori nel terminale.",
    item2:
      "Quando la sessione riporta tramite complete-task, il risultato vero viene inoltrato all'istanza che l'aveva chiesto.",
    item3:
      "Su Windows si apre una vera finestra di console. Il comando viene prima scritto in uno script PowerShell, così i prompt con virgolette, parentesi graffe o a capo arrivano intatti.",
    item4:
      "Una sessione avviata dalla macchina locale può riportare su qualsiasi attività della propria istanza.",
    item5:
      "Nessun canale attivo per riportare il risultato? La modalità interattiva ripiega sul batch, così chi ha chiamato riceve comunque una risposta.",
  },
  tryIt: {
    title: "Provalo",
    p1: "Lo strumento è riservato agli admin e vive sulle istanze self-hosted: esegue una CLI di coding con permessi completi dentro la cartella del progetto. Su quella macchina devi avere Claude Code o OpenCode installato e con l'accesso fatto.",
    p2: "Poi chiedi in chat o chiamalo direttamente dal terminale:",
  },
  cta: {
    title: "Dai le mani alla tua IA.",
    subtitle:
      "Installa next-vibe sul tuo computer, accedi una volta a Claude Code e lascia che la tua IA apporti modifiche al codice sulla tua macchina.",
    selfHost: "Guida al self-hosting",
    framework: "Scopri next-vibe",
  },
};
