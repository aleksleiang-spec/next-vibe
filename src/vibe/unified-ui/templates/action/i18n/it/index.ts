import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  review: "Verifica",
  edit: "Modifica",
  checking: "Verifica dei requisiti…",
  confirming: "Conferma in corso…",
  checkStatus: "Controlla lo stato",
  uncertain:
    "L’esito della conferma è incerto. Controlla lo stato prima di riprovare.",
  unavailable: "Impossibile verificare l’azione. Riprova.",
  invalidSelection: "La selezione è cambiata. Verificala di nuovo.",
  latestResult: "Ultimo risultato",
  previousResult: "Risultato precedente",
  resultReady: "Il risultato è pronto",
  result: "Esito",
  resultWithTitle: "{{title}}: completato",
  reference: "Riferimento",
  entered: "Inserito",
  fromRecord: "Dal record",
  grantReview: "Verifica l’assegnazione",
  grantConfirm: "Assegna {{amount}} crediti a {{target}}",
  grantDone: "{{target}} ha ricevuto {{amount}} crediti.",
  grantRange: "Inserisci un numero intero da 1 a 10.000.",
  grantIneligible: "Questo account non può ricevere crediti.",
  keyCreateReview: "Verifica la nuova chiave API",
  keyCreateCapped: "Crea {{name}} con un tetto mensile di {{amount}} crediti",
  keyCreateUncapped: "Crea {{name}} senza tetto mensile",
  keyCreated: "La chiave API {{name}} è pronta.",
  keyNameInvalid: "Inserisci un nome da 1 a 100 caratteri.",
  keyCapInvalid:
    "Inserisci un numero intero da 1 a 100.000 o lascia vuoto il limite.",
  keyIneligible:
    "Per creare una chiave API, questo account deve avere un accesso a pagamento.",
  keyActiveLimit: "Revoca una chiave attiva prima di crearne un’altra.",
  keyRevokeReview: "Verifica la revoca",
  keyRevokeConfirm: "Revoca {{name}}",
  keyRevoked: "La chiave API {{name}} è stata revocata.",
  keyUnavailable: "Questa chiave non può più essere revocata.",
  keyTarget: "{{name}} ({{prefix}})",
  newGrant: "Assegna altri crediti",
  keySecretUnavailable:
    "La chiave esiste già. Il valore segreto è visibile una sola volta.",
};
