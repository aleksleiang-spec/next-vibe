// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/fr";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  tags: {
    speech: "Voix",
    tts: "Synthèse vocale",
    ai: "IA",
  },

  post: {
    title: "Synthèse vocale",
    titleShort: "Synthèse vocale",
    dynamicTitle: "Voix : {{text}}",
    description:
      "Transformez du texte en audio. Sans voiceId, la voix sélectionnée dans les réglages est utilisée. Retrouvez les voix disponibles et leurs tarifs par caractère dans l’outil models (modelType=audio). Le lien audio figure dans audioUrl.",
    form: {
      title: "Conversion texte vers voix",
      description: "Saisissez le texte à convertir en voix",
    },
    text: {
      label: "Texte",
      description: "Texte à convertir en voix (5000 caractères max.)",
      placeholder: "Saisissez le texte à faire lire...",
    },
    language: {
      label: "Langue de la voix",
      description:
        "Choisissez la langue et l’accent de la voix. Saisissez votre texte dans cette langue.",
      defaultOption: "Utiliser la langue de l’interface",
    },
    voice: {
      label: "Voix",
      description:
        "Identifiant du modèle de voix. Utilisez l'outil models (modelType=audio) pour parcourir les voix disponibles et leurs identifiants.",
    },
    customVoice: {
      label: "Votre voix",
      description:
        "ID d'une de vos voix clonées (outil voices). S'il est renseigné, il remplace voiceId et le texte est lu avec cette voix.",
      group: "Vos voix",
      cloned: "Voix clonée",
    },
    download: "Télécharger",
    response: {
      title: "Résultat audio",
      description: "L'audio généré",
      success: "Succès",
      audioUrl: "URL de l'audio",
      creditCost: "Crédits utilisés",
      clonedVoiceId: "Voix clonée utilisée",
    },
    submitButton: {
      label: "Faire lire",
      loadingText: "Synthèse en cours...",
    },
    errors: {
      validation_failed: {
        title: "Erreur de validation",
        description: "Le texte ou les paramètres fournis ne sont pas valides",
      },
      network_error: {
        title: "Erreur réseau",
        description: "Impossible de joindre le serveur",
      },
      unauthorized: {
        title: "Non autorisé",
        description: "Connectez-vous pour utiliser la synthèse vocale",
      },
      forbidden: {
        title: "Accès refusé",
        description:
          "Vous n'avez pas l'autorisation d'utiliser la synthèse vocale",
      },
      not_found: {
        title: "Introuvable",
        description: "La ressource demandée est introuvable",
      },
      server_error: {
        title: "Erreur serveur",
        description: "Une erreur est survenue pendant la synthèse vocale",
      },
      unknown_error: {
        title: "Erreur inconnue",
        description: "Une erreur inattendue est survenue",
      },
      unsaved_changes: {
        title: "Modifications non enregistrées",
        description: "Vous avez des modifications non enregistrées",
      },
      conflict: {
        title: "Conflit",
        description: "Un conflit est survenu",
      },
      noTtsProviderConfigured:
        "Aucun fournisseur de synthèse vocale configuré. Ajoutez OPENAI_API_KEY, EDEN_AI_API_KEY ou ELEVENLABS_API_KEY, ou connectez un fournisseur d'inférence système.",
      notConfigured:
        "Clé API {{label}} non configurée. Ajoutez {{envKey}}=<votre-clé> à votre fichier .env. Obtenez votre clé sur {{url}}",
      conversionFailed: "Échec de la synthèse vocale : {{error}}",
      unsupportedLanguage:
        "Aucune voix disponible ne prend en charge cette langue.",
      providerUnavailable:
        "Le fournisseur vocal est temporairement indisponible. Aucun crédit n'a été débité. Réessayez dans un instant ou choisissez une autre voix.",
      noText: "Aucun texte fourni",
      noAudioUrl: "Le fournisseur n'a renvoyé aucune URL audio",
      audioFetchFailed: "Impossible de créer le fichier audio. Réessayez",
      providerError: "Erreur du fournisseur : {{error}}",
      internalError: "Erreur interne du serveur",
      unsupportedProvider:
        "Fournisseur de synthèse vocale non pris en charge pour la voix : {{voiceId}}",
      creditsFailed: "Échec du débit des crédits : {{error}}",
      balanceCheckFailed:
        "Impossible de vérifier votre solde de crédits. Réessayez",
      insufficientCredits:
        "Crédits insuffisants pour cette conversion. Solde : {{balance}}, minimum requis : {{minimum}}. Rechargez pour continuer",
    },
    success: {
      title: "Succès",
      description: "Texte converti en voix",
      conversionComplete: "Synthèse vocale terminée",
    },
  },
  languages: {
    en: "Anglais",
    de: "Allemand",
    pl: "Polonais",
    es: "Espagnol",
    sk: "Slovaque",
    hi: "Hindi",
    pt: "Portugais",
    id: "Indonésien",
    fr: "Français",
    it: "Italien",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan lit à voix haute en 10 langues, dont l’allemand, avec le modèle vocal ouvert Qwen3.",
      orpheusTara:
        "Tara lit en anglais avec un rythme expressif et des effets vocaux.",
      openaiAlloy:
        "OpenAI Alloy : voix équilibrée et neutre pour les contenus professionnels",
      openaiNova:
        "OpenAI Nova : voix chaleureuse et amicale, idéale pour la conversation",
      openaiOnyx: "OpenAI Onyx : voix grave et posée pour les contenus formels",
      openaiEcho:
        "OpenAI Echo : voix claire et bien articulée, au rythme naturel",
      openaiShimmer:
        "OpenAI Shimmer : voix expressive et dynamique qui capte l'attention",
      openaiFable: "OpenAI Fable : voix expressive de conteur",
      elevenlabsRachel:
        "ElevenLabs Rachel : voix féminine naturelle, riche en émotions",
      elevenlabsJosh:
        "ElevenLabs Josh : voix masculine naturelle, ton de conversation",
      elevenlabsBella:
        "ElevenLabs Bella : voix féminine chaleureuse, diction douce",
      elevenlabsAdam:
        "ElevenLabs Adam : voix masculine professionnelle pour la création de contenu",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo : la même voix sur v4 Turbo. Moitié prix, réponse quasi instantanée.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo : la même voix sur v4 Turbo. Moitié prix, réponse quasi instantanée.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo : la même voix sur v4 Turbo. Moitié prix, réponse quasi instantanée.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo : la même voix sur v4 Turbo. Moitié prix, réponse quasi instantanée.",
      kokoroBella:
        "Kokoro Bella : modèle open-weight de 82M, voix féminine américaine chaleureuse. Sans censure.",
      kokoroSarah:
        "Kokoro Sarah : modèle open-weight de 82M, voix féminine américaine claire. Sans censure.",
      kokoroNicole:
        "Kokoro Nicole : modèle open-weight de 82M, voix féminine douce et feutrée. Sans censure.",
      kokoroAdam:
        "Kokoro Adam : modèle open-weight de 82M, voix masculine américaine posée. Sans censure.",
      kokoroMichael:
        "Kokoro Michael : modèle open-weight de 82M, voix masculine américaine assurée. Sans censure.",
      kokoroEmma:
        "Kokoro Emma : modèle open-weight de 82M, voix féminine britannique. Sans censure.",
      kokoroGeorge:
        "Kokoro George : modèle open-weight de 82M, voix masculine britannique. Sans censure.",
      voxtralPaul:
        "Voxtral Mini lit les textes anglais avec la voix neutre de Paul.",
      pollyInes: "Une voix Amazon Polly au naturel, en portugais du Portugal.",
      pollyCamila: "Une voix Amazon Polly au naturel, en portugais du Brésil.",
      inworldMaite:
        "Une voix en portugais du Brésil pour la narration et les textes du quotidien.",
      inworldAshley:
        "Inworld Ashley : voix féminine rapide et bon marché, diction vive.",
      inworldCraig:
        "Inworld Craig : voix masculine britannique rapide et bon marché.",
      xaiEve:
        "xAI Eve : voix féminine expressive, émotions réglables dans le texte.",
      geminiZephyr:
        "Gemini Zephyr : voix féminine lumineuse, plus de 100 langues, consignes de diction.",
      geminiPuck:
        "Gemini Puck : voix masculine enjouée, plus de 100 langues, consignes de diction.",
      elevenlabsV4Voice:
        "Voix ElevenLabs v4. Qualité studio, respiration naturelle et vraie émotion dans plus de 70 langues.",
      elevenlabsV4TurboVoice:
        "Voix ElevenLabs v4 Turbo. Aussi naturelle que v4, plus rapide et deux fois moins chère.",
      elevenlabsV3Voice:
        "Voix ElevenLabs v3 pour raconter des histoires. Des balises audio comme [whispers], [sighs] ou [laughs] dosent l'émotion, dans plus de 70 langues.",
      minimaxSpeechVoice:
        "Voix de personnage MiniMax Speech 2.8 HD. Diction expressive pour la narration, les livres audio et le jeu de rôle.",
      maiVoice:
        "Voix native Microsoft MAI-Voice 2.1. Qualité studio, régulière sur les longs textes, lit sa propre langue.",
      geminiVoice:
        "Voix Gemini. Lit plus de 100 langues et suit des consignes de diction.",
      openaiMiniVoice:
        "Voix OpenAI GPT-4o mini TTS. Ton naturel, multilingue, petit prix par caractère.",
      kokoroVoice:
        "Voix Kokoro. Modèle ouvert de 82M au prix par caractère le plus bas. Sans censure.",
      xaiVoice:
        "Voix xAI. Parole expressive dans plus de 20 langues, émotions réglées directement dans le texte.",
      orpheusVoice:
        "Voix Orpheus. Modèle ouvert de 3B au rythme anglais naturel, avec rires et soupirs.",
      qwen3Voice:
        "Voix Qwen3 TTS. Modèle ouvert qui lit 10 langues, dont le français.",
      deepgramAuraVoice:
        "Voix Deepgram Aura-2. Diction nette et réponse rapide, conçue pour le temps réel. Lit dans sa propre langue.",
      inworldMaxVoice:
        "Voix Inworld TTS 1.5 Max. Le meilleur modèle d'Inworld : un phrasé naturel et expressif, dans la langue de la voix.",
      voxtralVoice:
        "Voix Mistral Voxtral à humeur fixe, indiquée dans le nom. La neutre pour les longs textes, les autres pour les scènes et les dialogues.",
    },
    names: modelTranslations.names,
  },
};

export default translations;
