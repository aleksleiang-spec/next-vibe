import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} en {{count}} faits",
  intro:
    "La version courte. Chaque chiffre est lu en direct dans notre catalogue de modèles et notre grille tarifaire.",
  facts: {
    what: "{{appName}} est une plateforme de chat IA sans censure : {{modelCount}} modèles de chat issus de {{labCount}} laboratoires sur un seul compte ({{currentCount}} actuels : {{mainstream}} grand public, {{open}} open source, {{uncensored}} non censurés), plus {{mediaCount}} modèles d'image, de vidéo, de musique et de voix sur les mêmes crédits.",
    filter:
      "Vous choisissez le niveau de filtre : le modèle par chat, et même par message. Les modèles non censurés se débloquent après une confirmation unique de majorité (18+), sans aucune couche de refus de notre part. Les modèles grand public gardent les filtres de leur éditeur.",
    kinds:
      "Deux sortes de non-censuré. {{refusalsRemoved}} modèles sont des modèles grand public ou open source dont les refus ont été retirés (ablitérés ou affinés) : même entraînement, ils répondent, c'est tout. UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
    kindsRefusalsOnly:
      "Ici, non censuré veut dire des modèles grand public ou open source dont les refus ont été retirés (ablitérés ou affinés) : même entraînement, ils répondent, c'est tout.",
    free: "Gratuit chaque mois, sans carte : {{guestCredits}} crédits sans compte, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec un compte gratuit et l'abonnement à la newsletter confirmé.",
    plans:
      "Formules : {{planList}} par mois, à partir de {{subCredits}} crédits. 1 crédit = {{creditValue}}, et chaque page de modèle affiche son prix par message.",
    packs:
      "Les packs de crédits ({{packPrice}} pour {{packCredits}} crédits) rechargent un abonnement actif et n'expirent jamais.",
    api: "API : endpoints compatibles OpenAI et Anthropic pour le chat, les images, la vidéo, la voix et la musique sur {{apiBaseUrl}}. Toute formule la débloque, dès {{apiSubPrice}} par mois. Les crédits gratuits, non.",
    payment: "Paiement : {{payment}}.",
    privacy:
      "Confidentialité : comptes, chats et fichiers sont stockés sur nos propres serveurs en Allemagne. Les chats en navigation privée restent dans votre navigateur. Aucun traceur tiers, aucun pixel publicitaire.",
    openSource:
      "Fondé en {{foundedYear}}. Open source : MIT pour l'application, GPL-3.0 pour le cœur du framework next-vibe. Auto-hébergement avec git clone, bun install et vibe dev. La configuration se fait dans le navigateur.",
  },
  payment: {
    stripe: "carte via Stripe",
    whop: "carte via Whop",
    nowpayments: "crypto via NOWPayments",
    nowpaymentsCards: "crypto et carte via NOWPayments",
  },
};
