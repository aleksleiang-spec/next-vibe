import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    threads: "Fils",
    folders: "Dossiers",
    files: "Fichiers",
    messages: "Messages",
    characters: "Skills",
    memories: "Mémoires",
    favorites: "Favoris",
    credits: "Crédits",
    balance: "Solde",
    permissions: "Permissions",
    hotkey: "Raccourci",
    cli: "CLI",
    speech: "Voix",
    sharing: "Partage",
    settings: "Paramètres",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Privé",
      shared: "Partagé",
      public: "Public",
      incognito: "Incognito",
      background: "Arrière-plan",
      remote: "Distant",
    },
    foldersShort: {
      private: "Privé",
      shared: "Partagé",
      public: "Public",
      incognito: "Incognito",
      background: "Arrière-plan",
      remote: "Distant",
    },
  },
  enums: {
    role: {
      user: "Utilisateur",
      assistant: "Assistant",
      system: "Système",
      tool: "Outil",
      error: "Erreur",
    },
    threadModerationStatus: {
      visible: "Visible",
      underReview: "En cours d'examen",
      removed: "Supprimé",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Contenu illégal",
      abuse: "Abus ou harcèlement",
      csamFlag: "Risque pour la protection des mineurs",
      other: "Autre",
    },
    threadModerationAction: {
      dismiss: "Rejeter les signalements (rétablir)",
      remove: "Supprimer le contenu",
      banAuthor: "Supprimer et bannir l'auteur",
    },
    threadStatus: {
      active: "Actif",
      archived: "Archivé",
      deleted: "Supprimé",
    },
    viewMode: {
      linear: "Linéaire",
      threaded: "Arborescente",
      flat: "À plat",
      debug: "Débogage",
    },
  },
  components: {
    sidebar: {
      login: "Se connecter",
      logout: "Se déconnecter",
      footer: {
        account: "Compte",
        profile: "Profil",
        balance: "Solde",
        buy: "Acheter",
        freeCreditsLeft: "Crédits gratuits",
      },
    },
    credits: {
      credit: "{{count}} crédit",
      credits: "{{count}} crédits",
    },
    navigation: {
      subscription: "Abonnement et crédits",
      referral: "Programme de parrainage",
      help: "Aide",
      about: "À propos",
    },
    confirmations: {
      deleteMessage: "Voulez-vous vraiment supprimer ce message ?",
    },
    welcomeTour: {
      authDialog: {
        title: "Débloquez les dossiers privés et partagés",
        description:
          "Inscrivez-vous ou connectez-vous pour accéder aux dossiers privés et partagés. Vos discussions seront synchronisées sur tous vos appareils.",
        continueTour: "Continuer la visite",
        signUp: "S'inscrire / Se connecter",
      },
      buttons: {
        back: "Retour",
        close: "Fermer",
        last: "Terminer",
        next: "Suivant",
        skip: "Passer",
      },
      welcome: {
        title: "Bienvenue sur {{appName}} !",
        description:
          "Votre plateforme d'IA respectueuse de la vie privée : {{modelCount}} modèles, un filtrage du contenu que vous contrôlez et la liberté d'expression comme principe.",
        subtitle: "Une visite rapide pour bien démarrer.",
      },
      aiCompanion: {
        title: "Choisissez votre compagnon IA",
        description:
          "Choisissez parmi {{modelCount}} modèles d'IA : grand public, open source et non censurés.",
        tip: "Cliquez pour ouvrir le sélecteur de modèle et choisir votre compagnon.",
      },
      rootFolders: {
        title: "Vos dossiers de discussion",
        description:
          "Organisez vos discussions dans différents dossiers, chacun avec ses propres règles de confidentialité :",
        private: {
          name: "Privé",
          suffix: "visible par vous seul",
        },
        incognito: {
          name: "Incognito",
          suffix: "aucun historique enregistré",
        },
        shared: {
          name: "Partagé",
          suffix: "collaborez avec d'autres",
        },
        public: {
          name: "Public",
          suffix: "visible par tous",
        },
      },
      privateFolder: {
        name: "Dossier privé",
        suffix: "",
        description:
          "Vos discussions privées ne sont visibles que par vous. Idéal pour les sujets sensibles.",
      },
      incognitoFolder: {
        name: "Dossier incognito",
        suffix: "",
        description:
          "Discutez sans enregistrer l'historique sur le serveur. Les messages sont stockés localement dans votre navigateur et y restent jusqu'à ce que vous les effaciez.",
        note: "Aucune donnée n'est stockée sur nos serveurs pendant les sessions incognito (les médias générés sont stockés temporairement pour des raisons techniques).",
      },
      sharedFolder: {
        name: "Dossier partagé",
        suffix: "",
        description:
          "Collaborez avec des personnes précises en leur donnant accès à ce dossier.",
      },
      publicFolder: {
        name: "Dossier public",
        suffix: "",
        description:
          "Partagez vos conversations avec l'IA avec le monde entier. Les autres peuvent consulter et dupliquer vos fils.",
        note: "Tout ce qui se trouve dans Public est visible par tous les utilisateurs et les moteurs de recherche.",
      },
      newChatButton: {
        title: "Lancer une nouvelle discussion",
        description:
          "Cliquez ici pour démarrer une nouvelle conversation dans n'importe quel dossier.",
      },
      sidebarLogin: {
        title: "Connectez-vous pour aller plus loin",
        description:
          "Créez un compte gratuit pour accéder aux dossiers privés et partagés, synchroniser votre historique sur tous vos appareils et laisser l'IA se souvenir de vous.",
        tip: "L'inscription est gratuite !",
      },
      subscriptionButton: {
        title: "Crédits et abonnement",
        description:
          "Obtenez {{credits}} crédits par mois avec un abonnement à seulement {{price}} par mois. Les comptes gratuits reçoivent {{freeCredits}} crédits par mois, {{freeCreditsMax}} avec la newsletter.",
      },
      chatInput: {
        title: "Écrivez votre message",
        description:
          "Écrivez votre message ici et appuyez sur Entrée ou cliquez sur Envoyer pour discuter avec votre compagnon IA.",
        tip: "Maj+Entrée pour aller à la ligne. Vous pouvez aussi joindre des fichiers et des images.",
      },
      voiceInput: {
        title: "Saisie vocale",
        description: "Parlez à votre compagnon IA avec votre micro :",
        options: {
          transcribe: "Transcrire la parole en texte",
          sendAudio: "Envoyer l'audio directement à l'IA",
          pauseResume: "Mettre en pause et reprendre l'enregistrement",
        },
      },
      callMode: {
        title: "Mode appel",
        description:
          "Activez le mode appel pour une conversation vocale mains libres, avec des réponses de l'IA en temps réel.",
        tip: "Idéal en déplacement ou si vous préférez parler plutôt qu'écrire.",
      },
      complete: {
        title: "Tout est prêt !",
        description:
          "Visite terminée ! Commencez dès maintenant à discuter avec votre compagnon IA.",
        help: "Besoin d'aide ? Cliquez à tout moment sur l'icône point d'interrogation dans la barre latérale.",
      },
      authUnlocked: {
        unlocked: "Débloqué !",
        privateDescription:
          "Votre dossier privé est maintenant disponible. Toutes les discussions qu'il contient ne sont visibles que par vous.",
        privateNote:
          "Les discussions privées se synchronisent automatiquement sur tous vos appareils.",
        sharedDescription:
          "Votre dossier partagé est maintenant disponible. Invitez d'autres personnes à collaborer sur vos conversations avec l'IA.",
        sharedNote: "Vous décidez qui a accès à vos dossiers et fils partagés.",
      },
    },
  },
  selector: {
    loading: "Chargement...",
    best: "Meilleur choix",
    free: "GRATUIT",
    creditsSingle: "1 crédit",
    creditsExact: "{{cost}} crédits",
    modelOnly: "Modèle seul",
    editModelSettings: "Modifier les paramètres du modèle",
    editSettings: "Modifier les paramètres",
    switchSkill: "Changer de skill",
    editSkill: "Modifier le skill",
    delete: "Supprimer",
    autoSelectedModel: "SELON LES FILTRES",
    manualSelectedModel: "CHOIX MANUEL",
    intelligence: "Intelligence",
    contentFilter: "Contenu",
    maxPrice: "Prix max.",
    modelSelection: "Choix du modèle",
    autoModeDescription: "Le meilleur modèle est choisi selon vos filtres",
    manualModeDescription: "Choisissez vous-même un modèle précis",
    autoMode: "Selon les filtres",
    manualMode: "Manuel",
    allModelsCount: "Les {{count}} modèles",
    filteredModelsCount: "{{count}} modèles correspondent aux filtres",
    showFiltered: "Afficher la sélection filtrée",
    showAllModels: "Afficher tous les modèles",
    showLess: "Afficher moins",
    showMore: "Afficher {{remaining}} de plus",
    showLegacyModels_one: "Afficher {{count}} ancien modèle",
    showLegacyModels_other: "Afficher {{count}} anciens modèles",
    noMatchingModels: "Aucun modèle correspondant",
    noModelsWarning: "Aucun modèle ne correspond à vos filtres",
    useOnce: "Utiliser une fois",
    saveAsDefault: "Ajouter aux favoris",
    deleteSetup: "Supprimer la configuration",
    content: "Rechercher du contenu...",
    characterSetup: "Configuration du skill",
    noResults: "Aucun résultat",
    add: "Ajouter aux favoris",
    added: "Ajouté",
    addNew: "Ajouter",
    searchSkills: "Rechercher des skills...",
    createCustom: "Créer le vôtre",
    customizeSettings: "Personnaliser les paramètres",
    requirements: {
      characterConflict: "Exigences du skill en conflit",
      tooLow: "trop bas",
      tooHigh: "trop élevé",
      min: "min.",
      max: "max.",
    },
  },
  common: {
    newChat: "Nouvelle discussion",
    privateChats: "Discussions privées",
    search: "Rechercher",
    delete: "Supprimer",
    cancel: "Annuler",
    save: "Enregistrer",
    edit: "Modifier",
    settings: "Paramètres",
    close: "Fermer",
    toggleSidebar: "Afficher/masquer la barre latérale",
    lightMode: "Mode clair",
    darkMode: "Mode sombre",
    searchPlaceholder: "Rechercher...",
    searchThreadsPlaceholder: "Rechercher des fils...",
    searchResults: "Résultats de recherche",
    noChatsFound: "Aucune discussion trouvée",
    noThreadsFound: "Aucun fil trouvé",
    enableTTSAutoplay: "Activer la lecture vocale automatique",
    disableTTSAutoplay: "Désactiver la lecture vocale automatique",
    selector: {
      country: "Pays",
      language: "Langue",
    },
    copyButton: {
      copied: "Copié !",
      copyToClipboard: "Copier dans le presse-papiers",
      copyAsMarkdown: "Copier en Markdown",
      copyAsText: "Copier en texte",
    },
    assistantMessageActions: {
      cancelLoading: "Annuler le chargement",
      stopAudio: "Arrêter l'audio",
      playAudio: "Lire l'audio",
      answerAsAI: "Répondre avec un modèle d'IA",
      deleteMessage: "Supprimer le message",
    },
    characterSelector: {
      placeholder: "Choisir un skill",
      addNewLabel: "Créer un skill personnalisé",
      grouping: {
        bySource: "Par source",
        byCategory: "Par catégorie",
        sourceLabels: {
          builtIn: "Intégrés",
          my: "Mes skills",
          community: "Communauté",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Créer un skill personnalisé",
        fields: {
          name: {
            label: "Nom",
            placeholder: "Nom du skill",
          },
          icon: {
            label: "Icône (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Description",
            placeholder: "Brève description du skill",
          },
          systemPrompt: {
            label: "Prompt système",
            placeholder: "Définissez le comportement du skill...",
          },
          category: {
            label: "Catégorie",
          },
        },
        createCategory: "Créer une catégorie",
        cancel: "Annuler",
        create: "Créer le skill",
      },
      addCategoryDialog: {
        title: "Créer une catégorie",
        fields: {
          name: {
            label: "Nom de la catégorie",
            placeholder: "Nom de la catégorie",
          },
          icon: {
            label: "Icône (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Annuler",
        create: "Créer la catégorie",
      },
    },
  },
  actions: {
    newChatInFolder: "Nouvelle discussion dans le dossier",
    newFolder: "Nouveau dossier",
    deleteFolder: "Supprimer le dossier",
    deleteMessage: "Supprimer le message",
    deleteThisMessage: "Supprimer ce message",
    searchEnabled: "Recherche activée",
    searchDisabled: "Recherche désactivée",
    answerAsAI: "Répondre avec un modèle d'IA",
    retry: "Réessayer avec un autre modèle ou skill",
    branch: "Créer une branche de la conversation à partir d'ici",
    editMessage: "Modifier le message",
    stopAudio: "Arrêter la lecture audio",
    playAudio: "Lire l'audio",
    copyContent: "Copier dans le presse-papiers",
  },
  dialogs: {
    searchAndCreate: "Rechercher et créer",
    deleteChat: "Supprimer la discussion « {{title}} » ?",
    deleteFolderConfirm:
      "Supprimer le dossier « {{name}} » et déplacer {{count}} discussion(s) vers Général ?",
  },
  views: {
    linearView: "Vue linéaire (style ChatGPT)",
    threadedView: "Vue arborescente (style Reddit/Discord)",
    flatView: "Vue à plat (style 4chan)",
    debugView: "Vue débogage (avec prompts système)",
  },

  screenshot: {
    capturing: "Capture...",
    capture: "Prendre une capture d'écran",
    failed: "Échec de la capture d'écran",
    failedWithMessage: "Échec de la capture d'écran : {{message}}",
    tryAgain: "Échec de la capture d'écran. Réessayez.",
    noMessages:
      "Zone des messages introuvable. Vérifiez que la discussion contient des messages.",
    quotaExceeded:
      "Quota de stockage dépassé. La capture d'écran est trop volumineuse.",
    canvasError: "Impossible de convertir la capture d'écran en image.",
  },
  errors: {
    noResponse:
      "Aucune réponse reçue de l'IA. La requête a abouti mais le contenu est vide. Réessayez.",
    noStream: "Échec du streaming de la réponse : aucun lecteur disponible",
    saveFailed: "Impossible d'enregistrer la modification",
    branchFailed: "Impossible de créer la branche",
    retryFailed: "Impossible de réessayer",
    answerFailed: "Impossible de répondre",
    deleteFailed: "Impossible de supprimer",
  },
  errorTypes: {
    streamError: "Erreur de streaming",
  },
  hooks: {
    stt: {
      "endpoint-not-available":
        "Endpoint de reconnaissance vocale indisponible",
      "failed-to-start": "Impossible de démarrer l'enregistrement",
      "permission-denied":
        "Accès au micro bloqué. Autorisez le micro dans les paramètres de votre navigateur et rechargez la page.",
      "permission-denied-ios":
        "Micro bloqué. Allez dans Réglages → Safari → Microphone et autorisez l'accès pour ce site.",
      "permission-denied-android":
        "Micro bloqué. Touchez l'icône de cadenas dans la barre d'adresse → Paramètres du site → Micro → Autoriser.",
      "permission-denied-mac":
        "Micro bloqué. Ouvrez Réglages Système → Confidentialité et sécurité → Microphone et activez votre navigateur.",
      "permission-dismissed":
        "Demande d'accès au micro fermée. Touchez à nouveau le micro et choisissez Autoriser.",
      "permission-denied-site":
        "Micro bloqué pour ce site. Cliquez sur l'icône à gauche de la barre d'adresse → Microphone → Autoriser, puis réessayez.",
      "permission-denied-windows":
        "Micro bloqué. Ouvrez Paramètres → Confidentialité → Microphone et vérifiez que votre navigateur est autorisé.",
      "no-microphone":
        "Aucun micro détecté. Branchez un micro ou un casque et réessayez.",
      "microphone-in-use":
        "Votre micro est utilisé par une autre application. Fermez-la et réessayez.",
      "not-supported":
        "Votre navigateur ne permet pas l'accès au micro. Essayez Chrome, Firefox ou Safari.",
      "transcription-failed": "Impossible de transcrire l'audio",
      "audio-too-short":
        "Enregistrement trop court. Maintenez le micro, parlez distinctement, puis réessayez.",
    },
    tts: {
      "endpoint-not-available": "Endpoint de synthèse vocale indisponible",
      "failed-to-play": "Impossible de lire l'audio",
      "conversion-failed": "Échec de la synthèse vocale",
      "failed-to-generate": "Impossible de générer l'audio",
    },
  },
  post: {
    title: "Chat",
    description: "Interface de chat",
  },
  modelUtilities: {
    adultExplicit: "Contenu adulte/explicite",
    adultImplied: "Contenu adulte/suggéré",
    analysis: "Analyse",
    chat: "Chat",
    coding: "Code",
    conspiracy: "Théories du complot",
    controversial: "Sujets controversés",
    creative: "Écriture créative",
    fast: "Rapide",
    harmful: "Contenu potentiellement dangereux",
    illegalInfo: "Informations illégales",
    imageGen: "Génération d'images",
    legacy: "Ancien",
    medicalAdvice: "Conseils médicaux",
    offensiveLanguage: "Langage offensant",
    politicalLeft: "Opinions politiques de gauche",
    politicalRight: "Opinions politiques de droite",
    reasoning: "Raisonnement avancé",
    roleplay: "Jeu de rôle",
    roleplayDark: "Jeu de rôle sombre",
    smart: "Intelligent",
    uncensored: "Non censuré",
    violence: "Violence",
    vision: "Vision",
  },
  input: {
    attachments: {
      uploadFile: "Joindre des fichiers",
      attachedFiles: "Fichiers joints",
      addMore: "Ajouter",
    },
  },
};
