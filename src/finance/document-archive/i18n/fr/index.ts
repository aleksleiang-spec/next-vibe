import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  list: {
    title: "Archives des originaux",
    description: "Retrouvez les originaux rattachés aux factures fournisseurs.",
    empty: "Aucun original trouvé.",
  },
  register: {
    title: "Archiver l’original",
    description:
      "Choisissez le fichier original au format PDF, XML, JPG ou PNG, dans la limite de 2 Mio.",
  },
  original: {
    title: "Vérifier l’original",
    description: "Vérifiez l’intégrité du fichier avant de le télécharger.",
    provenance: "Données d’archivage",
  },
  export: {
    title: "Exporter les archives de l’année",
    description:
      "Téléchargez les lots ZIP contenant les originaux, un index et les empreintes SHA-256.",
    more: "Enregistrez ce lot, puis passez au suivant.",
    complete: "Ce lot est le dernier.",
  },
  hold: {
    title: "Conservation et gel juridique",
    description:
      "Indiquez le motif de la décision et la référence du dossier, le cas échéant.",
    clear: "Aucun gel juridique en cours",
  },
  retention: {
    jurisdiction:
      "Confirmez la juridiction et les règles applicables. Conservez l’original en attendant.",
    date: "Vérifiez le texte applicable à la date du document. Conservez l’original en attendant.",
    category:
      "Faites confirmer la catégorie et l’exercice par la comptabilité. Conservez l’original en attendant.",
    extensions:
      "Faites vérifier si la TVA, un contrôle ou une autre règle prolonge le délai minimal.",
    vatAct: "Loi slovaque sur la TVA, article 76",
  },
  actions: {
    back: "Retour",
    search: "Chercher les originaux",
    first: "Première page",
    next: "Continuer",
    saved: "Enregistré dans les archives",
    reused: "Ce fichier figure déjà dans les archives de cette facture.",
    download: "Télécharger le fichier",
    openBill: "Ouvrir la facture fournisseur",
    place: "Mettre sous gel juridique",
    release: "Lever le gel juridique",
    browserFiles:
      "Utilisez l’espace web pour importer ou télécharger les originaux.",
  },
  fields: {
    company: "Société",
    bill: "Facture fournisseur",
    id: "Identifiant de l’original",
    sequence: "Numéro d’ordre",
    date: "Date de la facture",
    year: "Année civile",
    supplier: "Fournisseur",
    amount: "Montant",
    currency: "Devise",
    filename: "Nom du fichier",
    file: "Fichier original",
    format: "Format détecté",
    bytes: "Taille en octets",
    digest: "Empreinte SHA-256",
    country: "Pays d’immatriculation de la société",
    profile: "Profil de conservation",
    act: "Base légale",
    minimumThrough: "À conserver au moins jusqu’au",
    review: "Vérification de la conservation",
    held: "Gel juridique en cours",
    recordedAt: "Horodatage de la base de données (UTC)",
    actor: "Identifiant de la personne ayant enregistré",
    platform: "Plateforme de saisie",
    search: "Fournisseur, numéro de facture, date, montant ou nom du fichier",
    accountingDocument:
      "Cet original est la pièce comptable de la facture enregistrée.",
    reused: "Original déjà archivé",
    count: "Originaux dans ce lot",
    reason: "Motif ou référence du dossier",
  },
  errors: {
    forbidden: "Votre rôle dans la société ne permet pas cette opération.",
    missing: "Aucun dossier ni original correspondant n’est disponible.",
    invalid:
      "Vérifiez les champs et utilisez un format accepté de 2 Mio maximum.",
    conflict:
      "Le gel a changé. Rouvrez l’original et vérifiez son état actuel.",
    integrity:
      "L’intégrité du fichier n’a pas pu être confirmée. Contactez l’administration des archives.",
    server: "Cette opération d’archivage n’a pas abouti.",
    unsaved: "Vos modifications ne sont pas enregistrées.",
  },
};
