import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "crédits",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Achat frauduleux remboursé",
      chargeback: "Rétrofacturation",
      duplicateGrant: "Attribution en double",
      correction: "Correction",
    },
  },
  post: {
    title: "Retirer des crédits",
    titleShort: "Retirer des crédits",
    description:
      "Reprenez des crédits sur un compte : tout le reste d'un pack, ou un montant prélevé d'abord sur les packs les plus récents. Le solde ne passe jamais sous 0. Chaque retrait est inscrit au registre et au journal d'audit.",
    fields: {
      userId: {
        label: "ID du compte",
        description: "Le compte sur lequel les crédits sont repris",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID du pack",
        description:
          "Retire tout ce qui reste dans ce pack. Laissez vide pour retirer un montant.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Montant",
        description:
          "Crédits à reprendre, en commençant par les packs les plus récents. Laissez vide si vous indiquez un ID de pack.",
        placeholder: "500",
      },
      reason: {
        label: "Motif",
        description: "Inscrit sur l'écriture et dans le journal d'audit",
      },
      note: {
        label: "Note",
        description:
          "Contexte facultatif pour l'audit, par exemple l'ID du remboursement ou du ticket",
        placeholder: "Remboursement Whop r_123",
      },
    },
    response: {
      revokedCredits: "Retirés",
      requestedCredits: "Demandés",
      unrecoveredCredits: "Déjà dépensés",
      balanceAfter: "Solde après retrait",
      packs: "Packs vidés",
      packId: "Pack",
      revoked: "Retirés",
      remaining: "Reste dans le pack",
      message: "Résultat",
    },
    widget: {
      hint: "Un ID de pack vide ce pack ; un montant est prélevé d'abord sur les packs les plus récents. Les gains de parrainage ne sont touchés que si vous indiquez leur pack.",
      submit: "Retirer les crédits",
      back: "Retour",
      done: "{{revoked}} crédits retirés sur {{requested}}. Solde actuel : {{balance}}.",
      partial:
        "{{unrecovered}} crédits étaient déjà dépensés et n'ont pas pu être repris.",
      nothing: "Rien à retirer : les packs sont déjà vides.",
    },
  },
  errors: {
    validation: {
      title: "Saisie invalide",
      description: "Vérifiez l'ID du compte, l'ID du pack et le montant",
    },
    unauthorized: {
      title: "Non connecté",
      description: "Connectez-vous en tant qu'admin pour retirer des crédits",
    },
    forbidden: {
      title: "Réservé aux admins",
      description: "Seuls les admins peuvent retirer des crédits",
    },
    notFound: {
      title: "Introuvable",
      description: "Le compte ou le pack n'existe pas",
    },
    conflict: {
      title: "Conflit",
      description: "Le solde vient de changer. Réessayez.",
    },
    server: {
      title: "Erreur serveur",
      description: "Impossible de retirer les crédits",
    },
    network: {
      title: "Erreur réseau",
      description: "La requête n'a pas atteint le serveur",
    },
    unknown: {
      title: "Erreur inconnue",
      description: "Un problème inattendu est survenu",
    },
    unsavedChanges: {
      title: "Modifications non enregistrées",
      description: "Enregistrez ou annulez d'abord vos modifications",
    },
    chooseOne: "Indiquez un ID de pack ou un montant, pas les deux",
    userNotFound: "Le compte {{userId}} n'existe pas",
    packNotFound: "Le pack {{packId}} n'appartient pas à ce compte",
    noActor: "Aucun admin connecté n'est à l'origine de ce retrait",
  },
  success: {
    title: "Crédits retirés",
    description: "Le registre et le solde sont à jour",
  },
};
