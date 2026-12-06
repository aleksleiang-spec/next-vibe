import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Overené {{time}} (UTC)",
  checkedAtLocal: "Overené {{time}}",
  title: "Dnešný prehľad",
  preview: "V náhľade roly nie je prehľad dostupný.",
  loading: "Načítava sa prehľad…",
  refreshing: "Prehľad sa obnovuje…",
  unavailable: "Prehľad momentálne nie je dostupný.",
  retry: "Skúsiť znova",
  operations: {
    title: "Stav prevádzky",
    scope: "Táto inštancia",
    briefing:
      "Pozrite si nevyriešené chyby a naplánované úlohy, ktorých posledné spustenie zlyhalo.",
    errorAlert: "Nevyriešené typy chýb",
    taskAlert: "Naplánované úlohy so zlyhaním",
    reviewErrors: "Skontrolovať chyby",
    reviewTasks: "Skontrolovať úlohy",
    clear: "Žiadne nevyriešené chyby ani zlyhané naplánované úlohy.",
    partial: "Výsledky niektorých kontrol chýbajú.",
  },
  account: {
    title: "Prehľad účtu",
    unread: "Neprečítané oznámenia",
    latestUnread: "Najnovšie neprečítané oznámenia",
    showingLatest: "Najnovšie: {{shown}} z {{total}}",
    notification: "Oznámenie o účte",
    clear: "Nemáte žiadne neprečítané oznámenia.",
    open: "Otvoriť oznámenia",
  },
};
