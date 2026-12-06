import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Accueil" },
  meta: {
    defaultTitle: "Chat IA sans censure | unbottled.ai",
    category: "Plateforme de chat IA",
    description:
      "Chat IA sans censure avec {{modelCount}} modèles grand public, ouverts et ablitérés sur unbottled.ai. Vous réglez le filtre par chat. Crédits gratuits au départ.",
    imageAlt: "unbottled.ai, la plateforme de chat IA non censurée",
    keywords:
      "IA non censurée, chat IA, GPT-4, Claude, Gemini, modèles d'IA, sans filtre, IA honnête, conversations IA",
  },
  structuredData: {
    app: {
      description:
        "Chat IA avec {{modelCount}} modèles issus de {{providerCount}} labos : grand public, open source et non censurés. Vous choisissez le niveau de filtrage pour chaque discussion. Paiement à l'usage avec des crédits. Open source et auto-hébergeable.",
      freeOffer:
        "{{guest}} crédits gratuits par mois sans compte, {{signedIn}} avec un compte gratuit, {{max}} avec un compte gratuit et la newsletter. Aucune carte bancaire requise.",
      yearlyName: "{{plan}} annuel",
      yearlyDescription:
        "{{subCredits}} crédits par mois, facturation annuelle",
      features: {
        models:
          "Modèles d'IA grand public, ablitérés et non censurés sur un seul compte",
        filter:
          "Niveau de filtre choisi par l'utilisateur à chaque chat ; modèles non censurés après une confirmation unique de majorité (18+)",
        media:
          "Modèles d'image, de vidéo, de musique, de voix et de transcription sur les mêmes crédits",
        api: "API compatible OpenAI et Anthropic",
        openSource:
          "Open source (MIT pour l'application, GPL-3.0 pour le cœur du framework) et auto-hébergeable",
        privacy:
          "Données sur nos propres serveurs en Allemagne ; les chats en navigation privée restent dans le navigateur",
      },
    },
    pricing: {
      name: "Formules et crédits {{appName}}",
      description:
        "Des crédits gratuits chaque mois, {{planCount}} formules mensuelles et des packs de crédits en recharge. Un seul solde pour {{modelCount}} modèles de chat, plus des modèles d'image, de vidéo, de musique et de voix.",
    },
    organization: {
      types: {
        organization: "Organization",
        contactPoint: "ContactPoint",
      },
      contactPoint: {
        contactType: "Service client",
      },
    },
  },
  constants: {
    languages: {
      it: "Italien",
      es: "Espagnol",
      sk: "Slovaque",
      hi: "Hindi",
      pt: "Portugais",
      id: "Indonésien",
      en: "Anglais",
      de: "Allemand",
      pl: "Polonais",
      fr: "Français",
    },
  },
};
