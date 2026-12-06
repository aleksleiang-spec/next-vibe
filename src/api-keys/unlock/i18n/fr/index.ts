import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Accès API",
  enums: {
    unlockSource: {
      noCardPayment: "Aucun paiement par carte",
      waitingPeriod: "Délai d’attente écoulé",
      verified: "Identité vérifiée",
      admin: "Compte administrateur",
      locked: "Limité",
    },
    verificationStatus: {
      pending: "En attente d’examen",
      approved: "Approuvée",
      rejected: "Refusée",
    },
    verificationKind: {
      idCheck: "Vérification d’identité",
      appeal: "Demande de réexamen",
    },
    unlockHold: {
      rejectedCheck: "Vérification refusée",
      awaitingCardPayment:
        "Après un remboursement : en attente d’un nouveau paiement par carte",
    },
    documentType: {
      passport: "Passeport",
      idCard: "Carte d’identité",
      drivingLicence: "Permis de conduire",
    },
    rejectReason: {
      nameMismatch: "le nom ne correspond pas à celui du paiement par carte",
      unreadable: "la photo est trop floue ou coupée pour être lue",
      notAnId:
        "le fichier n’est ni un passeport, ni une carte d’identité, ni un permis de conduire",
      expired: "le document a expiré",
      other: "cette photo ne nous permet pas de le confirmer",
    },
    decision: {
      approve: "Approuver",
      reject: "Refuser",
    },
  },
  errors: {
    validation: {
      title: "Vérifiez votre saisie",
      description: "Certains champs manquent ou sont invalides.",
    },
    unauthorized: {
      title: "Connectez-vous d’abord",
      description: "Connectez-vous pour voir ou débloquer votre accès API.",
    },
    server: {
      title: "Un problème de notre côté",
      description: "Nous n’avons pas pu terminer. Réessayez dans une minute.",
    },
    unknown: {
      title: "Erreur inattendue",
      description: "Un problème est survenu. Réessayez.",
    },
    network: {
      title: "Pas de connexion",
      description: "Vérifiez votre connexion et réessayez.",
    },
    forbidden: {
      title: "Action non autorisée",
      description: "Votre compte ne peut pas faire cela.",
    },
    notFound: {
      title: "Introuvable",
      description: "Nous ne trouvons pas ce compte ou cette vérification.",
    },
    conflict: {
      title: "Impossible pour le moment",
      description:
        "Cela entre en conflit avec l’état actuel. Rechargez la page et réessayez.",
    },
    unsaved: {
      title: "Modifications non enregistrées",
      description: "Envoyez ou annulez d’abord vos modifications.",
    },
  },
  status: {
    title: "Déblocage de l’API",
    titleShort: "Déblocage de l’API",
    description:
      "Pourquoi votre usage de l’API est limité, quand il se débloque et comment le débloquer tout de suite grâce à une vérification d’identité.",
    response: {
      status: "Statut du déblocage",
    },
    success: {
      title: "Statut chargé",
      description: "Votre statut de déblocage API est à jour.",
    },
    widget: {
      lockedTitle: "Votre usage de l’API est limité pour l’instant",
      why: "Des cartes volées servent à vider des crédits d’IA via l’API, et chaque rétrofacturation nous coûte des frais en plus. C’est pourquoi les crédits payés par carte débloquent l’API complète {{days}} jours après votre premier paiement par carte, ou immédiatement une fois votre identité vérifiée.",
      meanwhile:
        "Vos crédits fonctionnent normalement dans le chat. L’API peut facturer jusqu’à {{cap}} crédits par jour, de quoi tester votre intégration.",
      usedToday: "Crédits API utilisés aujourd’hui : {{spent}} sur {{cap}}",
      resets: "Le quota quotidien repart de zéro à minuit UTC.",
      trusted:
        "En plus, {{credits}} crédits issus de paiements crypto ou de cadeaux, que l’API peut utiliser sans limite.",
      unlocksAt: "Déblocage automatique le {{date}} (encore {{remaining}}).",
      remainingDays: "{{count}} jours",
      remainingHours: "{{count}} h",
      whyNoId:
        "Des cartes volées servent à vider des crédits d’IA via l’API, et chaque rétrofacturation nous coûte des frais en plus. C’est pourquoi les crédits payés par carte débloquent l’API complète {{days}} jours après votre premier paiement par carte.",
      afterRefund:
        "Un paiement sur ce compte a été remboursé ou contesté. L’API complète se débloque {{days}} jours après votre prochain paiement par carte. Les paiements en crypto fonctionnent tout de suite sur l’API.",
      rejectedHold:
        "Votre vérification a été refusée, ce compte ne se débloque donc pas tout seul. Vous pouvez nous demander de réexaminer cette décision.",
      appealPending:
        "Demande envoyée le {{date}}. Une personne de notre équipe la lit, en général sous un jour ouvré. Nous vous envoyons le résultat par e-mail.",
      appealRejected:
        "Nous avons examiné votre demande et ne pouvons pas débloquer l’API.",
      appealRejectedReason:
        "Nous avons examiné votre demande et ne pouvons pas débloquer l’API : {{reason}}.",
      appealHint:
        "Vous pensez que nous nous sommes trompés ? Expliquez-nous pourquoi en quelques phrases. Chaque demande est lue par une personne de notre équipe.",
      appealCta: "Demander un réexamen",
      appealLater:
        "Vous pourrez demander un nouveau réexamen à partir du {{date}}.",
      idCheckSoon: "La vérification d’identité arrive bientôt.",
      code: "Votre code pour le selfie :",
      codeHow:
        "Écrivez ce code à la main sur un papier. Prenez ensuite un selfie en tenant votre pièce d’identité et le papier, avec votre visage, le document et le code lisibles. Exemple : un papier portant {{example}} à côté de votre passeport.",
      codeExpires:
        "Valable jusqu’au {{date}}. Ensuite, vous recevez un nouveau code.",
      pending:
        "Vérification envoyée le {{date}}. Notre assistante IA Thea l’examine, en général sous un jour ouvré. Nous vous envoyons le résultat par e-mail.",
      rejected: "Votre vérification d’identité a été refusée : {{reason}}.",
      verifyCta: "Débloquer maintenant avec une pièce d’identité",
      unlockedTitle: "Accès API complet",
      source: {
        noCardPayment:
          "Aucun paiement par carte sur ce compte, il n’y a donc rien à débloquer.",
        waitingPeriod:
          "Débloqué : votre premier paiement par carte date de plus de {{days}} jours.",
        verified: "Débloqué grâce à votre vérification d’identité approuvée.",
        appeal: "Débloqué après examen de votre demande.",
        admin: "Compte administrateur : jamais limité.",
      },
      loading: "Chargement de votre statut API…",
    },
  },
  submit: {
    title: "Débloquer l’API avec une vérification d’identité",
    titleShort: "Vérification d’identité",
    description:
      "Envoyez une photo de votre passeport, carte d’identité ou permis de conduire. Nous comparons le nom avec celui de votre paiement par carte, puis débloquons l’API.",
    intro:
      "Envoyez une photo de votre passeport, carte d’identité ou permis de conduire. Nous comparons le nom avec celui de votre paiement par carte. S’ils correspondent, l’API complète se débloque aussitôt.",
    privacy: {
      title: "Ce que devient votre photo",
      aiReview:
        "C’est notre assistante IA Thea qui la vérifie, pas une personne. Elle compare le nom avec votre paiement par carte et votre visage avec la photo du document, contrôle le code manuscrit et décide automatiquement.",
      provider:
        "Pour cela, les images sont envoyées à notre fournisseur d’IA Anthropic (États-Unis). Aucun service d’identité externe.",
      human:
        "Refusée ? Demandez ici un réexamen, et une personne examinera la décision.",
      noStorage:
        "La photo n’est jamais enregistrée dans notre application ni dans notre base de données. Elle reste uniquement dans notre boîte de vérification jusqu’à notre décision.",
      deletion:
        "Nous les supprimons dès que Thea a décidé, favorablement ou non. Nous gardons la décision, sa date, votre consentement et une empreinte (hachage) du fichier.",
      redact:
        "Vous pouvez masquer le numéro du document. Seuls votre nom et votre photo doivent être lisibles.",
      linkPrefix: "Tous les détails :",
      link: "Politique de confidentialité, vérification d’identité pour l’API",
    },
    fields: {
      documentType: {
        label: "Document",
        description: "Le document visible sur la photo.",
      },
      document: {
        label: "Photo du document",
        description:
          "JPG, PNG, WebP, HEIC ou PDF, 8 Mo maximum. La face avec votre nom et votre photo.",
        validation: {
          required: "Ajoutez une photo de votre document.",
          tooLarge: "Le fichier dépasse 8 Mo.",
        },
      },
      selfie: {
        label: "Selfie avec votre pièce d’identité et le code",
        description:
          "Vous, tenant le document à côté d’un papier où votre code à usage unique de la page des clés API est écrit à la main. JPG, PNG, WebP ou HEIC, jusqu’à 8 Mo.",
        validation: {
          required: "Ajoutez le selfie avec votre pièce d’identité et le code.",
        },
      },
      consent: {
        label:
          "J’accepte que l’assistante IA Thea examine la photo de mon document et les données de mes paiements par carte, et décide automatiquement si mon accès à l’API est débloqué. Pour cela, le fournisseur d’IA Anthropic (États-Unis) traite les images. Je peux demander un réexamen par une personne.",
        description:
          "Obligatoire (art. 6.1.a et art. 22, par. 2, point c) du RGPD). Supprimé juste après la décision. Vous pouvez retirer votre consentement à tout moment.",
        validation: {
          required:
            "Cochez la case pour que Thea puisse examiner votre document.",
        },
      },
      biometricConsent: {
        label:
          "J’accepte que Thea compare mon visage sur le selfie avec la photo de mon document. Il peut s’agir de données biométriques.",
        description:
          "Obligatoire, consentement distinct (art. 9, par. 2, point a) du RGPD). Le selfie est supprimé juste après la décision.",
        validation: {
          required:
            "Cochez la case pour que Thea puisse comparer votre selfie avec le document.",
        },
      },
    },
    response: {
      verificationId: "Vérification d’identité",
      status: "Statut",
    },
    backButton: "Retour",
    submitButton: {
      label: "Envoyer pour vérification",
      loading: "Envoi…",
    },
    success: {
      title: "Vérification envoyée",
      description:
        "Notre assistante IA l’examine, en général sous un jour ouvré. Nous vous envoyons le résultat par e-mail.",
    },
    done: "C’est reçu. Notre assistante IA l’examine, en général sous un jour ouvré, et nous vous envoyons le résultat par e-mail. Vos photos sont supprimées dès qu’elle a décidé.",
    errors: {
      alreadyUnlocked:
        "Votre accès API est déjà débloqué. Aucune vérification nécessaire.",
      alreadyPending:
        "Vous avez déjà envoyé une vérification. Attendez le résultat avant d’en envoyer une autre.",
      badDocument:
        "Nous n’arrivons pas à lire ce fichier. Envoyez un JPG, PNG, WebP, HEIC ou PDF de 8 Mo maximum.",
      badSelfie:
        "Nous n’arrivons pas à lire le selfie. Envoyez un JPG, PNG, WebP ou HEIC de 8 Mo maximum.",
      mailFailed:
        "Impossible de transmettre votre vérification pour examen. Rien n’a été conservé. Réessayez dans quelques minutes.",
      disabled:
        "La vérification d’identité arrive bientôt. D’ici là, l’API se débloque à la fin du délai d’attente.",
      useAppeal:
        "Votre vérification a été refusée. Demandez un réexamen au lieu d’envoyer une nouvelle vérification.",
      selfieRequired:
        "Ajoutez le selfie avec votre pièce d’identité et le code écrit à la main. Il nous faut les deux photos.",
      codeExpired:
        "Votre code a expiré. Rechargez la page pour en obtenir un nouveau et reprenez le selfie.",
    },
  },
  appeal: {
    title: "Demander le réexamen de votre vérification",
    titleShort: "Demander un réexamen",
    description:
      "Vérification refusée ? Dites-nous pourquoi nous devrions revoir notre décision. Une personne de notre équipe lit votre demande et vous envoie le résultat par e-mail.",
    intro:
      "Dites-nous pourquoi nous devrions revoir notre décision, par exemple si la carte appartient à une personne de votre foyer. Une personne de notre équipe la lit, en général sous un jour ouvré.",
    privacy: {
      decision:
        "Une personne, l’exploitant du service, lit votre demande et décide. Thea peut préparer la comparaison ; pour cela, les images sont envoyées à notre fournisseur d’IA Anthropic (États-Unis).",
      deletion:
        "Nous supprimons les photos dès que la décision est prise. Nous gardons la décision, sa date, votre consentement et une empreinte (hachage) du fichier.",
    },
    fields: {
      message: {
        label: "Votre message",
        description: "De 10 à 1 000 caractères. Que devons-nous savoir ?",
        placeholder:
          "La carte est celle de ma compagne, nous partageons ce compte.",
        validation: {
          tooShort: "Écrivez au moins 10 caractères.",
          tooLong: "Restez sous 1 000 caractères.",
        },
      },
      documentType: {
        label: "Document (facultatif)",
        description: "Le document visible sur la nouvelle photo.",
      },
      document: {
        label: "Nouvelle photo d’un document (facultatif)",
        description:
          "JPG, PNG, WebP, HEIC ou PDF, jusqu’à 8 Mo. Seulement si une nouvelle photo aide.",
      },
      consent: {
        label:
          "J’accepte qu’unbottled.ai examine ce document et les données de mes paiements par carte pour ma demande de réexamen. La décision est prise par une personne ; l’assistante IA Thea peut préparer la comparaison, les images sont donc aussi traitées par le fournisseur d’IA Anthropic (États-Unis).",
        description: "Obligatoire uniquement si vous ajoutez une photo.",
      },
    },
    response: {
      verificationId: "Demande de réexamen",
      status: "Statut",
    },
    backButton: "Retour",
    submitButton: {
      label: "Envoyer la demande",
      loading: "Envoi…",
    },
    success: {
      title: "Demande envoyée",
      description:
        "Une personne de notre équipe la lit, en général sous un jour ouvré. Nous vous envoyons le résultat par e-mail.",
    },
    done: "C’est noté. Une personne de notre équipe lit votre demande, en général sous un jour ouvré, et vous envoie le résultat par e-mail.",
    errors: {
      notRejected:
        "Un réexamen n’est possible qu’après une vérification refusée.",
      alreadyPending:
        "Une demande est déjà en attente. Attendez le résultat avant d’en envoyer une autre.",
      cooldown:
        "Vous pourrez demander un nouveau réexamen à partir du {{date}}.",
      documentDisabled:
        "L’envoi de photos n’est pas encore disponible. Envoyez votre message sans photo.",
      documentTypeRequired: "Choisissez le document visible sur la photo.",
      mailFailed:
        "Nous n’avons pas pu transmettre votre demande. Rien n’a été conservé. Réessayez dans quelques minutes.",
    },
  },
  review: {
    list: {
      title: "Vérifications à examiner",
      titleShort: "Vérifications",
      description:
        "Vérifications d’identité d’acheteurs par carte qui veulent l’API complète avant la fin du délai d’attente. Les images sont dans l’e-mail de vérification.",
      response: {
        pending: "En attente de décision",
      },
      success: {
        title: "Liste chargée",
        description: "Ces vérifications attendent une décision.",
      },
      widget: {
        empty: "Aucune vérification en attente.",
        submitted: "Envoyée : {{date}}",
        selfie: "selfie joint",
        sameDocument:
          "Fichier identique envoyé par d’autres comptes : {{count}}",
        approve: "Approuver",
        reject: "Refuser",
        noDocument: "aucun document",
        message: "Message : {{message}}",
        code: "code {{code}}",
      },
    },
    decide: {
      title: "Statuer sur une vérification",
      titleShort: "Statuer",
      description:
        "Approuvez ou refusez une vérification. L’e-mail de vérification avec les images est supprimé juste après.",
      fields: {
        verificationId: {
          label: "Vérification d’identité",
          description:
            "L’identifiant indiqué dans l’objet de l’e-mail de vérification.",
        },
        decision: {
          label: "Décision",
          description: "Approuver débloque l’API immédiatement.",
        },
        rejectReason: {
          label: "Motif (en cas de refus)",
          description:
            "Obligatoire pour une vérification, facultatif pour une demande de réexamen. Affiché à l’utilisateur dans l’e-mail de résultat.",
        },
      },
      response: {
        status: "Statut",
        decidedAt: "Décidé le",
        documentDeleted: "E-mail de vérification supprimé",
      },
      backButton: "Retour",
      submitButton: {
        label: "Enregistrer la décision",
        loading: "Enregistrement…",
      },
      success: {
        title: "Décision enregistrée",
        description: "L’utilisateur reçoit un e-mail avec le résultat.",
      },
      widget: {
        deleted: "L’e-mail de vérification avec les images est supprimé.",
        notDeleted:
          "Impossible de supprimer l’e-mail de vérification. Supprimez-le vous-même de la boîte dès maintenant.",
      },
      errors: {
        reasonRequired: "Choisissez un motif de refus.",
        notPending: "Cette vérification n’existe pas ou a déjà été traitée.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Votre accès API est débloqué",
      greeting: "Bonjour {{name}},",
      body: "Nous avons vérifié votre pièce d’identité. Votre accès API est débloqué : plus de limite quotidienne, vos crédits fonctionnent pleinement sur l’API.",
    },
    rejected: {
      subject: "Votre vérification d’identité n’a pas abouti",
      greeting: "Bonjour {{name}},",
      body: "Nous n’avons pas pu valider votre vérification d’identité : {{reason}}.",
      next: "Sur votre page des clés API, vous pouvez nous demander de réexaminer cette décision. Vos crédits fonctionnent toujours dans le chat, et l’API garde son quota quotidien.",
    },
    appealApproved: {
      subject: "Votre accès API est débloqué",
      greeting: "Bonjour {{name}},",
      body: "Nous avons examiné votre demande. Votre accès API est débloqué : plus de limite quotidienne, vos crédits fonctionnent pleinement sur l’API.",
    },
    appealRejected: {
      subject: "Votre demande de réexamen n’a pas abouti",
      greeting: "Bonjour {{name}},",
      body: "Nous avons examiné votre demande et ne pouvons pas débloquer votre accès API.",
      reason: "Motif : {{reason}}.",
      next: "Vous pourrez envoyer une nouvelle demande à partir du {{date}} sur votre page des clés API. Vos crédits fonctionnent toujours dans le chat, et l’API garde son quota quotidien.",
    },
    deleted:
      "Nous avons supprimé la photo de votre document après cette décision.",
    link: "Vos clés API : {{url}}",
  },
};
