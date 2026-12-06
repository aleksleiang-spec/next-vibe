import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Génération IA",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Studio de création",
  navName: "Studio",
  hub: {
    metaTitle: "Studio IA sans censure : image, vidéo, voix et musique",
    metaDescription:
      "Créez images IA, vidéos, musique, effets sonores, voix et transcriptions dans un studio unique. Comparez modèles sans censure et classiques avec paiement à l'usage réel.",
    keywords:
      "studio média IA, générateur d'images IA non censuré, générateur vidéo IA, générateur de musique IA, synthèse vocale, transcription audio",
    title: "Studio média",
    subtitle:
      "{{count}} outils. Tous les grands modèles, non censurés compris. Vous payez au résultat et gardez tout ce que vous créez.",
    from: "Dès {{price}}",
    free: "Gratuit",
    models: "{{count}} modèles",
    voices: "{{count}} voix",
    open: "Ouvrir",
  },
  asyncProgress:
    "En cours. La vidéo, la musique et les effets sonores prennent souvent une à trois minutes. La progression s'affiche aussi dans votre historique.",
  ooc: {
    title: "Pas assez de crédits gratuits",
    need: "Cette génération coûte {{amount}} crédits.",
    description:
      "Un compte gratuit reçoit {{signedIn}} crédits par mois, {{max}} avec la newsletter. Après l'inscription, vous revenez ici avec vos réglages intacts.",
    signUp: "Créer un compte gratuit",
    defaults: "Réglages moins chers",
    haveAccount: "Déjà un compte ?",
    logIn: "Se connecter",
  },
  moreOptions: "Plus d’options",
  modelDefault: "Auto",
  model: "Modèle",
  voice: "Voix",
  estimate: "Coût estimé",
  credits: "{{amount}} crédits",
  failed: "La création a échoué",
  historyError: "Impossible d’ouvrir l’historique du studio. Réessayez.",
  unavailable: "Aucun modèle n’est disponible pour ce format pour le moment.",
  file: "Fichier audio",
  language: "Langue de l’enregistrement",
  languageAuto: "Détection automatique",
  needsImage: "Nécessite une image source",
  commercialUse: {
    compare: "Tous les modèles par licence",
    title: "Usage commercial par modèle",
    intro:
      "La licence de chaque modèle fixe ce que vous pouvez faire du résultat, par exemple dans une pub ou un projet client. Vérifiez le statut avant de publier.",
    showAll:
      "Les {{count}} modèles par licence ({{allowed}} autorisent l'usage commercial)",
  },
  referenceAudio: "URL de l’extrait de référence",
  durationSeconds: "Durée de l’enregistrement en secondes",
  duration: "Durée",
  ratio: "Format",
  size: "Taille",
  quality: "Qualité",
  reference: "URL de l’image de référence",
  startImageRequired:
    "Ce modèle anime une image. Ajoutez une image de départ pour générer.",
  lastFrame: "URL de la dernière image",
  creating: "Création en cours · {{seconds}} s",
  submitImage: "Créer une image",
  submitVideo: "Créer une vidéo",
  submitMusic: "Créer un morceau",
  submitSound: "Créer un son",
  submitEdit: "Retoucher l'image",
  submitUpscale: "Agrandir l'image",
  imageModes: {
    label: "Outils d'image",
    generate: "Créer",
    edit: "Retoucher",
    upscale: "Agrandir",
  },
  editSource: "Image à retoucher",
  upscaleSource: "Image à agrandir",
  sourceHint:
    "Collez un lien direct vers un fichier PNG, JPEG ou WebP, ou ouvrez un résultat dans votre historique et touchez Retoucher ou Agrandir.",
  noEditModels:
    "Aucun modèle de retouche d'image n'est disponible pour le moment.",
  submitSpeech: "Générer la voix",
  submitTranscribe: "Transcrire l’audio",
  meteredCost:
    "Le coût final dépend de la consommation mesurée par le fournisseur.",
  estimatePending: "Ajoutez un enregistrement pour estimer son coût.",
  needsCredits: "Requiert {{amount}} crédits",
  units: {
    image: "{{amount}} crédits / image",
    video: "{{amount}} crédits / s",
    music: "{{amount}} crédits / morceau",
    sound: "{{amount}} crédits / s",
    speech: "{{amount}} crédits / 1 000 caractères",
    transcribe: "{{amount}} crédits / min",
    tokenImage: "≈ {{amount}} crédits / image",
  },
  kinds: {
    image: {
      label: "Image",
      tab: "Image",
      pitch:
        "Du texte à l'image, une photo retouchée ou agrandie 4x. Photoréaliste, anime, art : tout ce que vous décrivez.",
      title: "Créer une image",
      metaTitle: "Générateur d'images IA non censuré | {{appName}}",
      metaDescription:
        "Générez des images à partir d'un texte ou retouchez vos photos avec des modèles non censurés, ouverts et grand public côte à côte. Paiement à l'image.",
      description:
        "Générez des images à partir d'un texte, retouchez une photo ou agrandissez-la avec des modèles non censurés, ouverts et grand public, sur un seul solde de crédits.",
      keywords:
        "générateur d'images IA non censuré, générateur d'images IA sans censure, art IA, texte vers image",
    },
    video: {
      label: "Vidéo",
      tab: "Vidéo",
      pitch:
        "Un texte ou une première image devient un clip. Vous choisissez durée, format et résolution.",
      title: "Créer une vidéo",
      metaTitle: "Générateur vidéo IA : les modèles actuels | {{appName}}",
      metaDescription:
        "Transformez un prompt ou une première image en clip vidéo avec les meilleurs modèles, sans filigrane de notre part. Durée, format et résolution au choix.",
      description:
        "Transformez un prompt ou une image de référence en clip vidéo, avec un contrôle total sur la durée, le format et la résolution.",
      keywords:
        "générateur vidéo IA, générateur vidéo IA non censuré, texte vers vidéo, image vers vidéo",
    },
    music: {
      label: "Musique",
      tab: "Musique",
      pitch:
        "Un morceau complet à partir d'un prompt : ambiance, genre, instruments, durée.",
      title: "Composer un morceau",
      metaTitle: "Générateur de musique IA : {{appName}}",
      metaDescription:
        "Un morceau complet à partir d'un prompt : ambiance, genre, instruments et durée. Plusieurs modèles musicaux dans un seul studio. Paiement au résultat.",
      description:
        "Choisissez l’ambiance, les instruments et la durée de votre morceau.",
      keywords: "générateur de musique IA, texte vers musique, chanson IA",
    },
    sound: {
      label: "Son",
      tab: "Son",
      pitch:
        "Pas, pluie, explosions, clics d'interface. Décrivez un son, recevez le clip.",
      title: "Créer un effet sonore",
      metaTitle: "Générateur d'effets sonores IA | {{appName}}",
      metaDescription:
        "Décrivez un son, recevez le clip en quelques secondes : bruitages, ambiances, impacts, clics d'interface. ElevenLabs et modèles ouverts côte à côte. Paiement à la seconde.",
      description: "Décrivez le son, choisissez la durée, téléchargez le clip.",
      keywords:
        "générateur d'effets sonores IA, texte vers effet sonore, générateur SFX, bruitage",
    },
    speech: {
      label: "Voix",
      tab: "Voix",
      pitch:
        "Votre texte lu par des voix naturelles, dans de nombreuses langues.",
      title: "Donner voix à un texte",
      metaTitle: "Synthèse vocale IA : {{appName}}",
      metaDescription:
        "Collez un texte, choisissez une voix, téléchargez l'audio. Des voix IA naturelles dans de nombreuses langues. Paiement au résultat.",
      description: "Choisissez la voix qui lira votre texte à haute voix.",
      keywords: "synthèse vocale, voix IA, TTS",
    },
    transcribe: {
      label: "Transcription",
      tab: "Texte",
      pitch:
        "Envoyez un enregistrement, récupérez un texte propre. Téléchargez-le en fichier.",
      title: "Transcrire un enregistrement",
      metaTitle: "Transcrire audio en texte par IA en ligne | {{appName}}",
      metaDescription:
        "Importez un audio et transcrivez la voix en texte propre dans des dizaines de langues. Modèles Whisper et Deepgram en ligne, paiement à l'usage.",
      description: "Transformez un enregistrement en texte à télécharger.",
      keywords: "transcription audio, transcription IA, audio vers texte",
    },
  },
  answer: {
    faqTitle: "Questions fréquentes",
    table: {
      colModel: "Modèle",
      colTier: "Niveau de filtre",
      colInput: "Entrée",
      colCost: "Prix",
      imageRequired: "Image requise",
      textOrImage: "Prompt texte",
    },
    links: {
      abliterated:
        "Modèles ablitérés en ligne : testez-les dans votre navigateur",
      noSignUp: "Chat IA non censuré sans inscription : crédits invités",
      api: "API IA non censurée : compatible OpenAI et Anthropic",
      faq: "FAQ IA non censurée : réponses directes",
    },
    image: {
      heading: "Générateur d'images IA non censuré : modèles, niveaux et prix",
      lead: "{{appName}} fait tourner {{uncensoredCount}} modèles d'images IA non censurés à côté de modèles ouverts et grand public, {{modelCount}} au total, dès {{uncensoredPrice}} l'image non censurée. Aucun flou. Commencez avec {{guestCredits}} crédits invités gratuits par mois, sans inscription, ou appelez les mêmes modèles via l'API images /v1 avec n'importe quel forfait dès {{subPrice}} par mois. Sur le même solde, le chat propose des modèles ablitérés et UncensoredLM, entraîné sur des livres et des documents bannis de l'internet grand public.",
      tableTitle: "Les {{modelCount}} modèles d'images actuels, comparés",
      guideLink:
        "Guide complet du générateur d'images IA non censuré : le bon modèle pour chaque usage",
      faq: {
        uncensored: {
          q: "Quels modèles d'images sont vraiment non censurés ?",
          a: "Les {{uncensoredCount}} modèles marqués Non censuré dans le tableau ci-dessus. Le moins cher est {{uncensoredName}}, à {{uncensoredPrice}} l'image. Ils se débloquent après une confirmation 18+ unique.",
        },
        free: {
          q: "Puis-je utiliser le générateur d'images non censuré sans inscription ?",
          a: "Oui. Les invités reçoivent {{guestCredits}} crédits gratuits par mois, sans compte. Avec un compte gratuit, vous montez jusqu'à {{freeCredits}} crédits par mois ({{maxCredits}} avec la newsletter).",
        },
        api: {
          q: "Ces modèles d'images sont-ils accessibles via API ?",
          a: "Oui. Les mêmes modèles d'images tournent sur nos endpoints /v1/images/generations et /v1/images/edits, compatibles OpenAI. Tout achat débloque les clés API, forfaits dès {{subPrice}} par mois.",
        },
      },
    },
    video: {
      heading: "Existe-t-il ici un générateur vidéo IA non censuré ?",
      lead: "Oui, pour la nudité et les scènes sensuelles. Seedance 2.5 Uncensored et sa version rapide Flash montrent ce que les modèles vidéo grand public refusent, après une confirmation unique de vos 18 ans. Les actes sexuels explicites restent adoucis. Tous les autres modèles vidéo passent par les filtres de leurs labos et de leurs fournisseurs. La vidéo démarre à {{cheapestPrice}} la seconde avec {{cheapestName}}, sans filigrane de notre part. Pour du contenu pleinement explicite avec le même solde, prenez les modèles d'image non censurés ou le chat non censuré : modèles abliterés et UncensoredLM, entraîné sur des livres et des documents bannis de l'internet grand public.",
      tableTitle: "Les {{modelCount}} modèles vidéo actuels, comparés",
      guideLink:
        "Comparatif complet des générateurs vidéo IA : durée des clips, son et images clés",
      faq: {
        uncensored: {
          q: "Y a-t-il un générateur vidéo IA non censuré sur {{appName}} ?",
          a: "Oui. Seedance 2.5 Uncensored et Seedance 2.5 Flash Uncensored montrent la nudité et des scènes sensuelles après une confirmation unique de vos 18 ans. Les actes sexuels explicites ressortent adoucis. Tous les autres modèles vidéo passent par les filtres de leur fournisseur, et une tâche refusée ne coûte rien.",
        },
        free: {
          q: "Puis-je essayer la génération vidéo IA sans compte ?",
          a: "Oui. Les invités ont {{guestCredits}} crédits gratuits par mois, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter. Le modèle le moins cher en ce moment est {{cheapestName}}, à {{cheapestCredits}} crédits la seconde.",
        },
        api: {
          q: "Puis-je générer des vidéos via l'API ?",
          a: "Oui. Les mêmes modèles vidéo tournent en asynchrone sur POST /v1/videos, facturés sur les mêmes crédits. Tout achat débloque les clés API, forfaits dès {{subPrice}} par mois.",
        },
      },
    },
  },
};
