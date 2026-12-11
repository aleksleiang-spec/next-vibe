import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  list: {
    title: "Archivio degli originali",
    description: "Cerca gli originali associati alle fatture dei fornitori.",
    empty: "Nessun originale trovato.",
  },
  register: {
    title: "Archivia originale",
    description:
      "Scegli il file originale in formato PDF, XML, JPG o PNG, fino a 2 MiB.",
  },
  original: {
    title: "Verifica originale",
    description: "Verifica l’integrità del file prima di scaricarlo.",
    provenance: "Dati di archiviazione",
  },
  export: {
    title: "Esporta archivio annuale",
    description:
      "Scarica i volumi ZIP con gli originali, l’indice e le impronte SHA-256.",
    more: "Salva questo volume e passa al successivo.",
    complete: "Questo è l’ultimo volume.",
  },
  hold: {
    title: "Conservazione e blocco legale",
    description: "Indica il motivo e l’eventuale riferimento alla pratica.",
    clear: "Nessun blocco legale attivo",
  },
  retention: {
    jurisdiction:
      "Verifica la giurisdizione e gli obblighi di conservazione. Nel frattempo conserva l’originale.",
    date: "Verifica quale norma era in vigore alla data del documento. Conserva l’originale in attesa della verifica.",
    category:
      "Chiedi alla contabilità di confermare la categoria e il periodo contabile. Conserva l’originale fino alla verifica.",
    extensions:
      "Chiedi alla contabilità se le regole IVA, una verifica fiscale o altri obblighi prolungano il periodo minimo.",
    vatAct: "Legge slovacca sull’IVA, § 76",
  },
  actions: {
    back: "Indietro",
    search: "Cerca originali",
    first: "Prima pagina",
    next: "Continua",
    saved: "Salvato nell’archivio",
    reused: "Questo file è già registrato per la fattura.",
    download: "Scarica file",
    openBill: "Apri fattura del fornitore",
    place: "Applica blocco legale",
    release: "Revoca blocco legale",
    browserFiles:
      "Usa l’area di lavoro web per caricare o scaricare gli originali.",
  },
  fields: {
    company: "Azienda",
    bill: "Fattura del fornitore",
    id: "ID originale",
    sequence: "Numero progressivo",
    date: "Data fattura",
    year: "Anno solare",
    supplier: "Fornitore",
    amount: "Importo",
    currency: "Valuta",
    filename: "Nome del file",
    file: "File originale",
    format: "Formato rilevato",
    bytes: "Dimensione in byte",
    digest: "Impronta SHA-256",
    country: "Paese di registrazione dell’azienda",
    profile: "Profilo di conservazione",
    act: "Base giuridica",
    minimumThrough: "Conservazione minima fino al",
    review: "Verifica della conservazione",
    held: "Blocco legale attivo",
    recordedAt: "Data e ora del database (UTC)",
    actor: "ID di chi ha registrato",
    platform: "Piattaforma di registrazione",
    search: "Fornitore, numero fattura, data, importo o nome del file",
    accountingDocument:
      "Questo originale è il giustificativo contabile della fattura registrata.",
    reused: "Originale già archiviato",
    count: "Originali in questo volume",
    reason: "Motivo o riferimento della pratica",
  },
  errors: {
    forbidden:
      "Il tuo ruolo aziendale non consente questa operazione di archivio.",
    missing: "Non è disponibile alcun record o originale corrispondente.",
    invalid:
      "Controlla i campi e usa un formato supportato di dimensioni fino a 2 MiB.",
    conflict:
      "Il blocco è cambiato. Riapri l’originale e controlla lo stato attuale.",
    integrity:
      "Il file archiviato non ha superato la verifica. Contatta l’amministratore dell’archivio.",
    server: "Non è stato possibile completare l’operazione di archivio.",
    unsaved: "Le modifiche non sono state salvate.",
  },
};
