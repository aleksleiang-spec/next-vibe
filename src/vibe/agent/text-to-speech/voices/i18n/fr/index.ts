import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    voices: "Voix",
    voiceClone: "Clonage de voix",
  },

  list: {
    title: "Mes voix",
    titleShort: "Mes voix",
    description:
      "Tes voix clonées. Chacune lit n'importe quel texte avec la voix de son extrait de référence. Utilise l'identifiant de la voix comme customVoiceId dans la synthèse vocale.",
    response: {
      consent: "Consentement",
      voices: "Voix",
      readAloudVoiceId: "Voix qui lit les réponses du chat",
      creditsPer1000Characters: "Crédits pour 1 000 caractères",
    },
    success: {
      title: "Voix chargées",
      description: "Tes voix enregistrées",
    },
  },

  upload: {
    title: "Cloner une voix",
    titleShort: "Cloner une voix",
    description:
      "Crée une voix à partir d'un extrait audio de 5 à 90 secondes. Une personne doit confirmer le consentement une fois ; une IA ne peut pas le faire à sa place.",
    fields: {
      name: {
        label: "Nom de la voix",
        description: "Le nom affiché dans tes listes de voix.",
        placeholder: "Ma voix de narrateur",
      },
      fileUpload: {
        title: "Extrait de référence",
        description: "MP3, WAV, M4A, OGG, WebM ou FLAC, 10 Mo maximum.",
      },
      files: {
        label: "Extrait audio",
        description:
          "Une seule personne qui parle distinctement, sans musique. L'idéal : 10 à 30 secondes.",
      },
      sampleSeconds: {
        label: "Durée de l'extrait (secondes)",
        description: "Mesurée dans ton navigateur avant l'envoi.",
      },
      transcript: {
        label: "Ce qui est dit dans l'extrait (facultatif)",
        description: "Les mots exacts. Le clone sera plus fidèle.",
        placeholder: "Tape les mots prononcés dans l'extrait",
      },
      consent: {
        label: "Je confirme le consentement pour cette voix",
        description:
          "Obligatoire avant ton premier envoi : cette voix est la tienne ou la personne qui parle t'a donné son accord explicite.",
      },
    },
    response: {
      id: "Identifiant de la voix",
      name: "Nom de la voix",
    },
    success: {
      title: "Voix enregistrée",
      description:
        "Choisis-la dans le studio vocal ou pour faire lire les réponses du chat.",
    },
  },

  update: {
    title: "Modifier la voix",
    titleShort: "Modifier la voix",
    description:
      "Renomme une de tes voix ou choisis-la pour lire à voix haute les réponses du chat.",
    fields: {
      id: {
        label: "Identifiant de la voix",
        description: "La voix à modifier.",
      },
      name: {
        label: "Nom de la voix",
        description: "Nouveau nom de la voix.",
      },
      readAloud: {
        label: "Lire les réponses du chat avec cette voix",
        description: "Une seule voix peut lire tes réponses du chat.",
      },
    },
    response: {
      message: "Résultat",
    },
    success: {
      title: "Voix modifiée",
      description: "Ta modification est enregistrée.",
    },
    saved: "Voix modifiée.",
  },

  remove: {
    title: "Supprimer la voix",
    titleShort: "Supprimer la voix",
    description:
      "Supprime définitivement la voix et son extrait de référence. Les audios déjà créés restent.",
    fields: {
      id: {
        label: "Identifiant de la voix",
        description: "La voix à supprimer.",
      },
    },
    response: {
      message: "Résultat",
    },
    success: {
      title: "Voix supprimée",
      description: "La voix et son extrait ont disparu.",
    },
    deleted: "Voix supprimée.",
  },

  block: {
    title: "Bloquer la voix",
    titleShort: "Bloquer la voix",
    description:
      "Réservé aux admins. Une voix bloquée ne peut plus parler et son propriétaire voit pourquoi.",
    fields: {
      id: {
        label: "Identifiant de la voix",
        description: "La voix à bloquer ou débloquer.",
      },
      blocked: {
        label: "Bloquée",
        description: "Activé bloque la voix, désactivé lève le blocage.",
      },
      reason: {
        label: "Motif",
        description: "Affiché au propriétaire de la voix.",
        placeholder: "Signalée pour usurpation d'identité",
      },
    },
    response: {
      message: "Résultat",
    },
    success: {
      title: "Blocage enregistré",
      description: "Le statut de blocage est à jour.",
    },
    blockedDone: "Voix bloquée.",
    unblockedDone: "Blocage levé.",
  },

  consent: {
    title: "Avant ta première voix",
    text: "Cette voix est la mienne, ou la personne à qui elle appartient m'a donné son accord explicite pour la cloner. Je ne l'utiliserai pas pour me faire passer pour quelqu'un, tromper ou harceler qui que ce soit. unbottled.ai enregistre cette confirmation avec l'heure, mon compte et mon adresse IP, et peut bloquer les voix utilisées de manière abusive.",
    accept: "Je confirme",
  },

  errors: {
    validation: {
      title: "Vérifie ta saisie",
      description: "Certains champs sont vides ou incorrects.",
    },
    unauthorized: {
      title: "Connecte-toi pour utiliser tes voix",
      description: "Le clonage de voix demande un compte.",
    },
    forbidden: {
      title: "Action non autorisée",
      description: "Tu ne peux pas modifier cette voix.",
    },
    notFound: {
      title: "Voix introuvable",
      description: "Elle a été supprimée ou appartient à quelqu'un d'autre.",
    },
    server: {
      title: "Problème de notre côté",
      description: "Réessaie dans un instant.",
    },
    unknown: {
      title: "Erreur inattendue",
      description: "Réessaie dans un instant.",
    },
    network: {
      title: "Pas de connexion",
      description: "Vérifie ta connexion et réessaie.",
    },
    conflict: {
      title: "Existe déjà",
      description:
        "Cette modification entre en conflit avec tes voix enregistrées.",
    },
    unsavedChanges: {
      title: "Modifications non enregistrées",
      description: "Enregistre ou annule d'abord tes modifications.",
    },
    consentRequired:
      "Confirme d'abord le consentement : cette voix est la tienne ou la personne qui parle t'a donné son accord.",
    fileMissing: "Choisis un extrait audio.",
    fileTooLarge: "L'extrait dépasse 10 Mo.",
    fileTooSmall: "Le fichier est trop petit pour contenir une voix.",
    unsupportedType:
      "Ce type de fichier n'est pas pris en charge. Utilise MP3, WAV, M4A, OGG, WebM ou FLAC.",
    tooShort: "L'extrait dure moins de {{seconds}} secondes.",
    tooLong: "L'extrait dure plus de {{seconds}} secondes.",
    limitReached:
      "Tu as {{max}} voix, c'est le maximum. Supprimes-en une d'abord.",
    uploadFailed: "Impossible d'enregistrer l'extrait. Réessaie.",
    blocked: "Cette voix est bloquée : {{reason}}",
    blockedNoReason: "Cette voix a été bloquée pour usage abusif.",
    sampleMissing:
      "L'extrait de référence de cette voix est introuvable. Envoie-le à nouveau.",
  },

  widget: {
    loading: "Chargement de tes voix",
    loadFailed: "Impossible de charger tes voix.",
    retry: "Réessayer",
    back: "Retour",
    signIn: "Connecte-toi pour cloner une voix",
    signInHint:
      "Le clonage de voix demande un compte : chaque voix a ainsi un propriétaire confirmé.",
    emptyTitle: "Aucune voix pour l'instant",
    emptyHint:
      "Envoie 10 à 30 secondes d'une seule personne qui parle. Ensuite, n'importe quel texte peut être lu avec cette voix.",
    addVoice: "Ajouter une voix",
    measuring: "Mesure de l'extrait",
    duration: "{{seconds}} s",
    durationUnknown: "Impossible de lire la durée. Utilise MP3 ou WAV.",
    save: "Enregistrer la voix",
    saving: "Enregistrement",
    cancel: "Annuler",
    price: "{{credits}} crédits pour 1 000 caractères",
    seconds: "Extrait de {{seconds}} s",
    created: "Ajoutée le {{date}}",
    blockedBadge: "Bloquée",
    readAloudBadge: "Lit les réponses du chat",
    useForReadAloud: "Lire les réponses du chat",
    stopReadAloud: "Arrêter la lecture des réponses",
    delete: "Supprimer",
    deleteTitle: "Supprimer {{name}} ?",
    deleteDescription:
      "La voix et son extrait de référence sont supprimés définitivement. Les audios déjà créés restent.",
    deleteConfirm: "Supprimer la voix",
    voiceId: "Identifiant de la voix : {{id}}",
    count: "{{count}} voix sur {{max}}",
    consentAccepted: "Consentement confirmé le {{date}}",
  },

  picker: {
    label: "Tes voix",
    none: "Aucune voix clonée",
    manage: "Gérer mes voix",
    hide: "Masquer mes voix",
    hint: "Clone une voix à partir d'un court extrait, puis choisis-la ici.",
  },
};
