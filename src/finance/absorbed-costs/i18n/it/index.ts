import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Costi fornitori a nostro carico",
  titleShort: "A nostro carico",
  description:
    "Quanto i fornitori hanno fatturato per tentativi di generazione non addebitati a nessun utente, per giorno UTC e fornitore.",
  tag: "Finanza",
  fields: {
    days: {
      label: "Giorni",
      description: "Giorni UTC mostrati, oggi incluso (da 1 a 90)",
    },
  },
  response: {
    windowFrom: "Dal (UTC)",
    windowTo: "Al (UTC)",
    totalAbsorbedUsd: "A nostro carico",
    totalAttempts: "Tentativi non addebitati",
    sharePct: "Quota del costo dei tentativi",
    unsettledAttempts: "In attesa del controllo sul registro",
    days: "Per giorno e fornitore",
    models: "Modelli coinvolti",
  },
  widget: {
    range: "{{days}} giorni",
    loading: "Caricamento dei costi a nostro carico",
    window: "Dal {{from}} al {{to}} (UTC)",
    shareHint:
      "Costi a nostro carico divisi per il costo di tutti i tentativi controllati",
    unsettledHint:
      "Il task di regolazione li controlla circa 2 ore dopo la fine",
    columns: {
      day: "Giorno (UTC)",
      provider: "Fornitore",
      model: "Modello",
      absorbed: "A nostro carico",
      attempts: "Tentativi",
      share: "Quota",
    },
    compactDay: "{{day}} · {{provider}}",
    compactAttempts: "Tentativi: {{attempts}} · quota: {{share}}",
    empty: {
      title: "Nessun costo a nostro carico nel periodo",
      message:
        "Ogni tentativo controllato è finito nel registro di un utente, oppure non ne è ancora stato registrato nessuno.",
    },
    scope:
      "A nostro carico: il fornitore ha fatturato il tentativo, ma nessuna voce del registro lo ha addebitato. Vale per interruzioni prima del primo chunk, reinvii del guard, job media falliti ed embedding non addebitati. Importi in USD del fornitore, prima del nostro ricarico. Gli avvisi finanziari e il controllo margine li contano accanto al registro.",
  },
  success: {
    title: "Costi a nostro carico caricati",
    description:
      "Tentativi dei fornitori non addebitati per giorno e fornitore",
  },
  errors: {
    validation: {
      title: "Controlla il periodo",
      description: "Scegli da 1 a 90 giorni.",
    },
    forbidden: {
      title: "Serve l'accesso admin",
      description: "Solo gli admin vedono i costi dei fornitori.",
    },
    server: {
      title: "Impossibile caricare i costi fornitori a nostro carico",
      description: "Ricarica il report.",
    },
  },
};
