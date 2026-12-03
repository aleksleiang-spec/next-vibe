import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "Caricamento",
  firstRun: "Non ci sono ancora dati",
  filteredEmpty: "Nessun risultato con questi filtri",
  failed: "Impossibile caricare questa pagina",
  retry: "Riprova",
  cached: "Stai vedendo i dati salvati",
  cachedAt: "Salvati il {{time}}",
  stale: "Questa fonte è in ritardo",
  partial: "I dati di questa fonte sono incompleti",
  asOf: "Dati aggiornati al {{time}}",
  queueZero: "Non hai nulla in sospeso",
};
