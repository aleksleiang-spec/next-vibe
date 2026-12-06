import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  review: "Revisar",
  edit: "Editar",
  checking: "Comprobando los requisitos…",
  confirming: "Confirmando…",
  checkStatus: "Comprobar el estado",
  uncertain:
    "Aún no sabemos si se confirmó. Comprueba el estado antes de volver a intentarlo.",
  unavailable: "No se pudo comprobar esta acción. Inténtalo de nuevo.",
  invalidSelection: "La selección ha cambiado. Revísala de nuevo.",
  latestResult: "Último resultado",
  previousResult: "Resultado anterior",
  resultReady: "Resultado listo",
  result: "Resultado",
  resultWithTitle: "{{title}}: completado",
  reference: "Referencia",
  entered: "Introducido",
  fromRecord: "Del registro",
  grantReview: "Revisar la asignación",
  grantConfirm: "Asignar {{amount}} créditos a {{target}}",
  grantDone: "{{target}} recibió {{amount}} créditos.",
  grantRange: "Introduce un número entero entre 1 y 10.000.",
  grantIneligible: "Esta cuenta no puede recibir créditos.",
  keyCreateReview: "Revisar la nueva clave de API",
  keyCreateCapped:
    "Crear {{name}} con un límite mensual de {{amount}} créditos",
  keyCreateUncapped: "Crear {{name}} sin límite mensual",
  keyCreated: "La clave de API {{name}} está lista.",
  keyNameInvalid: "Introduce un nombre de entre 1 y 100 caracteres.",
  keyCapInvalid:
    "Introduce un número entero entre 1 y 100.000 o deja el límite en blanco.",
  keyIneligible:
    "Esta cuenta necesita acceso de pago para crear una clave de API.",
  keyActiveLimit: "Revoca una clave activa antes de crear otra.",
  keyRevokeReview: "Revisar la revocación",
  keyRevokeConfirm: "Revocar {{name}}",
  keyRevoked: "La clave de API {{name}} se ha revocado.",
  keyUnavailable: "Ya no se puede revocar esta clave.",
  keyTarget: "{{name}} ({{prefix}})",
  newGrant: "Asignar más créditos",
  keySecretUnavailable:
    "La clave ya está registrada. Su valor secreto solo se muestra una vez.",
};
