import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "États financiers",
  description:
    "Préparez le bilan et le compte de résultat à partir des écritures comptabilisées. Vérifiez les deux exercices avant l’export.",
  company: "Société",
  year: "Année d’ouverture de l’exercice",
  classification: "Catégorie de taille selon le droit local",
  country: "Pays",
  currency: "Monnaie fonctionnelle",
  current: "Exercice en cours",
  previous: "Exercice précédent",
  form: "Formulaire officiel",
  lines: "Postes des états financiers",
  accounts: "Comptes du grand livre",
  checks: "Écarts de rapprochement (exercice en cours / précédent)",
  blockers: "Points à résoudre",
  downloadWorksheet: "Télécharger le dossier de travail et ses justificatifs",
  downloadXml: "Télécharger le XML validé",
  reviewToken: "Empreinte du dossier de travail",
  preparedAt: "Dossier préparé le",
  ready: "Dossier de travail prêt",
  export: "Vérifier avant l’export XML",
  exportDescription:
    "Indiquez les justificatifs du comptable et validez les chiffres selon le schéma XML officiel.",
  review: "Référence de la revue comptable",
  notes: "Référence de l’annexe validée",
  largeSchedules:
    "Référence du tableau des flux de trésorerie et des variations des capitaux propres",
  reviewed:
    "Je confirme avoir revu les deux exercices et les données de dépôt.",
  nace: "SK NACE (p. ex. 62.01.0)",
  street: "Voie du siège social",
  buildingNumber: "Numéro de voie",
  registrationReference: "Registre du commerce et numéro d’immatriculation",
  preparedOn: "Date d’établissement",
  approvedOn: "Date d’approbation (si approuvé)",
  prepare: "Préparer le dossier de travail",
  validate: "Valider et générer le XML",
  validated: "XML conforme au schéma officiel",
  attachNotes:
    "Joignez l’annexe approuvée séparément lors du dépôt. Conservez le dossier de travail avec le XML.",
  filing: "Ouvrir un brouillon dans le registre des dépôts",
  checklist:
    "Vérifiez la catégorie, le cadre comptable, les obligations d’audit et d’information, les soldes d’ouverture et comparatifs, le détail des comptes, l’absence de compensations indues, les cours de clôture et les ajustements fiscaux et de valorisation. Pour le formulaire ordinaire, confirmez que les ventes affectées couvrent tout le chiffre d’affaires net légal. Indiquez les références des pièces revues et de l’annexe finalisée.",
  sources: "Sources officielles",
  effectiveFrom: "Formulaire applicable à compter du",
  mappedDates: "Période couverte par la vérification des comptes",
  rules: "Règles comptables",
  measure: "Arrêté du ministère des Finances",
  act: "Loi comptable",
  instructions: "Instructions officielles",
  schema: "XSD officiel et SHA-256",
  copied: "Copié",
  copyFailed: "Échec de la copie",
  copyWorksheet: "Copier le dossier de travail",
  copyXml: "Copier le XML",
  unavailable: "Indisponible",
  balance: "Bilan",
  income: "Compte de résultat",
  trace: "Comptes sources",
  turnover: "Chiffre d’affaires net",
  size: {
    micro: "Microentreprise",
    small: "Petite entreprise (formulaire ordinaire)",
    large: "Grande entreprise (formulaire ordinaire)",
  },
  check: {
    trial: "Écart débit-crédit de la balance",
    balance: "Actif diminué du passif, des capitaux propres et du résultat",
    result: "Écart entre le résultat du bilan et celui du compte de résultat",
  },
  errors: {
    forbidden:
      "Accès réservé au comptable, à l’administrateur ou au propriétaire actif de la société.",
    invalid: "Vérifiez la société, l’exercice et les données de dépôt.",
    missing: "La société ou le périmètre du rapport est indisponible.",
    conflict: "Ces données ne permettent pas de préparer les états financiers.",
    server: "Impossible de préparer les états financiers. Réessayez.",
    changed:
      "Préparez à nouveau le dossier et vérifiez les chiffres actualisés.",
  },
  blocker: {
    entity:
      "Ce formulaire est réservé aux sociétés éligibles. Pour une entreprise individuelle, utilisez le dossier du grand livre.",
    country:
      "Aucun modèle réglementaire vérifié pour ce pays. Utilisez le dossier du grand livre.",
    fiscal:
      "Confirmez l’ouverture de l’exercice et choisissez un exercice terminé.",
    classification:
      "Confirmez la catégorie de taille selon les règles comptables applicables.",
    effective:
      "Le formulaire ou l’affectation des comptes n’a pas été vérifié pour ces dates.",
    comparative:
      "Des périodes comptables manquent ou se chevauchent dans l’exercice précédent.",
    periods:
      "Des périodes comptables manquent ou se chevauchent dans l’exercice en cours.",
    open: "Clôturez cette période comptable avant l’export XML.",
    draft:
      "Comptabilisez ou traitez cette écriture en brouillon avant l’export.",
    empty:
      "Aucune écriture comptabilisée dans cet exercice ne justifie les chiffres.",
    limit:
      "La limite d’écritures est atteinte. Le rapprochement complet est indisponible.",
    currency:
      "Confirmez la monnaie fonctionnelle. Le formulaire slovaque exige l’euro.",
    valuation:
      "Cette ligne n’a pas de montant exploitable en monnaie fonctionnelle. Vérifiez le cours comptabilisé et la valorisation.",
    journal:
      "Vérifiez l’intégrité de l’écriture, sa société, sa période et l’égalité débit-crédit.",
    mapping:
      "Ce compte nécessite une affectation vérifiée à un poste officiel.",
    maturity:
      "Justifiez les échéances, les contreparties et le détail des soldes débiteurs et créditeurs.",
    correction:
      "Justifiez la valeur brute, l’amortissement, la dépréciation ou la valorisation de ce compte.",
    allocation:
      "Rapprochez l’ouverture, la clôture ou l’affectation du résultat précédent sur ce compte.",
    sign: "Le solde de ce compte est de sens inverse. Vérifiez le reclassement et les compensations.",
    trial: "Les débits et les crédits comptabilisés diffèrent.",
    balance: "L’actif et les ressources, résultat compris, ne concordent pas.",
    result:
      "Le résultat du bilan et celui du compte de résultat divergent des écritures.",
    rounding:
      "Les totaux en euros entiers ne concordent pas. Revoyez les arrondis du formulaire sans modifier les écritures.",
    review:
      "Saisissez la référence de la revue comptable et confirmez la vérification.",
    notes: "Indiquez la référence de l’annexe préparée séparément.",
    largeSchedules:
      "Indiquez la référence des tableaux de trésorerie et de variation des capitaux propres dans l’annexe des grandes entreprises.",
    identity:
      "Vérifiez la raison sociale, DIČ, IČO, adresse, SK NACE, registre et dates.",
    validator:
      "La validation selon le XSD officiel a échoué. Aucun fichier XML n’a été généré.",
    changed:
      "La société, le périmètre ou les écritures ont changé après la revue. Repréparez le dossier.",
  },
};
