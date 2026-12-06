import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Verificato il {{time}} (UTC)",
  checkedAtLocal: "Verificato il {{time}}",
  title: "Riepilogo di oggi",
  preview: "Il riepilogo non è disponibile nell’anteprima del ruolo.",
  loading: "Caricamento del riepilogo…",
  refreshing: "Aggiornamento…",
  unavailable: "Il riepilogo al momento non è disponibile.",
  retry: "Riprova",
  operations: {
    title: "Stato del sistema",
    scope: "Questa istanza",
    briefing:
      "Controlla gli errori aperti e le attività pianificate la cui ultima esecuzione non è riuscita.",
    errorAlert: "Tipi di errore non risolti",
    taskAlert: "Attività pianificate non riuscite",
    reviewErrors: "Controlla gli errori",
    reviewTasks: "Controlla le attività",
    clear: "Nessun errore aperto né attività pianificata non riuscita.",
    partial: "Alcuni risultati non sono disponibili.",
  },
  account: {
    title: "Riepilogo del tuo account",
    unread: "Notifiche da leggere",
    latestUnread: "Ultime notifiche da leggere",
    showingLatest: "Mostrate le {{shown}} più recenti di {{total}}",
    notification: "Notifica dell’account",
    clear: "Non hai notifiche da leggere.",
    open: "Apri le notifiche",
  },
};
