import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  review: "Vérifier",
  edit: "Modifier",
  checking: "Vérification des conditions…",
  confirming: "Confirmation en cours…",
  checkStatus: "Vérifier le statut",
  uncertain:
    "Le résultat de la confirmation est incertain. Vérifiez le statut avant de réessayer.",
  unavailable: "Impossible de vérifier cette action. Réessayez.",
  invalidSelection: "La sélection a changé. Vérifiez-la de nouveau.",
  latestResult: "Dernier résultat",
  previousResult: "Résultat précédent",
  resultReady: "Le résultat est prêt",
  result: "Résultat",
  resultWithTitle: "{{title}} : terminé",
  reference: "Référence",
  entered: "Saisi",
  fromRecord: "Issu du dossier",
  grantReview: "Vérifier l’attribution",
  grantConfirm: "Attribuer {{amount}} crédits à {{target}}",
  grantDone: "{{target}} a reçu {{amount}} crédits.",
  grantRange: "Saisissez un nombre entier de 1 à 10 000.",
  grantIneligible: "Ce compte ne peut pas recevoir de crédits.",
  keyCreateReview: "Vérifier la nouvelle clé API",
  keyCreateCapped:
    "Créer {{name}} avec un plafond mensuel de {{amount}} crédits",
  keyCreateUncapped: "Créer {{name}} sans plafond mensuel",
  keyCreated: "La clé API {{name}} est prête.",
  keyNameInvalid: "Saisissez un nom de 1 à 100 caractères.",
  keyCapInvalid:
    "Saisissez un entier de 1 à 100 000 ou laissez le plafond vide.",
  keyIneligible: "Ce compte a besoin d’un accès payant pour créer une clé API.",
  keyActiveLimit: "Révoquez une clé active avant d’en créer une autre.",
  keyRevokeReview: "Vérifier la révocation",
  keyRevokeConfirm: "Révoquer {{name}}",
  keyRevoked: "La clé API {{name}} a été révoquée.",
  keyUnavailable: "Cette clé ne peut plus être révoquée.",
  keyTarget: "{{name}} ({{prefix}})",
  newGrant: "Attribuer d’autres crédits",
  keySecretUnavailable:
    "La clé existe déjà. Sa valeur secrète ne peut être affichée qu’une fois.",
};
