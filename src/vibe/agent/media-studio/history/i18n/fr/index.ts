import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    studio: "Media Studio",
    history: "Historique",
  },
  get: {
    title: "Vos créations",
    titleShort: "Créations",
    description:
      "Images, vidéos, musique, effets sonores, voix et transcriptions créées dans le Studio, en chat ou via l'API. Les plus récentes d'abord.",
    fields: {
      kind: {
        label: "Type",
        description:
          "image, video, music, sound, speech ou transcribe. Laissez vide pour tout voir.",
      },
      cursor: {
        label: "Curseur de page",
        description:
          "Laissez vide pour les résultats les plus récents. Pour continuer, passez le nextCursor de la page précédente.",
      },
    },
    response: {
      deletable: "Suppression possible",
      items: "Créations",
      id: "ID",
      kind: "Type",
      title: "Prompt",
      createdAt: "Créé le",
      status: "Statut",
      url: "Fichier",
      transcript: "Transcription",
      credits: "Crédits",
      model: "Modèle",
      settings: "Réglages",
      source: "Créé dans",
      threadId: "Conversation",
      rootFolderId: "Dossier",
      nextCursor: "Curseur de la page suivante",
    },
    success: {
      title: "Historique chargé",
      description: "Vos créations sont listées.",
    },
    errors: {
      validation: {
        title: "Filtre invalide",
        description: "Vérifiez le type et la page, puis réessayez.",
      },
      unauthorized: {
        title: "Non connecté",
        description: "Connectez-vous pour voir vos créations.",
      },
      forbidden: {
        title: "Accès refusé",
        description: "Vous ne voyez que vos propres créations.",
      },
      notFound: {
        title: "Rien ici",
        description: "Aucune création ne correspond à ce filtre.",
      },
      server: {
        title: "Historique indisponible",
        description:
          "Impossible de charger votre historique. Réessayez dans un instant.",
      },
      network: {
        title: "Connexion perdue",
        description: "Vérifiez votre connexion et réessayez.",
      },
      unknown: {
        title: "Un problème est survenu",
        description: "Impossible de charger votre historique. Réessayez.",
      },
      conflict: {
        title: "Historique modifié",
        description: "Rechargez pour voir les derniers résultats.",
      },
      unsavedChanges: {
        title: "Modifications non enregistrées",
        description: "Enregistrez ou annulez d'abord vos modifications.",
      },
    },
  },
  delete: {
    title: "Supprimer un média",
    action: "Supprimer",
    description: "Supprimez définitivement un élément de votre Media Studio.",
    confirmTitle: "Supprimer cet élément ?",
    confirmDescription:
      "Cet élément disparaîtra définitivement de votre bibliothèque. Si son fichier est stocké chez nous, il sera aussi supprimé.",
    cancel: "Annuler",
    deleted: "Média supprimé",
    failed: "Impossible de supprimer cet élément. Réessayez.",
    notFound: "Cet élément est introuvable ou vous n’y avez pas accès.",
    inProgress: "Attendez la fin de la génération pour supprimer cet élément.",
    invalid: "Utilisez l’identifiant et la source indiqués par media-history.",
    idHint: "Identifiant de l’élément dans votre bibliothèque.",
    sourceHint: "Lieu de création de l’élément.",
    unavailable: "Média supprimé ou indisponible",
  },
  widget: {
    title: "Vos créations",
    titles: {
      image: "Vos images",
      video: "Vos vidéos",
      music: "Vos morceaux",
      sound: "Vos effets sonores",
      speech: "Vos voix off",
      transcribe: "Vos transcriptions",
    },
    count: "{{count}} au total",
    error: "Votre historique n'a pas pu être chargé.",
    retry: "Actualiser",
    loadMore: "Afficher plus",
    loadingMore: "Chargement",
    loadMoreFailed: "Impossible de charger la suite.",
    endOfList: "C'est tout.",
    moreHint:
      "{{shown}} sur {{count}} affichés. Résultats plus anciens : curseur {{cursor}}",
    emptyTitle: "Rien de créé pour l'instant",
    emptyHint: "Chaque résultat arrive ici, prêt à télécharger.",
    emptyKindHint: "Votre premier résultat apparaît ici dès qu'il est prêt.",
    runAgain: "Relancer",
    editImage: "Retoucher cette image",
    upscaleImage: "Agrandir cette image",
    upscaled: "Agrandissement {{title}}",
    download: "Télécharger",
    copyPrompt: "Copier le prompt",
    copied: "Copié",
    copyFailed: "Copie bloquée",
    openInChat: "Ouvrir dans le chat",
    continueInChat: "Continuer dans le chat",
    chatPrompt: "Voici ce que j'ai créé : {{url}}\n\nPrompt : {{prompt}}",
    open: "Ouvrir en taille réelle",
    credits: "{{amount}} crédits",
    source: {
      studio: "via le Studio",
      chat: "via le chat",
      api: "via l'API",
    },
    status: {
      queued: "En file d'attente",
      running: "Génération en cours",
      saving: "Enregistrement",
      completed: "Terminé",
      failed: "Échec",
    },
    pendingHint: "La vidéo et la musique prennent souvent quelques minutes.",
    kinds: {
      image: "Image",
      video: "Vidéo",
      music: "Musique",
      sound: "Son",
      speech: "Voix",
      transcribe: "Transcription",
    },
  },
};
