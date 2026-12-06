import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Effets sonores",
    audio: "Audio",
    generation: "Génération",
    ai: "IA",
  },
  post: {
    title: "Créer un effet sonore",
    titleShort: "Effet sonore",
    dynamicTitle: "Son : {{prompt}}",
    description:
      "Génère un court effet sonore à partir d'une description : pas, pluie, porte qui claque, clic d'interface, explosion, ambiance. Pas pour la musique ni la voix (utilisez generate_music ou la synthèse vocale). Passez durationSeconds (1-30, 5 par défaut) et, en option, model et loop. Renvoie audioUrl, durationSeconds et creditCost.",
    form: {
      title: "Effet sonore",
      description: "Décrivez le son et choisissez sa durée",
    },
    prompt: {
      label: "Description du son",
      description:
        "À quoi doit-il ressembler ? Indiquez la source, le lieu et l'ambiance, par exemple une pluie battante sur un toit de tôle, un orage au loin.",
      placeholder:
        "Pluie battante sur un toit de tôle, tonnerre qui gronde au loin...",
    },
    model: {
      label: "Modèle",
      description:
        "Identifiant du modèle d'effets sonores. Laissez vide pour ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Durée en secondes",
      description:
        "Durée du clip en secondes (1-30). Chaque modèle a son propre maximum ; une demande plus longue est ramenée à cette limite.",
    },
    loop: {
      label: "Boucle sans coupure",
      description:
        "Le clip se termine comme il commence et peut tourner en boucle sans blanc. ElevenLabs uniquement.",
    },
    backButton: {
      label: "Retour",
    },
    submitButton: {
      label: "Créer le son",
      loadingText: "Création...",
    },
    response: {
      audioUrl: "Fichier audio",
      creditCost: "Crédits utilisés",
      generatedSeconds: "Durée en secondes",
    },
    errors: {
      validation_failed: {
        title: "Vérifiez votre saisie",
        description:
          "Décrivez le son et choisissez une durée de 1 à 30 secondes.",
      },
      network_error: {
        title: "Erreur réseau",
        description: "Impossible de joindre le service d'effets sonores.",
      },
      unauthorized: {
        title: "Connexion requise",
        description: "Connectez-vous pour créer des effets sonores.",
      },
      forbidden: {
        title: "Accès refusé",
        description: "Vous n'avez pas l'autorisation d'utiliser cet outil.",
      },
      not_found: {
        title: "Modèle introuvable",
        description: "Ce modèle d'effets sonores n'existe pas.",
      },
      server_error: {
        title: "Erreur serveur",
        description: "Un problème est survenu pendant la création du son.",
      },
      unknown_error: {
        title: "Erreur inconnue",
        description: "Le son n'a pas pu être créé.",
      },
      unsaved_changes: {
        title: "Modifications non enregistrées",
        description: "Enregistrez d'abord vos modifications.",
      },
      conflict: {
        title: "Conflit",
        description: "Une autre requête a modifié cet élément en même temps.",
      },
      providerUnavailable:
        "{{model}} n'est pas disponible sur ce serveur pour le moment. Choisissez un autre modèle.",
      promptTooLong:
        "{{model}} accepte au maximum {{limit}} caractères. Raccourcissez la description.",
      generationFailed: "Le son n'a pas pu être créé : {{error}}",
      contentRejected:
        "Le fournisseur a refusé cette description. Reformulez-la et réessayez.",
      noAudio:
        "Le fournisseur n'a renvoyé aucun audio. Rien ne vous a été facturé.",
    },
    success: {
      title: "Son prêt",
      description: "Votre effet sonore est prêt à être écouté et téléchargé.",
    },
  },
  widget: {
    perSecond: "{{amount}} crédits / s",
    seconds: "{{count}} s",
    range: "De {{min}} à {{max}} s",
    download: "Télécharger",
    creating: "Création de votre son...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
