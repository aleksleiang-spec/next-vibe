import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Retour",
  list: {
    title: "Registre des dépôts",
    description:
      "Consultez les dépôts réglementaires et leurs accusés originaux par entreprise et par période.",
    empty: "Aucun dépôt pour cette sélection.",
    chooseCompany: "Choisissez une entreprise pour consulter ses dépôts.",
    loading: "Chargement de l’historique des dépôts…",
    clearPeriod: "Toutes les périodes",
    previous: "Précédente",
    page: "Page {{page}}",
    next: "Suivante",
    total: "Dépôts",
  },
  draft: {
    title: "Nouveau brouillon",
    description:
      "Choisissez le type de dépôt, la période et le mode de traitement. Le registre conserve une copie figée du fichier.",
    save: "Enregistrer le brouillon",
    saved: "Brouillon enregistré",
    statementDates: "Saisissez les deux dates au format AAAA-MM-JJ.",
    vatPeriod:
      "Indiquez AAAA-MM, AAAA-Q1 à AAAA-Q4 ou AAAA pour un dépôt annuel.",
    controlHelp:
      "Laissez le fichier vide pour produire un KVDPH ordinaire à partir du rapport. Joignez le XML officiel pour rectifier ou remplacer un dépôt confirmé.",
    attachmentHelp:
      "Joignez le fichier PDF ou XML exact que vous comptez déposer. Saisissez le code de formulaire qu’il porte. Limite de 2 Mio.",
  },
  actions: {
    title: "Action sur le dépôt",
    description: "Choisissez une action et vérifiez les données du dépôt.",
    export: "Préparer le téléchargement",
    simulate: "Lancer la simulation",
    confirm: "Consigner l’accusé officiel",
    saved: "Dépôt mis à jour",
    save: "Appliquer",
    exportHelp:
      "Déposez le fichier enregistré sur le portail habilité. Conservez l’accusé positif de l’administration pour le consigner ici.",
    simulationHelp:
      "Cette simulation s’exécute en local et fournit une référence de test.",
    confirmedHelp:
      "Une personne habilitée a consigné un accusé positif de l’administration indiquée.",
    receiptHelp:
      "Saisissez les dates au format AAAA-MM-JJ et joignez l’accusé positif original en PDF ou XML, dans la limite de 2 Mio.",
    attest:
      "J’ai vérifié que l’accusé positif correspond à cette entreprise, à cette période et à ce fichier précis.",
    saveOriginal: "Enregistrer le fichier original",
    portal: "Portail de dépôt",
    guide: "Guide officiel eDane",
    form: "Formulaire ou guide officiel",
    report: "Ouvrir le rapport source",
    replace: "Créer un dépôt de remplacement",
    correct: "Créer un dépôt rectificatif",
  },
  original: {
    title: "Accusé officiel original",
    description:
      "Téléchargez le fichier exact joint à la consignation de l’accusé de réception.",
  },
  fields: {
    company: "Entreprise",
    filing: "Identifiant du dépôt",
    country: "Pays",
    kind: "Type de dépôt",
    mode: "Mode",
    status: "État",
    source: "Origine du fichier",
    period: "Période de TVA",
    from: "Début de période",
    to: "Fin de période",
    form: "Code du formulaire",
    formFrom: "Formulaire valable depuis le",
    formTo: "Formulaire valable jusqu’au",
    previous: "Identifiant du dépôt précédent",
    relation: "Lien entre dépôts",
    artifact: "Fichier à déposer",
    mediaType: "Type de fichier",
    original: "Fichier original",
    sha256: "SHA-256",
    created: "Brouillon enregistré le",
    operator: "Responsable",
    platform: "Canal d’accès",
    downloaded: "Téléchargement mis à disposition le",
    resolved: "Résultat consigné le",
    successor: "Identifiant du dépôt suivant",
    simulation: "Référence de simulation",
    reference: "Référence de l’accusé de réception",
    issuer: "Administration émettrice",
    submitted: "Date du dépôt",
    acknowledged: "Date de l’accusé",
    receipt: "Accusé officiel positif",
    page: "Page",
  },
  kinds: {
    vat: "Déclaration de TVA",
    control: "État de contrôle de la TVA",
    statements: "États financiers",
  },
  modes: {
    manual: "Dépôt manuel",
    sandbox: "Environnement de test local",
  },
  statuses: {
    draft: "Brouillon",
    downloaded: "Téléchargé",
    simulated: "Simulé",
    confirmed: "Confirmé par l’opérateur",
  },
  relations: {
    correction: "Rectification de",
    replacement: "Remplacement de",
  },
  sources: {
    report: "Produit à partir du rapport",
    operator: "Original fourni par l’opérateur",
  },
  errors: {
    invalid: "Vérifiez les données du dépôt.",
    forbidden: "Cette opération exige une habilitation dans l’entreprise.",
    missing:
      "Aucun dépôt ni original ne correspond à cette entreprise et à cet identifiant.",
    conflict:
      "L’action est incompatible avec l’état du dépôt, un dépôt lié ou l’accusé de réception.",
    server: "L’opération a échoué. Réessayez.",
    unsaved: "Vérifiez les modifications non enregistrées.",
    period: "Saisissez une période valide pour ce type de dépôt.",
    previous:
      "Choisissez un dépôt antérieur de la même entreprise, avec le même formulaire, la même période et le même mode.",
    artifact:
      "Joignez le fichier PDF ou XML exact et vérifiez le code du formulaire.",
    control:
      "L’état de contrôle doit correspondre au formulaire officiel, à l’entreprise, à la période et au type de dépôt, et passer la validation XSD.",
    receipt:
      "Joignez l’accusé positif et vérifiez sa référence, les dates et l’empreinte du fichier déposé.",
  },
};
