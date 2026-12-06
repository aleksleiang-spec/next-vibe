import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Parler à un humain",
  titleShort: "Nous contacter",
  description:
    "Un problème ou besoin de parler à quelqu’un ? Écrivez à notre équipe d’assistance.",
  category: "Système",
  summary: "Traite les envois du formulaire de contact avec suivi des leads",
  tags: {
    contactForm: "Formulaire de contact",
    contactUs: "Nous contacter",
    contactSubmission: "Demande de contact",
    helpSupport: "Aide et support",
  },

  form: {
    label: "Nous contacter",
    description: "Envoyez un message à notre équipe d’assistance.",
    fields: {
      name: {
        label: "Votre nom",
        description:
          "Nom complet de la personne qui envoie le formulaire. 2 caractères minimum.",
        placeholder: "Jean Dupont",
      },
      email: {
        label: "Adresse e-mail (facultative)",
        description:
          "Laissez votre adresse e-mail si vous souhaitez une réponse. Sans elle, nous ne pourrons pas vous répondre.",
        placeholder: "jean.dupont@exemple.fr",
      },
      company: {
        label: "Entreprise",
        description:
          "Nom de l'entreprise ou de l'organisation liée à la demande (facultatif).",
        placeholder: "Société Exemple",
      },
      subject: {
        label: "Objet",
        description:
          "Catégorie de la demande, utilisée pour transmettre le message à la bonne équipe.",
        placeholder: "Question générale sur nos services",
      },
      message: {
        label: "Message",
        description:
          "Texte complet de la demande. 10 caractères minimum. Soyez précis sur votre besoin.",
        placeholder: "Décrivez votre besoin en détail...",
      },
      priority: {
        label: "Priorité",
        description:
          "Niveau d'urgence de la demande. Les demandes hautes ou urgentes sont traitées plus vite.",
        placeholder: "Choisir un niveau de priorité",
      },
      leadId: {
        label: "ID du lead",
        description: "ID interne de suivi du lead (rempli automatiquement)",
        placeholder: "lead_123",
      },
      threadId: {
        label: "Conversation",
        description: "Conversation à joindre à cette demande (facultatif)",
      },
      threadRootFolderId: {
        label: "Dossier de la conversation",
        description: "Dossier racine de la conversation jointe",
      },
      threadExport: {
        label: "Export de la conversation",
        description:
          "Export d'une conversation en navigation privée, envoyé par le navigateur qui la contient",
      },
      shareThread: {
        label: "Partager cette conversation avec le support",
        description:
          "Joignez le chat complet pour que nous voyions exactement ce que vous avez vu.",
      },
    },
    submitButton: {
      label: "Envoyer le message",
      loadingText: "Envoi...",
    },
  },

  subject: {
    helpSupport: "Aide et support",
    generalInquiry: "Question générale",
    technicalSupport: "Support technique",
    accountQuestion: "Question sur le compte",
    billingQuestion: "Question de facturation",
    salesInquiry: "Demande commerciale",
    featureRequest: "Suggestion de fonctionnalité",
    bugReport: "Signaler un bug",
    feedback: "Avis",
    complaint: "Réclamation",
    partnership: "Partenariat",
    other: "Autre",
  },

  priority: {
    low: "Basse",
    medium: "Moyenne",
    high: "Haute",
    urgent: "Urgente",
  },

  status: {
    new: "Nouveau",
    inProgress: "En cours",
    resolved: "Résolu",
    closed: "Clôturé",
  },

  response: {
    label: "Réponse à la demande de contact",
    description: "Suivi de votre demande de contact",
    success: "Notre équipe d’assistance a reçu votre message.",
    messageId: "ID du message pour le suivi",
    status: "Statut actuel de la demande",
  },

  examples: {
    requests: {
      general: {
        title: "Demande de contact générale",
        description: "Exemple d'envoi du formulaire de contact",
      },
    },
    responses: {
      success: {
        title: "Envoi réussi",
        description: "Exemple de réponse après un envoi réussi",
      },
    },
  },

  errors: {
    createFailed: {
      title: "Échec de l'envoi",
      description:
        "Impossible de traiter votre formulaire pour le moment. Réessayez plus tard.",
    },
    repositoryCreateFailed:
      "Impossible de créer la demande de contact : {{error}}",
    repositoryCreateFailedForEmail:
      "Impossible de créer la demande de contact pour {{email}}",
    repositoryCreateFailedWithDetails:
      "Impossible de créer la demande de contact : {{error}}. {{details}}",
    repositoryCreateDetails:
      "Impossible de traiter votre formulaire pour le moment. Réessayez plus tard.",
    noContactReturned: "Aucun contact renvoyé après la création",
    validation: {
      messageEmpty: "Saisissez un message avant de l’envoyer.",
      title: "Erreur de validation",
      description: "Vérifiez votre saisie et réessayez",
      nameMinLength: "Le nom doit contenir au moins 2 caractères",
      emailInvalid: "Saisissez une adresse e-mail valide",
      emailRequired:
        "Indiquez une adresse e-mail pour que nous puissions vous répondre",
      subjectRequired: "L'objet est obligatoire",
      messageMinLength: "Le message doit contenir au moins 10 caractères",
      priorityInvalid: "Choisissez un niveau de priorité valide",
      statusInvalid: "Statut invalide",
    },
    network: {
      title: "Erreur réseau",
      description: "Une erreur réseau est survenue pendant le traitement",
    },
    unauthorized: {
      title: "Non autorisé",
      description: "Vous n'êtes pas autorisé à effectuer cette action",
    },
    forbidden: {
      title: "Interdit",
      description: "Cette action est interdite",
    },
    notFound: {
      title: "Introuvable",
      description: "La ressource demandée est introuvable",
    },
    serverError: {
      title: "Erreur serveur",
      description: "Une erreur interne du serveur est survenue",
    },
    unknown: {
      title: "Erreur inconnue",
      description: "Une erreur inconnue est survenue",
    },
    unsavedChanges: {
      title: "Modifications non enregistrées",
      description: "Vous avez des modifications non enregistrées",
    },
    conflict: {
      title: "Conflit",
      description: "Un conflit est survenu pendant le traitement",
    },
    email_generation_failed: "Impossible de générer l'e-mail",
  },

  sms: {
    admin: {
      notification:
        "Nouvelle demande de contact : {name} ({email}) - {subject}",
      phone: {
        missing:
          "Aucun numéro de téléphone admin configuré pour les notifications de contact",
      },
      send: {
        start: "Envoi du SMS de notification admin pour la demande de contact",
        error: "Erreur lors de l'envoi du SMS de notification admin",
      },
    },
    confirmation: {
      message:
        "{name}, merci pour votre message ! Nous vous répondons rapidement.",
      phone: {
        missing:
          "Aucun numéro de téléphone disponible pour le SMS de confirmation",
      },
      send: {
        start: "Envoi du SMS de confirmation à l'auteur du formulaire",
        error: "Erreur lors de l'envoi du SMS de confirmation",
      },
    },
  },

  repository: {
    create: {
      start: "Début de l'envoi du formulaire de contact",
      success: "Formulaire de contact envoyé",
      error: "Erreur lors de la création de la demande de contact",
    },
    lead: {
      conversion: {
        start: "Début de la conversion du lead pour le contact",
        error: "Erreur lors de la conversion du lead pour le contact",
      },
      provided: "ID de lead fourni pour la demande de contact",
    },
    seed: {
      create: {
        start: "Début de la création du seed de contact",
        error: "Erreur lors de la création du seed de contact",
      },
    },
  },

  route: {
    sms: {
      admin: {
        failed: "Échec du SMS de notification admin pour la demande de contact",
      },
      confirmation: {
        failed: "Échec du SMS de confirmation pour la demande de contact",
      },
    },
  },

  seeds: {
    dev: {
      start: "Début des seeds de contact (environnement de développement)",
      submission: {
        created: "Demande de contact créée dans les seeds de développement",
        failed:
          "Impossible de créer la demande de contact dans les seeds de développement",
        error:
          "Erreur lors de la création de la demande de contact dans les seeds de développement",
      },
      complete: "Seeds de contact de développement terminés",
      error: "Erreur lors du seed des données de contact de développement",
    },
    test: {
      start: "Début des seeds de contact (environnement de test)",
      submission: {
        created: "Demande de contact créée dans les seeds de test",
        failed:
          "Impossible de créer la demande de contact dans les seeds de test",
      },
      error: "Erreur lors du seed des données de contact de test",
    },
    prod: {
      start: "Début des seeds de contact (environnement de production)",
      ready: "Environnement de production des contacts prêt",
      error: "Erreur lors du seed des données de contact de production",
    },
  },

  threadAttachment: {
    privacy:
      "Seule Thea, notre assistante support, lit la conversation partagée, et uniquement pour trouver le bug. Elle est supprimée dès la clôture de votre demande, au plus tard après 30 jours.",
    errors: {
      invalidUpload: "Impossible de lire la conversation jointe.",
      tooLarge: "La conversation est trop volumineuse pour être jointe.",
      saveFailed: "Impossible de joindre la conversation.",
      notFound:
        "Aucune conversation n'est jointe à cette demande, ou elle a déjà été supprimée.",
      corrupt:
        "La conversation jointe est endommagée et ne peut pas être ouverte.",
      readFailed: "Impossible de charger la conversation jointe.",
      cleanupFailed:
        "La suppression des conversations support expirées a échoué.",
    },
    get: {
      title: "Conversation support",
      titleShort: "Conversation support",
      description:
        "Ouvre la conversation qu'un utilisateur a jointe à une demande de contact : résumé, export JSON et transcription lisible.",
      contactId: {
        label: "ID de la demande",
        description:
          "ID de la demande de contact (indiqué dans l'e-mail du support)",
      },
      response: {
        attachmentId: "ID de la pièce jointe",
        threadId: "ID de la conversation",
        rootFolderId: "Dossier",
        title: "Titre",
        messageCount: "Messages",
        createdAt: "Jointe le",
        expiresAt: "Supprimée le",
        json: "Export JSON",
        jsonFilename: "Nom du fichier JSON",
        markdown: "Transcription",
        markdownFilename: "Nom du fichier Markdown",
      },
      success: {
        title: "Conversation chargée",
        description: "La conversation jointe est prête à être lue",
      },
    },
    cleanup: {
      title: "Supprimer les conversations support expirées",
      titleShort: "Nettoyage des conversations support",
      description:
        "Supprime les conversations jointes aux demandes de contact après 30 jours ou dès que la demande est résolue ou close.",
      dryRun: {
        label: "Simulation",
        description: "Compter seulement ce qui serait supprimé",
      },
      deleted: "Supprimées",
      due: "À supprimer",
      success: {
        title: "Nettoyage terminé",
        description: "Les conversations support expirées sont supprimées",
      },
      taskName: "Nettoyage des conversations support",
      taskDescription:
        "Supprime les conversations jointes aux demandes de support à la clôture du dossier ou après 30 jours",
    },
    widget: {
      summary: "{{count}} messages · supprimée le {{expires}}",
      downloadJson: "Télécharger le JSON",
      downloadMarkdown: "Télécharger le Markdown",
      open: "Ouvrir la conversation",
    },
  },

  noEmail: {
    warning: {
      title: "Pas d'adresse de réponse",
      description:
        "Sans e-mail, nous pouvons lire votre message mais pas vous répondre. Envoyez quand même si cela vous convient.",
      addEmail: "Ajouter un e-mail",
      sendAnyway: "Envoyer quand même",
    },
  },

  success: {
    title: "Message envoyé",
    description: "Notre équipe d’assistance a reçu votre message.",
  },

  aiPrompt: {
    confirmBeforeSend:
      "Demandez toujours confirmation à l'utilisateur avant d'envoyer un formulaire de contact en son nom.",
    humanHelp:
      "Si l'utilisateur semble frustré, contrarié ou bloqué, proposez-lui spontanément de le mettre en relation avec un humain de notre équipe support via le formulaire de contact.",
    emailFallback:
      "Si l'utilisateur est connecté, son e-mail est déjà enregistré : il n'a pas besoin de le redonner.",
  },

  email: {
    // Legacy keys for existing email template compatibility
    partner: {
      greeting: "Bonjour",
      thankYou: "Merci de nous avoir contactés !",
      message: "Message",
      additionalInfo:
        "Nous avons bien reçu votre demande et vous répondons rapidement.",
      subject: "Envoi du formulaire de contact",
    },
    company: {
      contactDetails: "Coordonnées",
      name: "Nom",
      email: "E-mail",
      company: "Entreprise",
      contactSubject: "Objet",
      viewDetails: "Voir dans l'admin",
    },
    // User confirmation email
    user_confirmation: {
      title: "Votre message est bien arrivé !",
      subject: "Merci d'avoir contacté {{appName}}",
      previewText:
        "Nous avons bien reçu votre message et vous répondons rapidement.",
      greeting: "Bonjour {{name}},",
      thankYou: "Merci d'avoir écrit à {{appName}} !",
      confirmation:
        "Votre message est bien arrivé. Un humain lit chaque message, et nous répondons dès que possible.",
      yourMessage: "Votre message",
      subject_label: "Objet",
      message_label: "Message",
      whatHappensNext: "Et maintenant ?",
      step1: "Un humain lit votre demande",
      step2: "Nous vous répondons dès que possible",
      step3: "Nous trouvons ensemble une réponse à votre besoin",
      needUrgentHelp: "Besoin d'aide urgente ?",
      urgentHelpInfo:
        "Notre centre d'aide répond tout de suite à beaucoup de questions.",
      helpCenterButton: "Ouvrir le centre d'aide",
      signoff:
        "Merci d'avoir choisi {{appName}},\nL'équipe support {{appName}}",
      footer: "Ceci est une confirmation automatique de {{appName}}",
    },
    // Admin notification email
    admin_notification: {
      reviewBeforeReply:
        "Lis le message avant de répondre. Pour les sujets adultes, les plaintes sur un contenu ou les demandes de modération, prépare un brouillon pour Max.",
      title: "Nouveau formulaire de contact",
      subject: "Nouveau contact : {{name}} - {{subject}}",
      previewText: "Nouvelle demande de contact de {{name}} ({{email}})",
      message: "Un nouveau formulaire de contact vient d'être envoyé.",
      contactDetails: "Coordonnées",
      name: "Nom",
      email: "E-mail",
      noEmail: "Aucune adresse e-mail fournie",
      userId: "ID utilisateur",
      guest: "Visiteur",
      locale: "Langue et région",
      page: "Page",
      pageUnavailable: "Page indisponible",
      company: "Entreprise",
      subject_label: "Objet",
      priority: "Priorité",
      message_label: "Message",
      submittedAt: "Envoyé le",
      leadInfo: "Informations sur le lead",
      leadId: "ID du lead",
      status: "Statut",
      actionRequired: "Action requise",
      actionInfo: "Examinez cette demande et répondez-y dès que possible.",
      viewInAdmin: "Voir dans le panneau d'admin",
      replyToContact: "Répondre au contact",
      footer: "Ceci est une notification automatique de {{appName}}",
      thread: {
        title: "Conversation jointe",
        summary: "« {{title}} », {{count}} messages",
        threadId: "ID de la conversation",
        attachmentId: "ID de la pièce jointe",
        open: "Pour l'ouvrir :",
        retention:
          "Supprimée automatiquement le {{date}} ou à la clôture de cette demande.",
        failed:
          "L'utilisateur a partagé une conversation, mais elle n'a pas pu être jointe : {{error}}",
      },
    },
  },

  error: {
    general: {
      internal_server_error: "Une erreur interne du serveur est survenue",
    },
  },

  emailTemplates: {
    contactForm: {
      meta: {
        name: "Confirmation de réception",
        description:
          "Confirme la réception du message envoyé via le formulaire de contact.",
        category: "contact",
      },
      preview: {
        name: {
          label: "Nom de l'expéditeur",
          description: "Nom complet de la personne qui envoie le formulaire",
        },
        email: {
          label: "E-mail de l'expéditeur",
          description: "Adresse e-mail de la personne qui envoie le formulaire",
        },
        company: {
          label: "Nom de l'entreprise",
          description: "Nom de l'entreprise de l'expéditeur (facultatif)",
        },
        subject: {
          label: "Objet du message",
          description: "Ligne d'objet du message",
        },
        priority: {
          label: "Niveau de priorité",
          description: "Niveau d'urgence de la demande",
        },
        message: {
          label: "Corps du message",
          description: "Contenu principal du formulaire de contact",
        },
        isForCompany: {
          label: "Indicateur e-mail entreprise",
          description:
            "Indique si l'e-mail s'adresse à l'entreprise (admin) ou à l'expéditeur (confirmation)",
        },
        userId: {
          label: "ID utilisateur",
          description: "ID utilisateur pour le suivi (facultatif)",
        },
        leadId: {
          label: "ID du lead",
          description: "ID du lead pour le suivi CRM (facultatif)",
        },
      },
    },
    adminContact: {
      meta: {
        name: "Notification de contact admin",
        description:
          "E-mail interne envoyé aux admins à chaque nouveau formulaire de contact",
        category: "admin",
      },
      preview: {
        name: {
          label: "Nom de l'expéditeur",
        },
        email: {
          label: "E-mail de l'expéditeur",
        },
        subject: {
          label: "Objet du message",
        },
        priority: {
          label: "Niveau de priorité",
        },
        message: {
          label: "Corps du message",
        },
        company: {
          label: "Nom de l'entreprise",
        },
        userId: {
          label: "ID utilisateur",
        },
        leadId: {
          label: "ID du lead",
        },
      },
    },
  },
};
