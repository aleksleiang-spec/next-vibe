import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  review: "Skontrolovať",
  edit: "Upraviť",
  checking: "Overujú sa podmienky…",
  confirming: "Potvrdzuje sa…",
  checkStatus: "Overiť stav",
  uncertain:
    "Výsledok potvrdenia nie je istý. Pred ďalším pokusom overte stav.",
  unavailable: "Akciu sa nepodarilo overiť. Skúste znova.",
  invalidSelection: "Výber sa zmenil. Skontrolujte ho znova.",
  latestResult: "Posledný výsledok",
  previousResult: "Predchádzajúci výsledok",
  resultReady: "Výsledok je pripravený",
  result: "Výsledok",
  resultWithTitle: "{{title}}: dokončené",
  reference: "Referencia",
  entered: "Zadané",
  fromRecord: "Zo záznamu",
  grantReview: "Skontrolovať pridelenie",
  grantConfirm: "Prideliť {{amount}} kreditov účtu {{target}}",
  grantDone: "Účet {{target}} získal {{amount}} kreditov.",
  grantRange: "Zadajte celé číslo od 1 do 10 000.",
  grantIneligible: "Tomuto účtu nemožno prideliť kredity.",
  keyCreateReview: "Skontrolovať nový kľúč API",
  keyCreateCapped: "Vytvoriť {{name}} s mesačným limitom {{amount}} kreditov",
  keyCreateUncapped: "Vytvoriť {{name}} bez mesačného limitu",
  keyCreated: "Kľúč API {{name}} je pripravený.",
  keyNameInvalid: "Zadajte názov s 1 až 100 znakmi.",
  keyCapInvalid:
    "Zadajte celé číslo od 1 do 100 000 alebo nechajte limit prázdny.",
  keyIneligible:
    "Na vytvorenie kľúča API potrebuje tento účet platený prístup.",
  keyActiveLimit: "Pred vytvorením ďalšieho kľúča odvolajte jeden aktívny.",
  keyRevokeReview: "Skontrolovať odvolanie",
  keyRevokeConfirm: "Odvolať {{name}}",
  keyRevoked: "Kľúč API {{name}} bol odvolaný.",
  keyUnavailable: "Tento kľúč už nemožno odvolať.",
  keyTarget: "{{name}} ({{prefix}})",
  newGrant: "Prideliť ďalšie kredity",
  keySecretUnavailable:
    "Kľúč už existuje. Jeho tajná hodnota sa zobrazí iba raz.",
};
