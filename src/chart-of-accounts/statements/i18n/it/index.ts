import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Bilancio d’esercizio",
  description:
    "Prepara lo stato patrimoniale e il conto economico dalle scritture contabilizzate. Controlla entrambi gli esercizi prima dell’esportazione.",
  company: "Società",
  year: "Anno di apertura dell’esercizio",
  classification: "Classe dimensionale secondo le norme locali",
  country: "Paese",
  currency: "Valuta funzionale",
  current: "Esercizio corrente",
  previous: "Esercizio precedente",
  form: "Modulo ufficiale",
  lines: "Voci di bilancio",
  accounts: "Conti del libro mastro",
  checks: "Differenze di quadratura (corrente / precedente)",
  blockers: "Questioni da risolvere",
  downloadWorksheet: "Scarica il prospetto di lavoro con i riscontri",
  downloadXml: "Scarica l’XML verificato",
  reviewToken: "Impronta del prospetto di lavoro",
  preparedAt: "Data di preparazione del prospetto",
  ready: "Prospetto di lavoro pronto",
  export: "Controlla i dati per l’esportazione XML",
  exportDescription:
    "Indica i riscontri del contabile e verifica i dati rispetto allo schema XML ufficiale.",
  review: "Riferimento alla verifica contabile",
  notes: "Riferimento alla nota integrativa verificata",
  largeSchedules:
    "Riferimento ai prospetti dei flussi di cassa e del patrimonio netto",
  reviewed:
    "Confermo di aver controllato entrambi gli esercizi e i dati per il deposito.",
  nace: "SK NACE (es. 62.01.0)",
  street: "Via della sede legale",
  buildingNumber: "Numero civico",
  registrationReference: "Registro delle imprese e numero di iscrizione",
  preparedOn: "Data di redazione del bilancio",
  approvedOn: "Data di approvazione (se approvato)",
  prepare: "Prepara il prospetto di lavoro",
  validate: "Verifica e genera l’XML",
  validated: "XML conforme allo schema ufficiale",
  attachNotes:
    "Allega separatamente la nota integrativa approvata al deposito. Conserva il prospetto di lavoro con l’XML.",
  filing: "Apri la bozza nel registro dei depositi",
  checklist:
    "Verifica la classe dimensionale, i criteri di redazione, gli obblighi di revisione e informativa, i saldi di apertura e comparativi, il dettaglio dei conti, l’assenza di compensazioni indebite, i cambi di chiusura e le rettifiche fiscali e di valutazione. Per il modulo ordinario, conferma che le vendite attribuite coprano tutto il fatturato netto previsto dalla legge. Indica le carte di lavoro verificate e la nota integrativa completata.",
  sources: "Fonti ufficiali",
  effectiveFrom: "Modulo in vigore dal",
  mappedDates: "Periodo di validità dell’abbinamento verificato",
  rules: "Norme contabili",
  measure: "Provvedimento del Ministero delle Finanze",
  act: "Legge sulla contabilità",
  instructions: "Istruzioni ufficiali",
  schema: "XSD ufficiale e SHA-256",
  copied: "Copiato",
  copyFailed: "Copia non riuscita",
  copyWorksheet: "Copia il prospetto di lavoro",
  copyXml: "Copia l’XML",
  unavailable: "Non disponibile",
  balance: "Stato patrimoniale",
  income: "Conto economico",
  trace: "Conti di origine",
  turnover: "Fatturato netto",
  size: {
    micro: "Microimpresa",
    small: "Piccola impresa (modulo ordinario)",
    large: "Grande impresa (modulo ordinario)",
  },
  check: {
    trial: "Differenza tra dare e avere nel bilancio di verifica",
    balance: "Attivo al netto di passività, patrimonio netto e risultato",
    result:
      "Differenza tra il risultato dello stato patrimoniale e quello del conto economico",
  },
  errors: {
    forbidden:
      "L’accesso richiede il ruolo attivo di contabile, amministratore o titolare della società.",
    invalid: "Controlla la società, l’esercizio e i dati per il deposito.",
    missing: "La società o il perimetro del bilancio non è disponibile.",
    conflict: "Impossibile preparare il bilancio con questi dati.",
    server: "Preparazione del bilancio non riuscita. Riprova.",
    changed: "Prepara di nuovo il prospetto e controlla i dati aggiornati.",
  },
  blocker: {
    entity:
      "Questo modulo è riservato alle società ammesse. Per una ditta individuale, usa il prospetto del libro mastro.",
    country:
      "Non è disponibile uno schema civilistico verificato per questo Paese. Verifica le scritture nel prospetto.",
    fiscal: "Conferma la data iniziale e seleziona un esercizio terminato.",
    classification:
      "Conferma la classe dimensionale secondo le norme contabili applicabili.",
    effective:
      "Il modulo o l’abbinamento dei conti non è stato verificato per queste date.",
    comparative:
      "Nell’esercizio precedente mancano periodi contabili o ci sono sovrapposizioni.",
    periods:
      "Nell’esercizio corrente mancano periodi contabili o ci sono sovrapposizioni.",
    open: "Chiudi questo periodo contabile prima di esportare l’XML.",
    draft:
      "Contabilizza o risolvi questa scrittura in bozza prima dell’esportazione.",
    empty:
      "Per questo esercizio non ci sono scritture contabilizzate a supporto degli importi.",
    limit:
      "Limite di scritture raggiunto. La quadratura completa non è disponibile.",
    currency: "Conferma la valuta funzionale. Il modulo slovacco richiede EUR.",
    valuation:
      "Per questa riga manca un importo utilizzabile in valuta funzionale. Verifica il cambio registrato e la valutazione.",
    journal:
      "Verifica la scrittura, i riferimenti a società e periodo e la quadratura di dare e avere.",
    mapping: "Verifica l’effettiva destinazione di questo conto nel bilancio.",
    maturity:
      "Documenta scadenze, controparti e il dettaglio dei saldi dare e avere.",
    correction:
      "Documenta valore lordo, ammortamenti, svalutazioni o valutazione del conto.",
    allocation:
      "Riconcilia l’apertura, la chiusura o la destinazione del risultato precedente per questo conto.",
    sign: "Il conto ha saldo di segno opposto. Verifica riclassificazione e compensazioni.",
    trial: "I totali contabilizzati in dare e in avere non coincidono.",
    balance:
      "L’attivo e le fonti di finanziamento, risultato incluso, non quadrano.",
    result:
      "Il risultato di stato patrimoniale e conto economico non coincide con le scritture.",
    rounding:
      "I totali in euro interi non quadrano. Verifica l’arrotondamento del modulo senza modificare le scritture.",
    review:
      "Inserisci il riferimento della verifica contabile e conferma il controllo.",
    notes:
      "Indica il riferimento della nota integrativa preparata separatamente.",
    largeSchedules:
      "Indica il riferimento ai prospetti dei flussi di cassa e delle variazioni del patrimonio netto nelle note della grande impresa.",
    identity:
      "Verifica denominazione, DIČ, IČO, indirizzo, SK NACE, registro e date.",
    validator:
      "Non è stato possibile convalidare l’XSD ufficiale. L’XML non è stato generato.",
    changed:
      "La società, il perimetro o i libri sono cambiati dopo la verifica. Prepara nuovamente il prospetto.",
  },
};
