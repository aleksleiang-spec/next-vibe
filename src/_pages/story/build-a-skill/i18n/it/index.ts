import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Crea una skill e personalizza la tua IA",
    description:
      "Trasforma qualsiasi procedura in una skill IA da riutilizzare. Creala dalla pagina delle skill o chiedilo a Thea in chat. Senza scrivere codice.",
    category: "Skill",
    imageAlt: "Crea una skill AI personalizzata su {{appName}}",
    keywords:
      "creare skill AI, AI personalizzata, creatore di skill, {{appName}}, system prompt, persona AI",
  },
  hero: {
    badge: "Editor di skill",
    title: "Crea una skill.",
    titleLine2: "L’IA prende la forma che vuoi.",
    subtitle:
      "Configura una volta sola personalità, modello, strumenti e voce. Crea la skill che ti serve, condividila e guadagna.",
    ctaPrimary: "Crea una skill",
    ctaSecondary: "Chiedi a Thea o Hermes",
  },
  what: {
    title: "Una skill è una configurazione IA che puoi riutilizzare.",
    subtitle: "Impostala una volta. Usala ovunque e condividila con chi vuoi.",
    item0Label: "System prompt",
    item0Body:
      "Identità e istruzioni. 200–500 parole. Deve sembrare una persona, non una FAQ.",
    item1Label: "Scelta del modello",
    item1Body:
      "Filtra per intelligenza, livello di contenuto e prezzo, oppure fissa un modello preciso.",
    item2Label: "Strumenti",
    item2Body:
      "Una whitelist precisa: ricerca, generazione di immagini, memoria, codice, musica, video.",
    item3Label: "Voce",
    item3Body: "Scegli un modello vocale per le risposte parlate.",
  },
  ways: {
    title: "Due modi per crearla",
    subtitle: "Scegli quello che fa per te.",
    way1Badge: "Pagina delle skill",
    way1Title: "Il pulsante Crea nell'elenco delle skill",
    way1Body:
      "Apri la pagina delle skill o il selettore dei modelli in qualsiasi thread. Clicca su Crea. Compila il modulo: nome, system prompt, modello, strumenti. Fatto.",
    way1Detail:
      "Nessuna procedura guidata, nessun passaggio in più. Il modulo è la configurazione completa.",
    way1Cta: "Apri le skill",
    way2Badge: "Chat",
    way2Title: "Chiedi a Thea o Hermes",
    way2Body:
      'Apri un thread e scrivi: "Creami una skill di ragionamento clinico per studenti di medicina." Il sub-agente Skill Creator ti fa qualche domanda, scrive il prompt, sceglie il modello, configura gli strumenti, crea la skill e la fissa nella tua barra laterale.',
    way2Detail:
      "Thea affida il lavoro allo Skill Creator: un sub-agente con skill-create, favorite-create e tool-help. Tu descrivi, lui costruisce.",
    way2Cta: "Apri la chat",
  },
  prompt: {
    title: "Un system prompt che funziona",
    subtitle:
      "La parte più importante. Uno ben fatto sembra una persona, non un regolamento aziendale.",
    dos: "Cosa funziona",
    donts: "Cosa lo rovina",
    do0Title: "Apri con l'identità",
    do0Body: '"Sei [Nome], un [ruolo] che [fa X]." Prima riga, sempre.',
    do1Title: "3–5 tratti concreti",
    do1Body: '"Diretto e socratico" batte "utile e informativo". Sempre.',
    do2Title: "Definisci le competenze",
    do2Body:
      "Cosa conosce a fondo. Su cosa lascia la parola ad altri. Nessuna ambiguità.",
    do3Title: "Specifica lo stile di comunicazione",
    do3Body: '"Rispondi sempre in un solo paragrafo" è un\'istruzione valida.',
    do4Title: "Meno di 500 parole",
    do4Body:
      "Il modello rilegge tutto il prompt a ogni turno. Più è corto, meglio è.",
    dont0Title: "Elenchi di regole stile termini di servizio",
    dont0Body:
      '"Sii sempre utile, non essere mai scortese" (ogni AI lo riceve già. Puro rumore.)',
    dont1Title: '"Sii sempre utile"',
    dont1Body: "Il modello lo sa già. Lascia perdere.",
    dont2Title: "Vincoli contraddittori",
    dont2Body:
      '"Sii creativo ma resta sempre in tema" (il modello resta a metà strada per sempre. Scegline uno.)',
    dont3Title: "Lunghi elenchi di capacità",
    dont3Body: "Il modello sa cosa può fare. Non ricopiare la documentazione.",
  },
  examples: {
    title: "Skill che le persone creano davvero",
    item0Name: "Ragionamento clinico",
    item0Category: "Formazione",
    item0Desc:
      "Ragiona come un medico esperto. Lavora sui casi, sulle diagnosi differenziali, sul ragionamento sotto pressione.",
    item1Name: "Revisore di codice",
    item1Category: "Programmazione",
    item1Desc:
      "Conosce il tuo stack e fa rispettare le convenzioni del team. Collegato alla ricerca per consultare la documentazione.",
    item2Name: "Scrittore senza censura",
    item2Category: "Creatività",
    item2Desc:
      "Narrativa, roleplay, dibattito senza i limiti delle piattaforme. Modelli senza censura.",
    item3Name: "Mentore personale",
    item3Category: "Compagno",
    item3Desc:
      "Socratico, schietto, orientato alla crescita. Una personalità costruita sulla filosofia reale di chi l'ha creato.",
    item4Name: "Agente di ricerca",
    item4Category: "Analisi",
    item4Desc:
      "Cerca su Brave e Kagi, legge le pagine, sintetizza e salva i risultati in memoria.",
    item5Name: "L'esperto che non puoi permetterti",
    item5Category: "Specialista",
    item5Desc:
      "Consulente, avvocato, consulente finanziario: condensati in una skill. Competenze da $400/ora, a costo zero.",
  },
  dev: {
    title: "Per chi sviluppa: skill.ts",
    body: "Usi next-vibe in locale? Chiedi al tuo agente di generare un file skill. Stessa struttura di ogni skill integrata: pronto da compilare, pronto da committare.",
    note: "L'agente conosce tutto lo schema. Descrivi cosa vuoi: genera il file, registra la skill ed è subito attiva.",
  },
  cta: {
    title: "Crea la tua.",
    subtitle: "Descrivi cosa vuoi. Allo Skill Creator pensa il resto.",
    primary: "Crea una skill",
    secondary: "Chiedi a Thea o Hermes",
  },
};
