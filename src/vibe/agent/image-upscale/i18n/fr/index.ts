import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Image",
    upscale: "Agrandissement",
    ai: "IA",
  },
  post: {
    title: "Agrandir une image",
    titleShort: "Agrandir",
    dynamicTitle: "Agrandissement {{scale}}x",
    description:
      "Agrandit une image en 2x ou 4x sa résolution et affine les détails sans modifier le contenu. Passez inputMediaUrl (une imageUrl renvoyée par generate_image, une URL d'image HTTP(S) absolue ou un chemin de stockage ou d'import Cortex) et scale (2 ou 4, 2 par défaut). L'image doit faire au moins 256x256 pixels. Renvoie imageUrl, width, height et creditCost.",
    form: {
      title: "Agrandir une image",
      description: "Choisissez une image et un facteur",
    },
    inputMediaUrl: {
      label: "URL de l'image",
      description:
        "L'image à agrandir : un lien vers un fichier PNG, JPEG ou WebP, ou l'une de vos images générées.",
      placeholder: "https://",
    },
    scale: {
      label: "Facteur d'agrandissement",
      description:
        "2x double la largeur et la hauteur. 4x les quadruple ; les très grandes images sont plafonnées à environ 16 mégapixels.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Retour",
    },
    submitButton: {
      label: "Agrandir l'image",
      loadingText: "Agrandissement...",
    },
    response: {
      imageUrl: "Image agrandie",
      creditCost: "Crédits utilisés",
      width: "Largeur en pixels",
      height: "Hauteur en pixels",
    },
    errors: {
      validation_failed: {
        title: "Vérifiez votre saisie",
        description: "Ajoutez l'URL d'une image et choisissez 2x ou 4x.",
      },
      network_error: {
        title: "Erreur réseau",
        description: "Impossible de joindre le service d'agrandissement.",
      },
      unauthorized: {
        title: "Connexion requise",
        description: "Connectez-vous pour agrandir des images.",
      },
      forbidden: {
        title: "Accès refusé",
        description: "Vous n'avez pas l'autorisation d'utiliser cet outil.",
      },
      not_found: {
        title: "Image introuvable",
        description: "L'image est introuvable.",
      },
      server_error: {
        title: "Erreur serveur",
        description: "Un problème est survenu pendant l'agrandissement.",
      },
      unknown_error: {
        title: "Erreur inconnue",
        description: "L'image n'a pas pu être agrandie.",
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
        "L'agrandissement n'est pas disponible sur ce serveur pour le moment.",
      imageUnavailable:
        "L'image n'est pas disponible. Elle a été supprimée ou appartient à un chat que vous ne pouvez pas ouvrir. Utilisez une image de ce chat ou importez-la à nouveau.",
      imageUnreachable:
        "Impossible de télécharger l'image depuis {{host}} (statut {{status}}). Utilisez un lien direct vers le fichier image.",
      notAnImage: "Ce fichier n'est pas une image PNG, JPEG ou WebP.",
      tooSmall:
        "L'image fait {{width}}x{{height}} pixels. Il faut au moins 256x256 pour l'agrandir.",
      tooLarge: "Le fichier image dépasse {{limit}} Mo.",
      upscaleFailed: "L'image n'a pas pu être agrandie : {{error}}",
      contentRejected: "Le fournisseur a refusé cette image.",
      noImage:
        "Le fournisseur n'a renvoyé aucune image. Rien ne vous a été facturé.",
    },
    success: {
      title: "Image agrandie",
      description: "Votre image, plus grande et plus nette, est prête.",
    },
  },
  widget: {
    perImage: "{{amount}} crédits / image",
    size: "{{width}} x {{height}} px",
    download: "Télécharger",
    creating: "Agrandissement de votre image...",
    open: "Ouvrir en taille réelle",
  },
};
